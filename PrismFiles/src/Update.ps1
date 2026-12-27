# created by prism.macroworks.co.uk
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$installed = '15.6'
$installRoot = Split-Path -Parent $PSScriptRoot
function Get-PrismRelease($release, $current) {
    if ($release.draft -or $release.prerelease -or $release.tag_name -cnotmatch '^v(\d+\.\d+(?:\.\d+)?)$') { return }
    $version = $Matches[1]
    if ([version]$version -le [version]$current) { return }
    $name = "Prism-$version.zip"
    $url = "https://github.com/giannisigona2/Prism/releases/download/v$version/$name"
    foreach ($a in $release.assets) {
        if ($a.name -ceq $name -and $a.browser_download_url -ceq $url -and $a.digest -cmatch '^sha256:[a-f0-9]{64}$' -and $a.size -gt 0 -and $a.size -lt 33554432) {
            return [pscustomobject]@{ Version=$version; Url=$url; Hash=$a.digest.Substring(7); Length=$a.size }
        }
    }
}
function Expand-PrismUpdate($package,$zip,$dir) {
    if ((Get-Item -LiteralPath $zip).Length -ne $package.Length -or (Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne $package.Hash) { throw 'The download failed verification.' }
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $archive = [IO.Compression.ZipFile]::OpenRead($zip)
    try {
        $total = 0
        foreach ($item in $archive.Entries) {
            $total += $item.Length
            if ($item.FullName -notmatch '^(?:Setup\.bat|PrismFiles/(?:[a-z0-9_-]+/)*[a-z0-9_.-]+)$' -or $item.FullName.Contains('..') -or $total -gt 67108864) { throw 'Unexpected package layout.' }
        }
        if (!$archive.GetEntry('PrismFiles/setup/Install.ps1')) { throw 'Missing installer.' }
    } finally { $archive.Dispose() }
    [IO.Compression.ZipFile]::ExtractToDirectory($zip,$dir)
}
function Start-PrismCheck {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    try {
        $release = Invoke-RestMethod -Uri 'https://api.github.com/repos/giannisigona2/Prism/releases/latest' -TimeoutSec 10 -Headers @{'User-Agent'="Prism/$installed"}
        $package = Get-PrismRelease $release $installed
    } catch { return }
    if (!$package -or !(Get-Process Spotify -ErrorAction SilentlyContinue)) { return }
    Add-Type -AssemblyName System.Windows.Forms
    [Windows.Forms.Application]::EnableVisualStyles()
    $form = New-Object Windows.Forms.Form
    $form.Text = 'Prism update'
    $form.Icon = New-Object Drawing.Icon (Join-Path $installRoot 'assets\prism.ico')
    $form.FormBorderStyle='FixedDialog'
    $form.MaximizeBox=$false
    $form.MinimizeBox=$false
    $form.StartPosition='CenterScreen'
    $form.ClientSize=New-Object Drawing.Size(365,147)
    $label=New-Object Windows.Forms.Label
    $label.SetBounds(18,17,335,66)
    $label.Text="Prism $($package.Version) is ready. Update now?`r`n`r`nSettings and lyrics stay saved. Spotify may restart."
    $later=New-Object Windows.Forms.Button
    $later.SetBounds(133,94,95,34)
    $later.Text='Later'
    $later.DialogResult='Cancel'
    $form.CancelButton=$later
    $update=New-Object Windows.Forms.Button
    $update.SetBounds(237,94,109,34)
    $update.Text='Update'
    $update.Add_Click({
        $update.Enabled=$later.Enabled=$false
        $form.ControlBox=$false
        $label.Text='Downloading and verifying Prism...'
        $form.Refresh()
        try {
            $temp=Join-Path ([IO.Path]::GetTempPath()) ('Prism-'+[guid]::NewGuid().ToString('N'))
            [void][IO.Directory]::CreateDirectory($temp)
            $zip=Join-Path $temp 'download.zip'
            $dir=Join-Path $temp 'release'
            Invoke-WebRequest -UseBasicParsing -Uri $package.Url -OutFile $zip -TimeoutSec 60
            Expand-PrismUpdate $package $zip $dir
            Remove-Item -LiteralPath $zip
            $label.Text='Updating Prism...'
            $form.Refresh()
            & "$dir\PrismFiles\setup\Install.ps1" -Destination $installRoot
            if (![IO.Directory]::Exists($dir)) { [IO.Directory]::Delete($temp,$false) }
        } catch { [Windows.Forms.MessageBox]::Show($_.Exception.Message,'Prism update failed') | Out-Null }
        $form.Close()
    })
    $form.Controls.AddRange(@($label,$later,$update))
    [void]$form.ShowDialog()
    $form.Dispose()
}
$lock=New-Object Threading.Mutex($false,'Local\PrismUpdateWindow')
try {
    if ($lock.WaitOne(0)) { try { Start-PrismCheck } finally { $lock.ReleaseMutex() } }
} finally { $lock.Dispose() }
# created by prism.macroworks.co.uk
