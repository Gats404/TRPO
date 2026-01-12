# Final APK Build Script with encoding fix
# This script builds APK handling paths with non-ASCII characters

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Building Android APK" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Get current directory
$projectRoot = Get-Location
Write-Host "Project root: $projectRoot" -ForegroundColor Gray
Write-Host ""

# Step 1: Check if android folder exists
Write-Host "[1/5] Checking Android project..." -ForegroundColor Yellow

if (-not (Test-Path ".\android")) {
    Write-Host "  Generating Android project..." -ForegroundColor Yellow
    npx expo prebuild --platform android --clean
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Failed to generate Android project" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "  [OK] Android project exists" -ForegroundColor Green
}

# Step 2: Fix settings.gradle encoding issue
Write-Host ""
Write-Host "[2/5] Fixing settings.gradle..." -ForegroundColor Yellow

$settingsGradle = @"
rootProject.name = 'DietApp'

// Fix for paths with non-ASCII characters
def getExpoPath() {
    def result = ["node", "--print", "require.resolve('expo/package.json')"].execute(null, rootDir)
    result.waitFor()
    def expoPackageJson = result.text.trim()
    return new File(expoPackageJson).getParentFile()
}

def expoPath = getExpoPath()
apply from: new File(expoPath, "scripts/autolinking.gradle")
useExpoModules()

def getCliPath() {
    def result = ["node", "--print", "require.resolve('@react-native-community/cli-platform-android/package.json')"].execute(null, rootDir)
    result.waitFor()
    def cliPackageJson = result.text.trim()
    return new File(cliPackageJson).getParentFile()
}

def cliPath = getCliPath()
apply from: new File(cliPath, "native_modules.gradle")
applyNativeModulesSettingsGradle(settings)

include ':app'

def getGradlePluginPath() {
    def result = ["node", "--print", "require.resolve('@react-native/gradle-plugin/package.json')"].execute(null, rootDir)
    result.waitFor()
    def pluginPackageJson = result.text.trim()
    return new File(pluginPackageJson).getParentFile()
}

def gradlePluginPath = getGradlePluginPath()
includeBuild(gradlePluginPath)
"@

[System.IO.File]::WriteAllText("$PWD\android\settings.gradle", $settingsGradle, [System.Text.UTF8Encoding]::new($false))
Write-Host "  [OK] settings.gradle fixed" -ForegroundColor Green

# Step 3: Build APK
Write-Host ""
Write-Host "[3/5] Building APK (this may take 10-15 minutes)..." -ForegroundColor Yellow
Write-Host "  Please wait..." -ForegroundColor Yellow
Write-Host ""

Push-Location ".\android"

# Set environment variables for Gradle
$env:GRADLE_OPTS = "-Dfile.encoding=UTF-8"

# Build release APK
.\gradlew.bat assembleRelease --no-daemon

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "  Release build failed, trying debug build..." -ForegroundColor Yellow
    .\gradlew.bat assembleDebug --no-daemon
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "  ERROR: Gradle build failed" -ForegroundColor Red
        Pop-Location
        exit 1
    } else {
        $apkPath = ".\app\build\outputs\apk\debug\app-debug.apk"
        $buildType = "debug"
    }
} else {
    $apkPath = ".\app\build\outputs\apk\release\app-release.apk"
    $buildType = "release"
}

Pop-Location

# Step 4: Copy APK to root
Write-Host ""
Write-Host "[4/5] Copying APK..." -ForegroundColor Yellow

if (Test-Path ".\android\$apkPath") {
    $finalApkPath = ".\diet-app-$buildType.apk"
    Copy-Item ".\android\$apkPath" -Destination $finalApkPath -Force
    
    $apkSize = (Get-Item $finalApkPath).Length / 1MB
    Write-Host "  [OK] APK copied to: $finalApkPath" -ForegroundColor Green
} else {
    Write-Host "  ERROR: APK not found at: .\android\$apkPath" -ForegroundColor Red
    exit 1
}

# Step 5: Summary
Write-Host ""
Write-Host "[5/5] Build complete!" -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  BUILD SUCCESSFUL!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "APK Location: $finalApkPath" -ForegroundColor Cyan
Write-Host "APK Size: $([math]::Round($apkSize, 2)) MB" -ForegroundColor Cyan
Write-Host "Build Type: $buildType" -ForegroundColor Cyan
Write-Host ""
Write-Host "To install on Android:" -ForegroundColor Yellow
Write-Host "  1. Transfer APK to your Android device" -ForegroundColor White
Write-Host "  2. Enable 'Install from unknown sources'" -ForegroundColor White
Write-Host "  3. Open APK and install" -ForegroundColor White
Write-Host ""

