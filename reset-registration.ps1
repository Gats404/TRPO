# Скрипт для сброса регистрации пользователя
# Использование: .\reset-registration.ps1

Write-Host "=== Сброс регистрации пользователя ===" -ForegroundColor Green
Write-Host ""

# Для веб-версии - очистка localStorage через консоль браузера
Write-Host "Для веб-версии:" -ForegroundColor Yellow
Write-Host "Откройте консоль браузера (F12) и выполните следующие команды:" -ForegroundColor Cyan
Write-Host ""
Write-Host "  localStorage.removeItem('diet_app_users');" -ForegroundColor White
Write-Host "  localStorage.removeItem('currentUserId');" -ForegroundColor White
Write-Host ""

# Для мобильной версии - очистка через AsyncStorage
Write-Host "Для мобильной версии (React Native):" -ForegroundColor Yellow
Write-Host "Данные хранятся в AsyncStorage и SQLite базе данных" -ForegroundColor Cyan
Write-Host ""

Write-Host "Чтобы сбросить регистрацию в приложении:" -ForegroundColor Yellow
Write-Host "1. Удалите приложение с устройства" -ForegroundColor White
Write-Host "2. Или используйте функцию clearAllUsers() в коде" -ForegroundColor White
Write-Host ""

Write-Host "Для быстрого сброса в коде:" -ForegroundColor Yellow
Write-Host "Откройте консоль разработчика и выполните:" -ForegroundColor Cyan
Write-Host ""
Write-Host "  import { clearAllUsers } from './src/database/database';" -ForegroundColor White
Write-Host "  import AsyncStorage from '@react-native-async-storage/async-storage';" -ForegroundColor White
Write-Host "  await clearAllUsers();" -ForegroundColor White
Write-Host "  await AsyncStorage.removeItem('currentUserId');" -ForegroundColor White
Write-Host ""

Write-Host "=== Готово ===" -ForegroundColor Green
