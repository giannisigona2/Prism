# created by prism.macroworks.co.uk
param(
    [ValidateSet('Check','Install')][string]$Mode='Check',
    [string]$ExpectedVersion,
    [string]$ExpectedHash
)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$installed = '16.0'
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
# created by prism.macroworks.co.uk
# Only the local helper invokes this worker. It never takes a URL or install path from Spotify.
function Invoke-PrismUpdate {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $release = Invoke-RestMethod -Uri 'https://api.github.com/repos/giannisigona2/Prism/releases/latest' -TimeoutSec 12 -Headers @{'User-Agent'="Prism/$installed"}
    $package = Get-PrismRelease $release $installed
    if ($Mode -eq 'Check') {
        if ($package) {
            [Console]::WriteLine((@{ version=$package.Version; hash=$package.Hash } | ConvertTo-Json -Compress))
        } else {
            [Console]::WriteLine('{}')
        }
        return
    }
    if (!$package -or $package.Version -cne $ExpectedVersion -or $package.Hash -cne $ExpectedHash) {
        # Let the helper show the replacement offer for a separate click.
        exit 23
    }
    if (!(Get-Process Spotify -ErrorAction SilentlyContinue)) { throw 'Spotify closed.' }
    $temp=Join-Path ([IO.Path]::GetTempPath()) ('Prism-'+[guid]::NewGuid().ToString('N'))
    [void][IO.Directory]::CreateDirectory($temp)
    $zip=Join-Path $temp 'download.zip'
    $dir=Join-Path $temp 'release'
    try {
        [Console]::WriteLine('downloading')
        Invoke-WebRequest -UseBasicParsing -Uri $package.Url -OutFile $zip -TimeoutSec 60
        [Console]::WriteLine('verifying')
        Expand-PrismUpdate $package $zip $dir
        [Console]::WriteLine('installing')
        # Setup replaces the library helper. Keep all subsequent output local to this process.
        & "$dir\PrismFiles\setup\Install.ps1" -Destination $installRoot *> $null
    } finally {
        if ([IO.File]::Exists($zip)) { [IO.File]::Delete($zip) }
        if (![IO.Directory]::Exists($dir)) { [IO.Directory]::Delete($temp,$false) }
    }
}
if ($Mode -eq 'Check') {
    Invoke-PrismUpdate
} else {
    $lock=New-Object Threading.Mutex($false,'Local\PrismUpdateWindow')
    try {
        if (!$lock.WaitOne(0)) { throw 'An update is in progress.' }
        try { Invoke-PrismUpdate } finally { $lock.ReleaseMutex() }
    } finally { $lock.Dispose() }
}
# created by prism.macroworks.co.uk
