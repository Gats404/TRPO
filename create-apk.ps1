# Simple APK creation script
# This will use EAS Build with proper configuration

Write-Host "=== Creating APK File ===" -ForegroundColor Green
Write-Host ""

# Check if EAS CLI is installed
Write-Host "Checking EAS CLI..." -ForegroundColor Yellow
$easInstalled = Get-Command eas -ErrorAction SilentlyContinue

if (-not $easInstalled) {
    Write-Host "Installing EAS CLI..." -ForegroundColor Yellow
    npm install -g eas-cli
}

# Check login
Write-Host "Checking Expo login..." -ForegroundColor Yellow
$whoami = eas whoami 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Please login to Expo first:" -ForegroundColor Yellow
    Write-Host "Run: eas login" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Or register: eas register" -ForegroundColor Cyan
    exit 1
}

# Ensure dependencies are installed
Write-Host "Checking dependencies..." -ForegroundColor Yellow
if (-not (Test-Path ".\node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    yarn install
}

# Build APK
Write-Host ""
Write-Host "Starting APK build..." -ForegroundColor Green
Write-Host "This will take 10-20 minutes..." -ForegroundColor Yellow
Write-Host ""

eas build --platform android --profile preview --non-interactive

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "=== BUILD COMPLETED ===" -ForegroundColor Green
    Write-Host "Check your Expo dashboard for the download link" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "=== BUILD FAILED ===" -ForegroundColor Red
    Write-Host "Check the error messages above" -ForegroundColor Yellow
}

