# Script for fixing build issues
# Usage: .\fix-build-issues.ps1

Write-Host "=== Checking and fixing build issues ===" -ForegroundColor Green
Write-Host ""

$issues = @()
$fixed = @()

# Check 1: Icon files
Write-Host "1. Checking icon files..." -ForegroundColor Yellow

$requiredFiles = @(
    @{Path = ".\assets\icon.png"; Name = "icon.png"; Size = "1024x1024"},
    @{Path = ".\assets\splash.png"; Name = "splash.png"; Size = "recommended 1284x2778"},
    @{Path = ".\assets\adaptive-icon.png"; Name = "adaptive-icon.png"; Size = "1024x1024"}
)

foreach ($file in $requiredFiles) {
    if (Test-Path $file.Path) {
        Write-Host "  [OK] $($file.Name) found" -ForegroundColor Green
    } else {
        Write-Host "  [X] $($file.Name) missing" -ForegroundColor Red
        $issues += "Missing file: $($file.Name) ($($file.Size))"
    }
}

# Check 2: node_modules
Write-Host ""
Write-Host "2. Checking dependencies..." -ForegroundColor Yellow

if (Test-Path ".\node_modules") {
    Write-Host "  [OK] node_modules exists" -ForegroundColor Green
} else {
    Write-Host "  [X] node_modules missing" -ForegroundColor Red
    $issues += "node_modules missing. Run: yarn install"
}

# Check 3: eas.json
Write-Host ""
Write-Host "3. Checking EAS configuration..." -ForegroundColor Yellow

$easContent = $null
if (Test-Path ".\eas.json") {
    try {
        $easContent = Get-Content ".\eas.json" -Raw | ConvertFrom-Json
        if ($easContent.cli.appVersionSource) {
            Write-Host "  [OK] appVersionSource configured" -ForegroundColor Green
        } else {
            Write-Host "  [X] appVersionSource not configured" -ForegroundColor Red
            $issues += "appVersionSource not configured in eas.json"
        }
    } catch {
        Write-Host "  [X] Error reading eas.json" -ForegroundColor Red
        $issues += "Error reading eas.json"
    }
} else {
    Write-Host "  [X] eas.json missing" -ForegroundColor Red
    $issues += "eas.json missing. Run: eas build:configure"
}

# Check 4: package.json
Write-Host ""
Write-Host "4. Checking package.json..." -ForegroundColor Yellow

if (Test-Path ".\package.json") {
    try {
        $packageContent = Get-Content ".\package.json" -Raw | ConvertFrom-Json
        if ($packageContent.scripts.'build:android') {
            Write-Host "  [OK] Build scripts configured" -ForegroundColor Green
        } else {
            Write-Host "  [X] Build scripts missing" -ForegroundColor Red
            $issues += "Build scripts missing in package.json"
        }
    } catch {
        Write-Host "  [X] Error reading package.json" -ForegroundColor Red
        $issues += "Error reading package.json"
    }
} else {
    Write-Host "  [X] package.json missing" -ForegroundColor Red
    $issues += "package.json missing"
}

# Check 5: app.json
Write-Host ""
Write-Host "5. Checking app.json..." -ForegroundColor Yellow

if (Test-Path ".\app.json") {
    try {
        $appContent = Get-Content ".\app.json" -Raw | ConvertFrom-Json
        if ($appContent.expo.android.versionCode) {
            Write-Host "  [OK] versionCode configured" -ForegroundColor Green
        } else {
            Write-Host "  [X] versionCode not configured" -ForegroundColor Red
            $issues += "versionCode not configured in app.json"
        }
        
        if ($appContent.expo.extra.eas.projectId) {
            Write-Host "  [OK] EAS projectId configured" -ForegroundColor Green
        } else {
            Write-Host "  [!] EAS projectId not configured" -ForegroundColor Yellow
            $issues += "EAS projectId not configured. Run: eas build:configure"
        }
    } catch {
        Write-Host "  [X] Error reading app.json" -ForegroundColor Red
        $issues += "Error reading app.json"
    }
} else {
    Write-Host "  [X] app.json missing" -ForegroundColor Red
    $issues += "app.json missing"
}

# Summary
Write-Host ""
Write-Host "=== Check Results ===" -ForegroundColor Cyan

if ($issues.Count -eq 0) {
    Write-Host "[OK] All checks passed!" -ForegroundColor Green
    Write-Host ""
    Write-Host "You can run the build:" -ForegroundColor Cyan
    Write-Host "  npm run build:android" -ForegroundColor White
} else {
    Write-Host "Found issues: $($issues.Count)" -ForegroundColor Yellow
    Write-Host ""
    foreach ($issue in $issues) {
        Write-Host "  - $issue" -ForegroundColor Red
    }
    Write-Host ""
    Write-Host "=== Recommendations ===" -ForegroundColor Cyan
    
    # Auto-fix
    $fix = Read-Host "Try to fix issues automatically? (y/n)"
    
    if ($fix -eq "y" -or $fix -eq "Y") {
        Write-Host ""
        Write-Host "Fixing issues..." -ForegroundColor Yellow
        
        # Reinstall dependencies
        if (-not (Test-Path ".\node_modules")) {
            Write-Host "Reinstalling dependencies..." -ForegroundColor Yellow
            yarn install
            $fixed += "Dependencies reinstalled"
        }
        
        # Configure EAS
        if (-not (Test-Path ".\eas.json")) {
            Write-Host "Configuring EAS..." -ForegroundColor Yellow
            Write-Host "Run manually: eas build:configure" -ForegroundColor Cyan
        } elseif ($null -ne $easContent -and -not $easContent.cli.appVersionSource) {
            Write-Host "Configuring EAS..." -ForegroundColor Yellow
            Write-Host "Run manually: eas build:configure" -ForegroundColor Cyan
        }
        
        Write-Host ""
        Write-Host "Fixed: $($fixed.Count) issues" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "For detailed information see the documentation file" -ForegroundColor Cyan
