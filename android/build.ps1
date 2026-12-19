param([string]$Sdk=$env:ANDROID_HOME, [switch]$VerifyOnly)
$ErrorActionPreference='Stop'
if (!$Sdk) { $Sdk = "$env:USERPROFILE\AppData\Local\Android\Sdk" }
$tools = Join-Path $Sdk 'build-tools\36.0.0'
$platform = Join-Path $Sdk 'platforms\android-36\android.jar'
$key = "$env:USERPROFILE\.android\debug.keystore"
if (!(Test-Path -LiteralPath $key)) { throw "Missing Android debug keystore: $key" }
function Invoke-PuzzleBuild([string]$Tool) {
    & $Tool @args
    if ($LASTEXITCODE -ne 0) { throw "$Tool failed ($LASTEXITCODE)" }
}
$project=Split-Path $PSScriptRoot
$version=([xml](Get-Content "$PSScriptRoot\AndroidManifest.xml" -Raw)).manifest.versionName
$outputs=Join-Path $PSScriptRoot 'build\outputs'
$out=Join-Path $outputs "Clube-Puzzle-$version-teste.apk"
$build=Join-Path $PSScriptRoot ('build\'+[guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path "$build\assets","$build\classes" | Out-Null
Push-Location $build
try {
    $html=Get-Content -LiteralPath "$project\index.html" -Raw -Encoding UTF8
    $html=$html -replace '<link [^>]*https://fonts.googleapis.com[^>]*>',''
    [IO.File]::WriteAllText("$build\assets\index.html",$html)
    # Preserve os caminhos do index.html, inclusive os recursos carregados sob demanda.
    foreach ($folder in 'src','assets') {
        foreach ($file in Get-ChildItem -LiteralPath (Join-Path $project $folder) -File -Recurse) {
            if ($file.Extension -notin '.js','.css','.jpg','.wav') { continue }
            $relative=$file.FullName.Substring($project.Length+1)
            if ($relative.Replace('\','/') -cnotmatch '^[a-zA-Z0-9_/-]+\.(js|css|jpg|wav)$') {
                throw "Unsupported WebView path: $relative"
            }
            $destination=Join-Path "$build\assets" $relative
            [IO.Directory]::CreateDirectory((Split-Path -Parent $destination)) | Out-Null
            Copy-Item -LiteralPath $file.FullName -Destination $destination
        }
    }
    foreach ($ref in [regex]::Matches($html,'(?:src|href)="((?:src|assets)/[^"]+)"')) {
        $file = $ref.Groups[1].Value
        if (!(Test-Path -LiteralPath (Join-Path "$build\assets" $file) -PathType Leaf)) {
            throw "Missing file referenced by index.html: $file"
        }
    }
    Invoke-PuzzleBuild "$tools\aapt2.exe" compile --dir "$PSScriptRoot\res" -o compiled.zip
    Invoke-PuzzleBuild "$tools\aapt2.exe" link -I $platform --manifest "$PSScriptRoot\AndroidManifest.xml" -o base.apk compiled.zip
    Invoke-PuzzleBuild javac --release 8 -encoding UTF-8 -classpath $platform -d classes "$PSScriptRoot\MainActivity.java"
    Invoke-PuzzleBuild jar cf app.jar -C classes .
    Invoke-PuzzleBuild "$tools\d8.bat" --min-api 26 --lib $platform --output . app.jar
    # jar uses forward slashes for nested asset paths on Windows.
    Invoke-PuzzleBuild jar uf base.apk classes.dex assets
    $entries = & jar tf base.apk
    foreach ($asset in Get-ChildItem assets -Recurse -File) {
        $entry=$asset.FullName.Substring($build.Length+1).Replace('\','/')
        if ($entries -cnotcontains $entry) { throw "Missing APK entry: $entry" }
    }
    Invoke-PuzzleBuild "$tools\zipalign.exe" -f 4 base.apk aligned.apk
    Invoke-PuzzleBuild "$tools\apksigner.bat" sign --ks $key --ks-key-alias androiddebugkey --ks-pass pass:android --key-pass pass:android --v4-signing-enabled false --out signed.apk aligned.apk
    Invoke-PuzzleBuild "$tools\apksigner.bat" verify --verbose signed.apk
    Invoke-PuzzleBuild "$tools\zipalign.exe" -c 4 signed.apk
    if ($VerifyOnly) {
        Write-Output "Verified $build\signed.apk"
    } else {
        [IO.Directory]::CreateDirectory($outputs) | Out-Null
        Copy-Item -LiteralPath signed.apk -Destination $out
        Get-FileHash $out
    }
} finally {
    Pop-Location
}
