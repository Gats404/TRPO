# EAS Build Script for Android APK
# This script builds APK using EAS Build (cloud build service)
# No need for Java 11+ or Android Studio locally

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Building Android APK via EAS Build" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if EAS CLI is installed
Write-Host "[1/4] Checking EAS CLI..." -ForegroundColor Yellow
$easInstalled = Get-Command eas -ErrorAction SilentlyContinue
if (-not $easInstalled) {
    Write-Host "  Installing EAS CLI..." -ForegroundColor Yellow
    npm install -g eas-cli
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Failed to install EAS CLI" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "  [OK] EAS CLI is installed" -ForegroundColor Green
}

Write-Host ""
Write-Host "[2/4] Checking Expo account..." -ForegroundColor Yellow
Write-Host "  Please make sure you are logged in to Expo" -ForegroundColor Gray
Write-Host "  If not logged in, run: eas login" -ForegroundColor Gray

# Build APK
Write-Host ""
Write-Host "[3/4] Starting cloud build (this may take 15-20 minutes)..." -ForegroundColor Yellow
Write-Host "  Building APK in the cloud..." -ForegroundColor Yellow
Write-Host ""

# Use preview profile to build APK
npx eas-cli build --platform android --profile preview --non-interactive

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "  ERROR: EAS Build failed" -ForegroundColor Red
    Write-Host "  Make sure you are logged in: eas login" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "[4/4] Build complete!" -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  BUILD SUCCESSFUL!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Download your APK from the link provided above" -ForegroundColor Cyan
Write-Host "Or check your Expo dashboard: https://expo.dev/accounts/[your-account]/projects/diet-app/builds" -ForegroundColor Cyan
Write-Host ""




