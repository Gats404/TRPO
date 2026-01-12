# Создание APK файла для Android

## Автоматическая сборка (Рекомендуется)

Запустите скрипт, который автоматически выполнит все шаги:

```powershell
.\build-apk-full.ps1
```

Или через npm:

```powershell
npm run apk
```

## Ручная сборка

Если автоматический скрипт не работает, выполните шаги вручную:

### Шаг 1: Установка зависимостей

```powershell
yarn install
```

### Шаг 2: Генерация Android проекта

```powershell
npx expo prebuild --platform android
```

**Примечание:** Если возникнет ошибка о package, убедитесь, что в `app.json` есть:
```json
"android": {
  "package": "com.dietapp.app"
}
```

### Шаг 3: Сборка APK

```powershell
cd android
.\gradlew.bat assembleRelease
```

Для debug версии:
```powershell
.\gradlew.bat assembleDebug
```

### Шаг 4: Найти APK файл

- Release APK: `android\app\build\outputs\apk\release\app-release.apk`
- Debug APK: `android\app\build\outputs\apk\debug\app-debug.apk`

## Требования

1. **Node.js** (версия 16 или выше)
2. **Yarn** или npm
3. **Android Studio** (для Android SDK)
4. **Java JDK** (обычно устанавливается с Android Studio)

## Установка на Android устройство

1. Скопируйте APK файл на Android устройство
2. Включите "Установка из неизвестных источников" в настройках безопасности
3. Откройте APK файл на устройстве и установите

## Решение проблем

### Ошибка: "Android SDK not found"

Установите Android Studio и настройте переменные окружения:
- `ANDROID_HOME` = `C:\Users\ВашеИмя\AppData\Local\Android\Sdk`
- Добавьте в PATH: `%ANDROID_HOME%\platform-tools` и `%ANDROID_HOME%\tools`

### Ошибка: "Gradle build failed"

1. Убедитесь, что Android SDK установлен
2. Проверьте версию Java: `java -version`
3. Попробуйте очистить проект: `cd android && .\gradlew.bat clean`

### Ошибка при prebuild

Убедитесь, что в `app.json` правильно указан `android.package`:
```json
"android": {
  "package": "com.dietapp.app"
}
```

