# Simple APK Build Script
# This script creates APK using EAS Build with local profile

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Building Android APK" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if eas-cli is installed
Write-Host "[1/4] Checking EAS CLI..." -ForegroundColor Yellow
$easInstalled = Get-Command eas -ErrorAction SilentlyContinue

if (-not $easInstalled) {
    Write-Host "  Installing EAS CLI..." -ForegroundColor Yellow
    npm install -g eas-cli
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Failed to install EAS CLI" -ForegroundColor Red
        exit 1
    }
}

Write-Host "  [OK] EAS CLI ready" -ForegroundColor Green

# Check login
Write-Host ""
Write-Host "[2/4] Checking Expo account..." -ForegroundColor Yellow
$loggedIn = eas whoami 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "  Please login to Expo:" -ForegroundColor Yellow
    eas login
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Login failed" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "  [OK] Logged in" -ForegroundColor Green
}

# Build APK
Write-Host ""
Write-Host "[3/4] Building APK (this will take 10-20 minutes)..." -ForegroundColor Yellow
Write-Host "  Using EAS Build cloud service..." -ForegroundColor Yellow
Write-Host "  Please wait..." -ForegroundColor Yellow
Write-Host ""

eas build --platform android --profile preview --non-interactive

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "[4/4] Build completed!" -ForegroundColor Green
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  BUILD SUCCESSFUL!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Download the APK from the link provided above" -ForegroundColor Cyan
    Write-Host "Or check your Expo dashboard:" -ForegroundColor Cyan
    Write-Host "  https://expo.dev/accounts/batare96/projects/diet-app/builds" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "  ERROR: Build failed" -ForegroundColor Red
    Write-Host "  Check the error messages above" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Alternative: Try local build" -ForegroundColor Yellow
    Write-Host "  Run: npm run build:android:local" -ForegroundColor White
    exit 1
}

