$ErrorActionPreference = "Stop"

$Root = $PSScriptRoot
$AssetsWeb = Join-Path $Root "android-app\app\src\main\assets\web"
New-Item -ItemType Directory -Force -Path $AssetsWeb | Out-Null

Copy-Item (Join-Path $Root "index.html") (Join-Path $AssetsWeb "index.html") -Force
Copy-Item (Join-Path $Root "styles.css") (Join-Path $AssetsWeb "styles.css") -Force
Copy-Item (Join-Path $Root "aether.js") (Join-Path $AssetsWeb "aether.js") -Force
Remove-Item (Join-Path $AssetsWeb "app.js") -ErrorAction SilentlyContinue
Copy-Item (Join-Path $Root "extensions.html") (Join-Path $AssetsWeb "extensions.html") -Force
Copy-Item (Join-Path $Root "manifest.webmanifest") (Join-Path $AssetsWeb "manifest.webmanifest") -Force
Copy-Item (Join-Path $Root "sw.js") (Join-Path $AssetsWeb "sw.js") -Force
Copy-Item (Join-Path $Root "version.json") (Join-Path $AssetsWeb "version.json") -Force

$AssetsSrc = Join-Path $Root "assets"
$AssetsDst = Join-Path $AssetsWeb "assets"
if (Test-Path $AssetsDst) {
    Remove-Item $AssetsDst -Recurse -Force
}
if (Test-Path $AssetsSrc) {
    Copy-Item $AssetsSrc $AssetsDst -Recurse -Force
}

$env:JAVA_HOME = "C:\Users\dekde\AppData\Local\AndroidBuildTools\jdk\jdk-17.0.21.1+2"
$env:ANDROID_HOME = "C:\Users\dekde\AppData\Local\AndroidBuildTools\sdk"
$GradleBat = "C:\Users\dekde\AppData\Local\AndroidBuildTools\gradle\gradle-8.11.1\bin\gradle.bat"

Write-Host "Syncing web + media assets & building AETHER Interactive APK..."
& $GradleBat -p (Join-Path $Root "android-app") assembleDebug --no-daemon
if ($LASTEXITCODE -ne 0) {
    throw "Gradle assembleDebug failed with exit code $LASTEXITCODE"
}

$BuiltApk = Join-Path $Root "android-app\app\build\outputs\apk\debug\app-debug.apk"
$DestApk = Join-Path $Root "aether-interactive.apk"
Copy-Item $BuiltApk $DestApk -Force

$SizeMB = [Math]::Round((Get-Item $DestApk).Length / 1MB, 2)
Write-Host "APK ready: $DestApk ($SizeMB MB)"
