# Пошаговая установка зависимостей

Write-Host "=== Установка зависимостей для Diet App ===" -ForegroundColor Cyan
Write-Host ""

# Шаг 1: Очистка
Write-Host "[1/5] Очистка кеша npm..." -ForegroundColor Yellow
npm cache clean --force

# Шаг 2: Удаление старых файлов
Write-Host "[2/5] Удаление старых зависимостей..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force node_modules
    Write-Host "   node_modules удален" -ForegroundColor Gray
}
if (Test-Path "package-lock.json") {
    Remove-Item -Force package-lock.json
    Write-Host "   package-lock.json удален" -ForegroundColor Gray
}

# Шаг 3: Установка основных зависимостей Expo
Write-Host "[3/5] Установка основных зависимостей (Expo, React)..." -ForegroundColor Green
npm install expo@~49.0.0 react@18.2.0 react-native@0.72.6 --no-optional

if ($LASTEXITCODE -ne 0) {
    Write-Host "   Ошибка при установке основных зависимостей" -ForegroundColor Red
    exit 1
}

# Шаг 4: Установка навигации
Write-Host "[4/5] Установка навигации..." -ForegroundColor Green
npm install @react-navigation/native@^6.1.9 @react-navigation/bottom-tabs@^6.5.11 @react-navigation/stack@^6.3.20 --no-optional

# Шаг 5: Установка остальных зависимостей
Write-Host "[5/5] Установка остальных зависимостей..." -ForegroundColor Green
npm install --no-optional

Write-Host ""
if ($LASTEXITCODE -eq 0) {
    Write-Host "=== Установка завершена успешно! ===" -ForegroundColor Green
    Write-Host ""
    Write-Host "Теперь установите дополнительные пакеты:" -ForegroundColor Yellow
    Write-Host "  npm install expo-image-picker expo-camera react-native-chart-kit react-native-svg" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Затем запустите приложение:" -ForegroundColor Yellow
    Write-Host "  npm start" -ForegroundColor Cyan
} else {
    Write-Host "=== Ошибка при установке ===" -ForegroundColor Red
    Write-Host ""
    Write-Host "Попробуйте альтернативный способ:" -ForegroundColor Yellow
    Write-Host "  1. npm install -g yarn" -ForegroundColor Cyan
    Write-Host "  2. yarn install" -ForegroundColor Cyan
}


