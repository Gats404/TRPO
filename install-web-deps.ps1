# Установка зависимостей для web-версии

Write-Host "Установка зависимостей для web-версии..." -ForegroundColor Green
Write-Host ""

# Установка через npx expo install (рекомендуется Expo)
Write-Host "Установка через Expo..." -ForegroundColor Yellow
npx expo install react-native-web@~0.19.6 react-dom@18.2.0 @expo/webpack-config@^19.0.0

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "Зависимости установлены успешно!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Теперь вы можете запустить приложение в браузере:" -ForegroundColor Cyan
    Write-Host "  npm run web" -ForegroundColor Yellow
} else {
    Write-Host ""
    Write-Host "Попытка установки через npm..." -ForegroundColor Yellow
    npm install react-native-web@~0.19.6 react-dom@18.2.0 @expo/webpack-config@^19.0.0
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "Зависимости установлены успешно!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Теперь вы можете запустить приложение в браузере:" -ForegroundColor Cyan
        Write-Host "  npm run web" -ForegroundColor Yellow
    } else {
        Write-Host ""
        Write-Host "Ошибка при установке. Попробуйте вручную:" -ForegroundColor Red
        Write-Host "  npx expo install react-native-web react-dom @expo/webpack-config" -ForegroundColor Yellow
    }
}


