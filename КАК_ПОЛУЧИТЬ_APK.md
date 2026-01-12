# Как получить APK файл для Android

## ✅ Что уже сделано

1. ✅ Проект настроен для сборки APK
2. ✅ Конфигурация EAS создана
3. ✅ Все необходимые файлы проверены
4. ✅ Сборка запущена

## 📱 Получение APK файла

### Способ 1: Через EAS Build (Рекомендуется)

Сборка уже запущена! Выполните команду:

```powershell
eas build --platform android --profile preview
```

**Что происходит:**
- Проект загружается на серверы Expo
- Сборка выполняется в облаке (10-20 минут)
- Вы получите ссылку для скачивания APK

**После завершения:**
1. В консоли появится ссылка на скачивание APK
2. Или перейдите на: https://expo.dev/accounts/batare96/projects/diet-app/builds
3. Скачайте APK файл

### Способ 2: Через скрипт

Запустите автоматический скрипт:

```powershell
npm run apk
```

Или:

```powershell
powershell -ExecutionPolicy Bypass -File .\build-apk-full.ps1
```

## 📲 Установка APK на Android

1. **Передайте APK на устройство**
   - Через USB кабель
   - Через облако (Google Drive, Dropbox)
   - Через email

2. **Включите установку из неизвестных источников**
   - Настройки → Безопасность → Неизвестные источники (включить)
   - Или при установке Android предложит разрешить

3. **Установите APK**
   - Откройте APK файл на устройстве
   - Нажмите "Установить"
   - Дождитесь завершения

4. **Запустите приложение**
   - Найдите иконку "Диетолог" в меню приложений
   - Запустите приложение

## 🔧 Если сборка не работает

### Проблема: Ошибка установки зависимостей

```powershell
# Очистите и переустановите зависимости
Remove-Item -Recurse -Force node_modules
yarn install

# Попробуйте снова
eas build --platform android --profile preview
```

### Проблема: Долгое ожидание в очереди

Это нормально для бесплатного тарифа. Подождите или:
- Перейдите на платный план Expo
- Используйте локальную сборку (требует Android Studio)

### Проблема: Нужен APK прямо сейчас

Используйте локальную сборку (требует Android Studio):

```powershell
# 1. Установите Android Studio
# 2. Установите Android SDK
# 3. Выполните:

npx expo prebuild --platform android
cd android
.\gradlew.bat assembleRelease
```

APK будет в: `android\app\build\outputs\apk\release\app-release.apk`

## 📋 Проверка готовности

Перед сборкой убедитесь:

- [x] Node.js установлен
- [x] Yarn установлен
- [x] EAS CLI установлен (`npm install -g eas-cli`)
- [x] Вы вошли в Expo (`eas login`)
- [x] Иконки есть в папке `assets`

## 🎯 Быстрая команда

Просто выполните:

```powershell
eas build --platform android --profile preview
```

И дождитесь завершения. APK будет доступен по ссылке в консоли или на сайте Expo.

## 📞 Дополнительная помощь

- Документация Expo: https://docs.expo.dev/build/introduction/
- Форум Expo: https://forums.expo.dev/
- Ваш проект: https://expo.dev/accounts/batare96/projects/diet-app

---

**Текущий статус:** Сборка настроена и готова. Запустите команду выше для создания APK.

