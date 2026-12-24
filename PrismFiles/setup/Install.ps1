# created by prism.macroworks.co.uk
param([string]$Destination,[switch]$StageOnly)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$source = Split-Path -Parent $PSScriptRoot
$packageRoot = Split-Path -Parent $source
$manifest = Join-Path $source 'release.json'
Add-Type -AssemblyName System.Windows.Forms
[Windows.Forms.Application]::EnableVisualStyles()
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
    $label.Text = "Setup applies Prism with Spicetify and adds a desktop shortcut. A watcher starts at Windows sign-in to enable live effects and word timing when Spotify runs. Spotify may restart."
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
    & $program @arguments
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
if (!$Destination -and !$StageOnly) { $Destination = Choose-Folder }
if (!$Destination) { exit 0 }
if (![Environment]::Is64BitOperatingSystem) { throw 'Requires 64-bit Windows.' }
$spotify = Join-Path $env:APPDATA 'Spotify\Spotify.exe'
if (!$StageOnly -and !(Test-Path -LiteralPath $spotify)) { throw 'Install the desktop version from spotify.com, sign in, then run setup again.' }
$target = [IO.Path]::GetFullPath($Destination)
if (($target.TrimEnd('\') + '\').StartsWith(($packageRoot.TrimEnd('\') + '\'),[StringComparison]::OrdinalIgnoreCase)) {
    throw 'Choose an installation folder outside the extracted setup folder.'
}
if (Test-Path -LiteralPath $target) {
    if (Get-ChildItem -Force -LiteralPath $target) { throw 'Choose an empty folder for this build. Existing files have been left alone.' }
}
[IO.Directory]::CreateDirectory($target) | Out-Null
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
foreach ($item in 'src','assets','package.json','package-lock.json','LICENSE','NOTICE') {
    Copy-Item -LiteralPath (Join-Path $source $item) -Destination $target -Recurse
}
Push-Location -LiteralPath $target
try {
    $version = 'node-v24.24.0-win-x64'
    Fetch-Zip "https://nodejs.org/dist/v24.24.0/$version.zip" '97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc' $target
    Rename-Item -LiteralPath (Join-Path $target $version) -NewName runtime
    $node = Join-Path $target 'runtime\node.exe'
    Run-Checked $node @('runtime\node_modules\npm\bin\npm-cli.js','ci','--omit=dev','--ignore-scripts','--no-fund','--no-audit','--cache',"$target\npm-cache")
    Run-Checked $node @('--check','src\Prism.js')
    Run-Checked $node @('-e',"require('./src/lookup.cjs')")
    $compiler = Join-Path $env:windir 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
    Run-Checked $compiler @('/nologo','/target:winexe','/optimize+','/win32icon:assets\prism.ico','/out:Prism.exe','src\Pulse.cs')
    $cli = (Get-Command spicetify.exe -ErrorAction SilentlyContinue).Source
    if (!$cli) { $cli = Join-Path $env:LOCALAPPDATA 'spicetify\spicetify.exe' }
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
    Copy-Item -LiteralPath $config -Destination "$target\original.ini"
    if (Test-Path -LiteralPath $extension) { Copy-Item -LiteralPath $extension -Destination "$target\previous.js" }
    try {
        Copy-Item -LiteralPath "$target\src\Prism.js" -Destination $extension -Force
        if (!(Select-String -LiteralPath $config -Pattern '^\s*extensions\s*=.*\bPrism\.js\b' -Quiet)) {
            Run-Checked $cli @('config','extensions','Prism.js')
        }
        if (!(Select-String -LiteralPath $config -Pattern '^\s*version\s*=\s*\d' -Quiet)) { Run-Checked $cli @('backup') }
        Run-Checked $cli @('apply')
    } catch {
        Copy-Item -LiteralPath "$target\original.ini" -Destination $config -Force
        if (Test-Path "$target\previous.js") { Copy-Item -LiteralPath "$target\previous.js" -Destination $extension -Force }
        elseif (Test-Path -LiteralPath $extension) { Remove-Item -LiteralPath $extension }
        throw
    }
    $desktop = [Environment]::GetFolderPath('DesktopDirectory')
    $link = Join-Path $desktop 'Spotify + Prism.lnk'
    if (Test-Path -LiteralPath $link) { Copy-Item -LiteralPath $link -Destination "$target\previous.lnk" }
    $shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($link)
    $shortcut.TargetPath = "$target\Prism.exe"
    $shortcut.Arguments = ''
    $shortcut.WorkingDirectory = $target
    $shortcut.IconLocation = "$target\assets\prism.ico,0"
    $shortcut.Save()
    $startup = [Environment]::GetFolderPath('Startup')
    $watch = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $startup 'Prism Watcher.lnk'))
    $watch.TargetPath = "$target\Prism.exe"
    $watch.Arguments = '--watch'
    $watch.WorkingDirectory = $target
    $watch.Save()
    Start-Process -FilePath "$target\Prism.exe" -ArgumentList '--watch' -WorkingDirectory $target -WindowStyle Hidden
    [Windows.Forms.MessageBox]::Show('Open Spotify normally. Click Prism in the playback bar for fullscreen. The Spotify + Prism desktop shortcut is a backup.','Prism installed') | Out-Null
} finally { Pop-Location }
if (!$StageOnly) {
    try { Remove-PrismExtraction }
    catch { [Windows.Forms.MessageBox]::Show('Prism is installed. Setup could not safely finish removing the extracted files. Your ZIP is unchanged.','Prism') | Out-Null }
}
# created by prism.macroworks.co.uk
