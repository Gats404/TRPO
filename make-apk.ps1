# Complete APK build script
# This script will handle everything automatically

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  APK Build Script" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Install EAS CLI if needed
Write-Host "[1/5] Checking EAS CLI..." -ForegroundColor Yellow
$easInstalled = Get-Command eas -ErrorAction SilentlyContinue
if (-not $easInstalled) {
    Write-Host "  Installing EAS CLI..." -ForegroundColor Yellow
    npm install -g eas-cli
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Failed to install EAS CLI" -ForegroundColor Red
        exit 1
    }
}
Write-Host "  OK: EAS CLI ready" -ForegroundColor Green

# Step 2: Check login
Write-Host ""
Write-Host "[2/5] Checking Expo account..." -ForegroundColor Yellow
$whoami = eas whoami 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "  ERROR: Not logged in to Expo" -ForegroundColor Red
    Write-Host ""
    Write-Host "  Please run:" -ForegroundColor Yellow
    Write-Host "    eas login" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "  Or register:" -ForegroundColor Yellow
    Write-Host "    eas register" -ForegroundColor Cyan
    exit 1
}
Write-Host "  OK: Logged in" -ForegroundColor Green

# Step 3: Install dependencies
Write-Host ""
Write-Host "[3/5] Checking dependencies..." -ForegroundColor Yellow
if (-not (Test-Path ".\node_modules")) {
    Write-Host "  Installing dependencies..." -ForegroundColor Yellow
    yarn install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Failed to install dependencies" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "  OK: Dependencies installed" -ForegroundColor Green
}

# Step 4: Check configuration
Write-Host ""
Write-Host "[4/5] Checking configuration..." -ForegroundColor Yellow
if (-not (Test-Path ".\eas.json")) {
    Write-Host "  Configuring EAS..." -ForegroundColor Yellow
    eas build:configure
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: Failed to configure EAS" -ForegroundColor Red
        exit 1
    }
}
Write-Host "  OK: Configuration ready" -ForegroundColor Green

# Step 5: Build APK
Write-Host ""
Write-Host "[5/5] Building APK..." -ForegroundColor Yellow
Write-Host ""
Write-Host "  This will take 10-20 minutes..." -ForegroundColor Cyan
Write-Host "  Please wait..." -ForegroundColor Cyan
Write-Host ""

eas build --platform android --profile preview --non-interactive

Write-Host ""
if ($LASTEXITCODE -eq 0) {
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  BUILD SUCCESSFUL!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Check your Expo dashboard for the download link:" -ForegroundColor Cyan
    Write-Host "https://expo.dev/accounts/batare96/projects/diet-app/builds" -ForegroundColor White
} else {
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "  BUILD FAILED" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Check the error messages above for details" -ForegroundColor Yellow
    Write-Host "Or check logs at:" -ForegroundColor Yellow
    Write-Host "https://expo.dev/accounts/batare96/projects/diet-app/builds" -ForegroundColor White
}

