# created by prism.macroworks.co.uk
param([Parameter(Mandatory)][string]$OutputZip)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$root = Split-Path -Parent $PSScriptRoot
$items = @('Setup.bat')
$items += 'setup\Install.ps1','src\Prism.js','src\Pulse.cs','src\Creator.cs','src\creator.cjs','src\timeline.cjs','src\creator.html','src\stage.html','src\stage.js','src\desk.js','src\Update.ps1','src\lookup.cjs','src\server.cjs','src\formats.cjs','assets\prism.ico','assets\prism.svg','package.json','package-lock.json','LICENSE','NOTICE' | ForEach-Object { "PrismFiles\$_" }
$archive = [IO.Compression.ZipFile]::Open([IO.Path]::GetFullPath($OutputZip),'Create')
try {
    $inventory = foreach ($name in $items) {
        $path = Join-Path $root $name
        [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive,$path,$name.Replace('\','/')) | Out-Null
        @{name=$name;sha256=(Get-FileHash -LiteralPath $path).Hash}
    }
    $entry = $archive.CreateEntry('PrismFiles/release.json')
    $writer = [IO.StreamWriter]::new($entry.Open())
    try { $writer.Write((@{format='prism-release-1';files=$inventory} | ConvertTo-Json -Depth 4)) }
    finally { $writer.Dispose() }
} finally { $archive.Dispose() }
# created by prism.macroworks.co.uk
