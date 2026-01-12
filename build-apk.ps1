# Скрипт для сборки APK файла
# Использование: .\build-apk.ps1

Write-Host "=== Сборка APK файла ===" -ForegroundColor Green
Write-Host ""

# Проверка установки EAS CLI
Write-Host "Проверка EAS CLI..." -ForegroundColor Yellow
$easInstalled = Get-Command eas -ErrorAction SilentlyContinue

if (-not $easInstalled) {
    Write-Host "EAS CLI не установлен. Устанавливаю..." -ForegroundColor Yellow
    npm install -g eas-cli
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Ошибка при установке EAS CLI" -ForegroundColor Red
        exit 1
    }
}

# Проверка входа в аккаунт
Write-Host ""
Write-Host "Проверка входа в аккаунт Expo..." -ForegroundColor Yellow
$loggedIn = eas whoami 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Вы не вошли в аккаунт. Войдите:" -ForegroundColor Yellow
    eas login
}

# Настройка проекта (если нужно)
if (-not (Test-Path "eas.json")) {
    Write-Host ""
    Write-Host "Настройка проекта..." -ForegroundColor Yellow
    eas build:configure
}

# Выбор типа сборки
Write-Host ""
Write-Host "Выберите тип сборки:" -ForegroundColor Cyan
Write-Host "1. Preview (APK для тестирования)" -ForegroundColor White
Write-Host "2. Production (APK для публикации)" -ForegroundColor White
$choice = Read-Host "Введите номер (1 или 2)"

if ($choice -eq "2") {
    Write-Host ""
    Write-Host "Запуск production сборки..." -ForegroundColor Green
    npm run build:android:prod
} else {
    Write-Host ""
    Write-Host "Запуск preview сборки..." -ForegroundColor Green
    npm run build:android
}

Write-Host ""
Write-Host "Сборка запущена! Дождитесь завершения." -ForegroundColor Green
Write-Host "После завершения вы получите ссылку для скачивания APK." -ForegroundColor Yellow


