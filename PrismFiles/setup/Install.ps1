# created by prism.macroworks.co.uk
param([string]$Destination,[switch]$StageOnly)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$source = Split-Path -Parent $PSScriptRoot
$packageRoot = Split-Path -Parent $source
$manifest = Join-Path $source 'release.json'
Add-Type -AssemblyName System.Windows.Forms
[Windows.Forms.Application]::EnableVisualStyles()
# created by prism.macroworks.co.uk
function Test-PrismInstall([string]$folder) {
    if (!$folder) { return $false }
    try {
        foreach ($file in 'Prism.exe','src\Prism.js','src\Pulse.cs','package.json','runtime\node.exe','package-lock.json') {
            if (!(Test-Path -LiteralPath (Join-Path $folder $file) -PathType Leaf)) { return $false }
        }
        return (Get-Content -LiteralPath (Join-Path $folder 'package.json') -Raw | ConvertFrom-Json).name -eq 'prism-desktop'
    } catch { return $false }
}
function Find-PrismInstall {
    $shell = New-Object -ComObject WScript.Shell
    foreach ($link in @((Join-Path ([Environment]::GetFolderPath('Startup')) 'Prism Watcher.lnk'),(Join-Path ([Environment]::GetFolderPath('DesktopDirectory')) 'Spotify + Prism.lnk'))) {
        if (Test-Path -LiteralPath $link) {
            $exe = $shell.CreateShortcut($link).TargetPath
            if ($exe -and [IO.Path]::GetFileName($exe) -eq 'Prism.exe') {
                $folder = Split-Path -Parent $exe
                if (Test-PrismInstall $folder) { return $folder }
            }
        }
    }
    $default = Join-Path $env:LOCALAPPDATA 'Programs\Prism'
    if (Test-PrismInstall $default) { return $default }
}
function Stop-PrismHelpers {
    foreach ($exe in @("$target\Prism.exe","$target\runtime\node.exe")) {
        $name = [IO.Path]::GetFileNameWithoutExtension($exe)
        $owned = @(Get-Process -Name $name -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $exe })
        foreach ($proc in $owned) {
            if (!$proc.HasExited) { $proc.Kill(); [void]$proc.WaitForExit(5000) }
        }
    }
}
# created by prism.macroworks.co.uk
# A running helper reads Update.ps1 afresh on every check. Keep its sockets
# and the watcher alive when the release only changes the UI and updater.
function Install-PrismFrontend {
    foreach ($file in $creatorFiles) {
        if (!(Test-Path -LiteralPath "$target\$file" -PathType Leaf)) { return $false }
        if ($file -ne 'Prism Creator.exe' -and (Get-FileHash -LiteralPath "$target\$file").Hash -ne (Get-FileHash -LiteralPath "$source\$file").Hash) { return $false }
    }
    $profile = if (Test-Path -LiteralPath "$target\config\config-xpui.ini") { "$target\config" } else { "$env:APPDATA\spicetify" }
    $config = Join-Path $profile 'config-xpui.ini'
    $live = Join-Path $env:APPDATA 'Spotify\Apps\xpui\extensions\Prism.js'
    $extension = Join-Path $profile 'Extensions\Prism.js'
    if (!(Test-Path -LiteralPath $config -PathType Leaf) -or
        !(Select-String -LiteralPath $config -Pattern '^\s*extensions\s*=.*\bPrism\.js\b' -Quiet)) { return $false }
    $js = Join-Path $target 'src\Prism.js'
    $worker = Join-Path $target 'src\Update.ps1'
    $paths = @($js,$extension,$live,$worker)
    # The helper reloads on Spotify restart. Stage server-only changes alongside the UI.
    if ((Get-FileHash -LiteralPath "$source\src\server.cjs").Hash -ne (Get-FileHash -LiteralPath "$target\src\server.cjs").Hash) {
        Run-Checked "$target\runtime\node.exe" @('--check',"$source\src\server.cjs") | Out-Null
        $paths += "$target\src\server.cjs"
    }
    $native = (Get-FileHash -LiteralPath "$source\src\Pulse.cs").Hash -ne (Get-FileHash -LiteralPath "$target\src\Pulse.cs").Hash
    if ($native) { $paths += @("$target\src\Pulse.cs","$target\Prism.exe") }
    foreach ($path in $paths) {
        if (!(Test-Path -LiteralPath $path -PathType Leaf)) { return $false }
        $item = Get-Item -LiteralPath $path -Force
        while ($item) {
            if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Linked update path' }
            if ($item -is [IO.FileInfo]) { $item = $item.Directory } else { $item = $item.Parent }
        }
    }
    $old = (Get-FileHash -LiteralPath $js).Hash
    foreach ($copy in $extension,$live) {
        if ((Get-FileHash -LiteralPath $copy).Hash -ne $old) { return $false }
    }
    foreach ($file in 'src\formats.cjs','src\lookup.cjs','assets\prism.ico','assets\prism.svg','package.json','package-lock.json','NOTICE','LICENSE') {
        if ((Get-FileHash -LiteralPath "$source\$file").Hash -ne (Get-FileHash -LiteralPath "$target\$file").Hash) { return $false }
    }
    Run-Checked "$target\runtime\node.exe" @('--check',"$source\src\Prism.js") | Out-Null
    [void][scriptblock]::Create([IO.File]::ReadAllText("$source\src\Update.ps1"))
    $id = [guid]::NewGuid().ToString('N')
    $count = 0
    $committed = $false
    try {
        foreach ($path in $paths) {
            if ($path -eq "$target\Prism.exe") {
                $compiler = Join-Path $env:windir 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
                Run-Checked $compiler @('/nologo','/target:winexe','/optimize+',"/win32icon:$source\assets\prism.ico","/out:$path.$id.new","$source\src\Pulse.cs") | Out-Null
                continue
            }
            $from = Join-Path "$source\src" ([IO.Path]::GetFileName($path))
            [IO.File]::Copy($from,"$path.$id.new")
            if ((Get-FileHash -LiteralPath "$path.$id.new").Hash -ne (Get-FileHash -LiteralPath $from).Hash) { throw 'Staging failed' }
        }
        foreach ($path in $paths) {
            if ($path -eq "$target\Prism.exe") {
                # Last commit. An active watcher can keep its mapped file until
                # exit and starts the new binary next time Spotify opens.
                [IO.File]::Move($path,"$path.$id.bak")
                try { [IO.File]::Move("$path.$id.new",$path) }
                catch { [IO.File]::Move("$path.$id.bak",$path); throw }
            } else { [IO.File]::Replace("$path.$id.new",$path,"$path.$id.bak") }
            $count++
        }
        $committed = $true
    } catch {
        for ($i=$count-1;$i -ge 0;$i--) {
            $path = $paths[$i]
            [IO.File]::Copy("$path.$id.bak",$path,$true)
            [IO.File]::Delete("$path.$id.bak")
        }
        throw
    } finally {
        foreach ($path in $paths) {
            try {
                [IO.File]::Delete("$path.$id.new")
                if ($committed) { [IO.File]::Delete("$path.$id.bak") }
            } catch { Write-Warning 'Prism retained an update backup.' }
        }
    }
    return $true
}
$creatorFiles = @('src\Creator.cs','src\creator.cjs','src\timeline.cjs','src\creator.html','src\stage.html','src\stage.js','src\desk.js','Prism Creator.exe')
function Install-PrismUpdate {
    if ((Get-FileHash -LiteralPath "$source\package-lock.json").Hash -ne (Get-FileHash -LiteralPath "$target\package-lock.json").Hash) {
        throw 'This build requires a different dependency set. No files have been changed.'
    }
    $files = 'src\Pulse.cs','src\Prism.js','src\formats.cjs','src\lookup.cjs','src\server.cjs','assets\prism.ico','assets\prism.svg','package.json','package-lock.json','NOTICE','LICENSE','Prism.exe'
    $files += $creatorFiles
    foreach ($part in @($target,"$target\src","$target\assets","$target\runtime") + @($files | ForEach-Object {Join-Path $target $_})) {
        if (!(Test-Path -LiteralPath $part) -and ($creatorFiles | Where-Object { "$target\$_" -eq $part })) { continue }
        if ((Get-Item -LiteralPath $part -Force).Attributes -band [IO.FileAttributes]::ReparsePoint) { throw "Linked install component skipped for safety: $part" }
    }
    foreach ($dir in 'src','assets') { [void][IO.Directory]::CreateDirectory("$rollback\$dir") }
    foreach ($file in $files) { if (Test-Path -LiteralPath "$target\$file") { Copy-Item -LiteralPath "$target\$file" -Destination "$rollback\$file" } }
    if (Test-Path -LiteralPath "$target\src\Update.ps1") {
        if ((Get-Item -LiteralPath "$target\src\Update.ps1" -Force).Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Linked updater' }
        Copy-Item -LiteralPath "$target\src\Update.ps1" -Destination "$rollback\src\Update.ps1"
    }
    $files += 'src\Update.ps1'
    $compiler = Join-Path $env:windir 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
    Run-Checked $compiler @('/nologo','/target:winexe','/optimize+',"/win32icon:$source\assets\prism.ico","/out:$rollback\new.exe","$source\src\Pulse.cs")
    Run-Checked $compiler @('/nologo','/target:winexe','/optimize+',"/win32icon:$source\assets\prism.ico","/out:$rollback\studio.exe","$source\src\Creator.cs")
    foreach ($file in 'Prism.js','lookup.cjs','server.cjs','formats.cjs','timeline.cjs','creator.cjs','desk.js','stage.js') { Run-Checked "$target\runtime\node.exe" @('--check',"$source\src\$file") }
    Stop-PrismHelpers
    foreach ($file in $files) {
        $from = if ($file -eq 'Prism.exe') { "$rollback\new.exe" } elseif ($file -eq "Prism Creator.exe") { "$rollback\studio.exe" } else { "$source\$file" }
        $changed.Add($file)
        Copy-Item -LiteralPath $from -Destination "$target\$file" -Force
    }
    Run-Checked "$target\runtime\node.exe" @('-e',"require('./src/lookup.cjs');require('ws')")
}
function Restore-PrismUpdate {
    foreach ($file in $changed) {
        if (Test-Path -LiteralPath "$rollback\$file") { Copy-Item -LiteralPath "$rollback\$file" -Destination "$target\$file" -Force }
        elseif (($file -eq 'src\Update.ps1' -or $file -in $creatorFiles) -and (Test-Path -LiteralPath "$target\$file")) { Remove-Item -LiteralPath "$target\$file" }
    }
}


function Choose-Folder {
    $form = New-Object Windows.Forms.Form
    $form.Text = 'Spotify + Prism'
    $form.StartPosition = 'CenterScreen'
    $form.FormBorderStyle = 'FixedDialog'
    $form.MaximizeBox = $false
    $form.Icon = New-Object Drawing.Icon (Join-Path $source 'assets\prism.ico')
    $form.ClientSize = New-Object Drawing.Size(550,205)
    $label = New-Object Windows.Forms.Label
    $label.SetBounds(20,18,510,56)
    $label.Text = "Setup applies Prism with Spicetify and adds a desktop shortcut. A sign-in watcher starts effects and checks GitHub for updates when Spotify opens. Spotify may restart."
    $box = New-Object Windows.Forms.TextBox
    $box.SetBounds(20,80,407,26)
    $box.Text = Join-Path $env:LOCALAPPDATA 'Programs\Prism'
    $browse = New-Object Windows.Forms.Button
    $browse.SetBounds(434,78,95,26)
    $browse.Text = 'Browse...'
    $browse.Add_Click({
        $picker = New-Object Windows.Forms.FolderBrowserDialog
        $picker.Description = 'Choose the parent folder for Prism'
        if ($picker.ShowDialog() -eq 'OK') { $box.Text = Join-Path $picker.SelectedPath 'Prism' }
        $picker.Dispose()
    })
    $go = New-Object Windows.Forms.Button
    $go.SetBounds(402,145,127,37)
    $go.Text = 'Install Prism'
    $go.DialogResult = 'OK'
    if ($detected) {
        $box.Text = $detected
        $go.Text = 'Update Prism'
        $label.Text = 'Update Prism here and keep settings and cached lyrics. Setup restarts Prism helpers, enables the sign-in watcher and may restart Spotify.'
    }
    $box.Add_TextChanged({ if (Test-PrismInstall $box.Text) { $go.Text = 'Update Prism' } else { $go.Text = 'Install Prism' } })
    $form.AcceptButton = $go
    $form.Controls.AddRange(@($label,$box,$browse,$go))
    if ($form.ShowDialog() -eq 'OK') { return $box.Text.Trim() }
}
function Fetch-Zip($url,$hash,$folder) {
    $zip = Join-Path $target 'download.zip'
    Write-Host "Downloading $url"
    Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $zip
    if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne $hash) { throw 'Download checksum mismatch. Installation stopped.' }
    Expand-Archive -LiteralPath $zip -DestinationPath $folder
    Remove-Item -LiteralPath $zip
}
function Run-Checked($program,[string[]]$arguments) {
    # Windows PowerShell redirects native progress messages into the error stream during in-app updates.
    if (!(Test-Path -LiteralPath $program -PathType Leaf)) { throw "Missing $program" }
    $global:LASTEXITCODE = -1
    $ErrorActionPreference = "Continue"
    & $program @arguments
    $ErrorActionPreference = "Stop"
    if ($LASTEXITCODE -ne 0) { throw "$program failed ($LASTEXITCODE)." }
}
# Only the packaged release has an inventory. Never clean a checkout.
function Remove-PrismExtraction {
    if (!(Test-Path -LiteralPath $manifest -PathType Leaf)) { return }
    $inventory = Get-Content -LiteralPath $manifest -Raw | ConvertFrom-Json
    if ($inventory.format -ne 'prism-release-1') { return }
    $base = [IO.Path]::GetFullPath($packageRoot).TrimEnd('\') + '\'
    if ($base -eq [IO.Path]::GetPathRoot($base) -or $target.StartsWith($base,[StringComparison]::OrdinalIgnoreCase)) { return }
    $expected = @{}
    foreach ($entry in $inventory.files) { $expected[$entry.name] = $entry.sha256 }
    if (!$expected['Setup.bat'] -or !$expected['PrismFiles\setup\Install.ps1']) { return }
    $expected['PrismFiles\release.json'] = (Get-FileHash -LiteralPath $manifest).Hash
    $dirs = @($packageRoot, $source, (Join-Path $source 'setup'), (Join-Path $source 'assets'), (Join-Path $source 'src'))
    $verified = @()
    foreach ($dir in $dirs) {
        if ((Get-Item -Force -LiteralPath $dir).Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Linked directory' }
        foreach ($item in Get-ChildItem -LiteralPath $dir -Force) {
            if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Linked item' }
            if ($item.PSIsContainer) {
                if ($dirs -notcontains $item.FullName) { throw 'Extra directory' }
                continue
            }
            $key = $item.FullName.Substring($base.Length)
            if (!$expected[$key] -or $item.Extension -eq '.zip' -or (Get-FileHash -LiteralPath $item.FullName).Hash -ne $expected[$key]) { throw 'Extra or changed file' }
            $verified += $item.FullName
        }
    }
    if ($verified.Count -ne $expected.Count) { throw 'Incomplete extraction' }
    foreach ($file in $verified) {
        if ((Get-FileHash -LiteralPath $file).Hash -ne $expected[$file.Substring($base.Length)]) { throw 'Changed file' }
        Remove-Item -LiteralPath $file -ErrorAction Stop
    }
    [array]::Reverse($dirs)
    foreach ($dir in $dirs) { [IO.Directory]::Delete($dir,$false) }
}
# created by prism.macroworks.co.uk
# The previous updater executes this release's installer, including on the first upgrade.
function Get-PrismSpotify {
    $session = [Diagnostics.Process]::GetCurrentProcess().SessionId
    Get-Process -Name Spotify -ErrorAction SilentlyContinue | Where-Object {
        $_.SessionId -eq $session -and $_.Path -eq $spotify
    }
}
function Restart-PrismPlayback {
    if (!$inAppUpdate -or !$updating) { return }
    # Never stop a replacement instance already launched by Spicetify apply.
    $old = @($beforeUpdate | Where-Object { !$_.HasExited })
    if ($old.Count) {
        foreach ($app in $old) {
            try { if ($app.MainWindowHandle -ne [IntPtr]::Zero) { [void]$app.CloseMainWindow() } }
            catch [InvalidOperationException] {}
        }
        $wait = [Diagnostics.Stopwatch]::StartNew()
        while ($wait.ElapsedMilliseconds -lt 1600 -and ($old | Where-Object { !$_.HasExited })) {
            Start-Sleep -Milliseconds 80
        }
        # Closing the window can leave Spotify running in the tray.
        foreach ($app in $old) {
            try {
                if (!$app.HasExited -and $app.Path -eq $spotify) {
                    $app.Kill()
                    if (!$app.WaitForExit(3000)) { throw 'Spotify did not exit.' }
                }
            } catch [InvalidOperationException] {}
        }
    }
    if (Get-PrismSpotify) { return }
    # Pulse checks for Spotify once per second. Let the old helper release its
    # single-instance lock and library before running the desktop shortcut target.
    $wait = [Diagnostics.Stopwatch]::StartNew()
    while ($wait.ElapsedMilliseconds -lt 2400) {
        $pulse = $null
        if (![Threading.Mutex]::TryOpenExisting('Local\SpotifyPulse17865',[ref]$pulse)) { break }
        $pulse.Dispose()
        Start-Sleep -Milliseconds 80
    }
    if (Get-PrismSpotify) { return }
    Start-Process -FilePath "$target\Prism.exe" -WorkingDirectory $target -WindowStyle Hidden
    $wait.Restart()
    while ($wait.ElapsedMilliseconds -lt 4000) {
        if (Get-PrismSpotify) { return }
        Start-Sleep -Milliseconds 150
    }
    # The launcher can see Spotify in a different Windows session and skip opening it.
    if (!(Get-PrismSpotify)) { Start-Process -FilePath $spotify }
}

$inAppUpdate = [bool]$Destination -and !$StageOnly
if (!$Destination -and !$StageOnly) { $detected = Find-PrismInstall; $Destination = Choose-Folder }
if (!$Destination) { exit 0 }
if (![Environment]::Is64BitOperatingSystem) { throw 'Requires 64-bit Windows.' }
$spotify = Join-Path $env:APPDATA 'Spotify\Spotify.exe'
if (!$StageOnly -and !(Test-Path -LiteralPath $spotify)) { throw 'Install the desktop version from spotify.com, sign in, then run setup again.' }
$target = [IO.Path]::GetFullPath($Destination)
if (($target.TrimEnd('\') + '\').StartsWith(($packageRoot.TrimEnd('\') + '\'),[StringComparison]::OrdinalIgnoreCase)) {
    throw 'Choose an installation folder outside the extracted setup folder.'
}
$updating = !$StageOnly -and (Test-PrismInstall $target)
if ($inAppUpdate -and $updating) { $beforeUpdate = @(Get-PrismSpotify) }
$changed = New-Object 'System.Collections.Generic.List[string]'
if ($updating) {
    $target = $target.TrimEnd('\')
    $rollback = Join-Path $target ('.update-' + [guid]::NewGuid().ToString('N'))
    Write-Host "Updating Prism in $target"
}
if (!$updating -and (Test-Path -LiteralPath $target)) {
    if (Get-ChildItem -Force -LiteralPath $target) { throw 'Choose an empty folder for this build. Existing files have been left alone.' }
}
[IO.Directory]::CreateDirectory($target) | Out-Null
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
if (!$updating) {
foreach ($item in 'src','assets','package.json','package-lock.json','LICENSE','NOTICE') {
    Copy-Item -LiteralPath (Join-Path $source $item) -Destination $target -Recurse
}
}
Push-Location -LiteralPath $target
try {
    if ($updating -and $inAppUpdate -and (Install-PrismFrontend)) {
        Write-Host 'Prism frontend updated in place.'
        Restart-PrismPlayback
        try { Remove-PrismExtraction } catch { Write-Warning 'Verified extraction retained.' }
        return
    }
    if ($updating) { Install-PrismUpdate } else {
    $version = 'node-v24.24.0-win-x64'
    Fetch-Zip "https://nodejs.org/dist/v24.24.0/$version.zip" '97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc' $target
    Rename-Item -LiteralPath (Join-Path $target $version) -NewName runtime
    $node = Join-Path $target 'runtime\node.exe'
    Run-Checked $node @('runtime\node_modules\npm\bin\npm-cli.js','ci','--omit=dev','--ignore-scripts','--no-fund','--no-audit','--cache',"$target\npm-cache")
    Run-Checked $node @('--check','src\Prism.js')
    Run-Checked $node @('-e',"require('./src/lookup.cjs')")
    $compiler = Join-Path $env:windir 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
    Run-Checked $compiler @('/nologo','/target:winexe','/optimize+','/win32icon:assets\prism.ico','/out:Prism.exe','src\Pulse.cs')
    }
    if (!$updating) { Run-Checked $compiler @('/nologo','/target:winexe','/optimize+','/win32icon:assets\prism.ico','/out:Prism Creator.exe','src\Creator.cs') }
    $cli = (Get-Command spicetify.exe -ErrorAction SilentlyContinue).Source
    if (!$cli) { $cli = Join-Path $env:LOCALAPPDATA 'spicetify\spicetify.exe' }
    if ($updating -and (Test-Path -LiteralPath "$target\spicetify\spicetify.exe")) {
        $cli = "$target\spicetify\spicetify.exe"
    }
    if ($updating -and (Test-Path -LiteralPath "$target\config\config-xpui.ini")) {
        $env:SPICETIFY_CONFIG = "$target\config"
        $env:SPICETIFY_STATE = "$target\state"
    }
    if ($StageOnly -or !(Test-Path -LiteralPath $cli)) {
        Fetch-Zip 'https://github.com/spicetify/cli/releases/download/v2.46.7/spicetify-2.46.7-windows-x64.zip' 'c5a723d31eae529ba13f6922a7a027124238c7f3da7edd182a73eab03c447e9e' "$target\spicetify"
        $cli = Join-Path $target 'spicetify\spicetify.exe'
        if ($StageOnly -or !(Test-Path "$env:APPDATA\spicetify\config-xpui.ini")) {
            $env:SPICETIFY_CONFIG = "$target\config"
            $env:SPICETIFY_STATE = "$target\state"
        }
    }
    if ($StageOnly) { Run-Checked $cli @('config') | Out-Null; Run-Checked $cli @('-v'); Write-Host 'Staging complete.'; return }
    # created by prism.macroworks.co.uk
    $config = (& $cli -c | Select-Object -Last 1).Trim()
    if (!(Test-Path -LiteralPath $config -PathType Leaf)) { Run-Checked $cli @('config') | Out-Null }
    if (!(Test-Path -LiteralPath $config -PathType Leaf)) { throw 'Spicetify could not locate its configuration.' }
    $profileDir = Split-Path -Parent $config
    $extensions = Join-Path $profileDir 'Extensions'
    [IO.Directory]::CreateDirectory($extensions) | Out-Null
    $extension = Join-Path $extensions 'Prism.js'
    $snapshot = if ($updating) { $rollback } else { $target }
    Copy-Item -LiteralPath $config -Destination "$snapshot\original.ini"
    if (Test-Path -LiteralPath $extension) { Copy-Item -LiteralPath $extension -Destination "$snapshot\previous.js" }
    try {
        Copy-Item -LiteralPath "$target\src\Prism.js" -Destination $extension -Force
        if (!(Select-String -LiteralPath $config -Pattern '^\s*extensions\s*=.*\bPrism\.js\b' -Quiet)) {
            Run-Checked $cli @('config','extensions','Prism.js')
        }
        if (!(Select-String -LiteralPath $config -Pattern '^\s*version\s*=\s*\d' -Quiet)) { Run-Checked $cli @('backup') }
        Run-Checked $cli @('apply')
    } catch {
        Copy-Item -LiteralPath "$snapshot\original.ini" -Destination $config -Force
        if (Test-Path "$snapshot\previous.js") { Copy-Item -LiteralPath "$snapshot\previous.js" -Destination $extension -Force }
        elseif (Test-Path -LiteralPath $extension) { Remove-Item -LiteralPath $extension }
        throw
    }
    $applied = $true
    $desktop = [Environment]::GetFolderPath('DesktopDirectory')
    $link = Join-Path $desktop 'Spotify + Prism.lnk'
    if (Test-Path -LiteralPath $link) { Copy-Item -LiteralPath $link -Destination "$snapshot\previous.lnk" }
    $shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($link)
    $shortcut.TargetPath = "$target\Prism.exe"
    $shortcut.Arguments = ''
    $shortcut.WorkingDirectory = $target
    $shortcut.IconLocation = "$target\assets\prism.ico,0"
    $shortcut.Save()
    $studioShortcut = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $desktop 'Prism Creator.lnk'))
    $studioShortcut.TargetPath = "$target\Prism Creator.exe"
    $studioShortcut.WorkingDirectory = $target
    $studioShortcut.Arguments = ''
    $studioShortcut.IconLocation = "$target\assets\prism.ico,0"
    $studioShortcut.Save()
    # created by prism.macroworks.co.uk
    # Use only Explorer's offered shortcut actions. Never edit the Taskband registry.
    $pinNote = ''
    if (!$inAppUpdate) {
        try {
            $explorer = New-Object -ComObject Shell.Application
            $folder = $explorer.NameSpace($desktop)
            $entry = $folder.ParseName('Spotify + Prism.lnk')
            $actions = @($entry.Verbs())
            $pinned = $actions | Where-Object { $_.Name.Replace('&','').Trim() -eq 'Unpin from taskbar' }
            if (!$pinned) {
                $command = $actions | Where-Object { $_.Name.Replace('&','').Trim() -eq 'Pin to taskbar' } | Select-Object -First 1
                if ($command) {
                    $command.DoIt()
                    Start-Sleep -Milliseconds 450
                    $pinned = $folder.ParseName('Spotify + Prism.lnk').Verbs() | Where-Object { $_.Name.Replace('&','').Trim() -eq 'Unpin from taskbar' }
                }
            }
            if (!$pinned) { $pinNote = ' To pin Prism, right-click Spotify + Prism on the desktop, then choose Show more options and Pin to taskbar.' }
        } catch { $pinNote = ' To pin Prism, right-click Spotify + Prism on the desktop and choose Pin to taskbar.' }
    }

    $startup = [Environment]::GetFolderPath('Startup')
    $watch = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $startup 'Prism Watcher.lnk'))
    $watch.TargetPath = "$target\Prism.exe"
    $watch.Arguments = '--watch'
    $watch.WorkingDirectory = $target
    $watch.Save()
    Start-Process -FilePath "$target\Prism.exe" -ArgumentList '--watch' -WorkingDirectory $target -WindowStyle Hidden
    Restart-PrismPlayback
    if (!$inAppUpdate) { [Windows.Forms.MessageBox]::Show('Open Spotify normally. Click Prism in the playback bar for fullscreen. The Spotify + Prism desktop shortcut is a backup.' + $pinNote,'Prism installed') | Out-Null }
} catch {
    if ($updating -and !$applied -and $changed.Count) {
        Restore-PrismUpdate
        if (Test-Path -LiteralPath (Join-Path ([Environment]::GetFolderPath('Startup')) 'Prism Watcher.lnk')) {
            Start-Process -FilePath "$target\Prism.exe" -ArgumentList '--watch' -WorkingDirectory $target -WindowStyle Hidden
        }
    }
    throw
} finally { Pop-Location }
if ($updating -and $applied) {
    try {
        foreach ($file in @($changed.ToArray()) + @('studio.exe','new.exe','previous.js','previous.lnk','original.ini')) {
            $saved = Join-Path $rollback $file
            if (Test-Path -LiteralPath $saved -PathType Leaf) { Remove-Item -LiteralPath $saved }
        }
        foreach ($dir in @("$rollback\src","$rollback\assets",$rollback)) { [IO.Directory]::Delete($dir,$false) }
    } catch { Write-Warning "Update backup retained in $rollback" }
}
if (!$StageOnly) {
    try { Remove-PrismExtraction }
    catch { if (!$inAppUpdate) { [Windows.Forms.MessageBox]::Show('Prism is installed. Setup could not safely finish removing the extracted files. Your ZIP is unchanged.','Prism') | Out-Null } }
}
# created by prism.macroworks.co.uk
