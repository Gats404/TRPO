# Скрипт для установки зависимостей с обработкой ошибок

Write-Host "Очистка кеша npm..." -ForegroundColor Yellow
npm cache clean --force

Write-Host "Удаление старых зависимостей..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force node_modules
}
if (Test-Path "package-lock.json") {
    Remove-Item -Force package-lock.json
}

Write-Host "Установка зависимостей..." -ForegroundColor Green
Write-Host "Это может занять несколько минут..." -ForegroundColor Yellow

# Попытка установки
npm install --registry https://registry.npmjs.org/

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nУстановка завершена успешно!" -ForegroundColor Green
    Write-Host "Теперь вы можете запустить приложение командой: npm start" -ForegroundColor Cyan
} else {
    Write-Host "`nОшибка при установке. Попробуйте:" -ForegroundColor Red
    Write-Host "1. npm cache clean --force" -ForegroundColor Yellow
    Write-Host "2. npm install -g expo-cli" -ForegroundColor Yellow
    Write-Host "3. npx expo install --fix" -ForegroundColor Yellow
}

