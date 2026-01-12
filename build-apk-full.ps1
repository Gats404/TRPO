# Full APK Build Script
# This script will build a complete APK file for Android

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Android APK Build Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$ErrorActionPreference = "Stop"

# Step 1: Check dependencies
Write-Host "[1/6] Checking dependencies..." -ForegroundColor Yellow

if (-not (Test-Path ".\node_modules")) {
    Write-Host "  Installing dependencies..." -ForegroundColor Yellow
    yarn install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Failed to install dependencies" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "  [OK] Dependencies already installed" -ForegroundColor Green
}

# Step 2: Check required files
Write-Host ""
Write-Host "[2/6] Checking required files..." -ForegroundColor Yellow

$requiredFiles = @(".\assets\icon.png", ".\assets\splash.png", ".\assets\adaptive-icon.png")
$missingFiles = @()

foreach ($file in $requiredFiles) {
    if (-not (Test-Path $file)) {
        $missingFiles += $file
        Write-Host "  [X] Missing: $file" -ForegroundColor Red
    } else {
        Write-Host "  [OK] Found: $file" -ForegroundColor Green
    }
}

if ($missingFiles.Count -gt 0) {
    Write-Host ""
    Write-Host "  WARNING: Some icon files are missing!" -ForegroundColor Yellow
    Write-Host "  The build will continue, but you may need to add them later." -ForegroundColor Yellow
}

# Step 3: Generate native Android project
Write-Host ""
Write-Host "[3/6] Generating native Android project..." -ForegroundColor Yellow

if (Test-Path ".\android") {
    Write-Host "  Removing existing android folder..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force ".\android"
}

Write-Host "  Running expo prebuild..." -ForegroundColor Yellow
npx expo prebuild --platform android --clean

if ($LASTEXITCODE -ne 0) {
    Write-Host "  ERROR: Failed to generate Android project" -ForegroundColor Red
    Write-Host "  Trying alternative method..." -ForegroundColor Yellow
    
    # Try with npx expo install
    npx expo install --fix
    npx expo prebuild --platform android --clean
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Could not generate Android project" -ForegroundColor Red
        exit 1
    }
}

Write-Host "  [OK] Android project generated" -ForegroundColor Green

# Step 4: Check for Android SDK
Write-Host ""
Write-Host "[4/6] Checking Android SDK..." -ForegroundColor Yellow

$androidHome = $env:ANDROID_HOME
if (-not $androidHome) {
    $androidHome = $env:ANDROID_SDK_ROOT
}

if (-not $androidHome) {
    $androidHome = "$env:LOCALAPPDATA\Android\Sdk"
}

if (Test-Path $androidHome) {
    Write-Host "  [OK] Android SDK found at: $androidHome" -ForegroundColor Green
} else {
    Write-Host "  [WARNING] Android SDK not found in standard location" -ForegroundColor Yellow
    Write-Host "  You may need to install Android Studio and set ANDROID_HOME" -ForegroundColor Yellow
    Write-Host "  Continuing anyway..." -ForegroundColor Yellow
}

# Step 5: Build APK with Gradle
Write-Host ""
Write-Host "[5/6] Building APK with Gradle..." -ForegroundColor Yellow

Push-Location ".\android"

# Check if gradlew exists
if (-not (Test-Path ".\gradlew.bat")) {
    Write-Host "  ERROR: gradlew.bat not found" -ForegroundColor Red
    Pop-Location
    exit 1
}

Write-Host "  Running Gradle build (this may take several minutes)..." -ForegroundColor Yellow
Write-Host "  Please wait..." -ForegroundColor Yellow

# Build APK
.\gradlew.bat assembleRelease

if ($LASTEXITCODE -ne 0) {
    Write-Host "  ERROR: Gradle build failed" -ForegroundColor Red
    Write-Host "  Trying debug build instead..." -ForegroundColor Yellow
    
    .\gradlew.bat assembleDebug
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Gradle build failed completely" -ForegroundColor Red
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

# Step 6: Copy APK to root
Write-Host ""
Write-Host "[6/6] Finalizing..." -ForegroundColor Yellow

if (Test-Path ".\android\$apkPath") {
    $finalApkPath = ".\diet-app-$buildType.apk"
    Copy-Item ".\android\$apkPath" -Destination $finalApkPath -Force
    
    $apkSize = (Get-Item $finalApkPath).Length / 1MB
    Write-Host "  [OK] APK built successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  BUILD SUCCESSFUL!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "APK Location: $finalApkPath" -ForegroundColor Cyan
    Write-Host "APK Size: $([math]::Round($apkSize, 2)) MB" -ForegroundColor Cyan
    Write-Host "Build Type: $buildType" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "To install on Android device:" -ForegroundColor Yellow
    Write-Host "  1. Transfer the APK file to your Android device" -ForegroundColor White
    Write-Host "  2. Enable 'Install from unknown sources' in settings" -ForegroundColor White
    Write-Host "  3. Open the APK file and install" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host "  ERROR: APK file not found at expected location" -ForegroundColor Red
    Write-Host "  Expected: .\android\$apkPath" -ForegroundColor Red
    exit 1
}
