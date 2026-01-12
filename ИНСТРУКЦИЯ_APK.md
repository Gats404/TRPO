# Инструкция по созданию APK

## Быстрый способ (Автоматический)

Запустите команду:

```powershell
npm run apk
```

Или напрямую:

```powershell
eas build --platform android --profile preview
```

## Что происходит

1. Проект загружается на серверы Expo
2. Сборка выполняется в облаке (10-20 минут)
3. Вы получаете ссылку для скачивания APK

## После сборки

1. Перейдите по ссылке, которая появится в консоли
2. Скачайте APK файл
3. Передайте APK на Android устройство
4. Включите "Установка из неизвестных источников" в настройках
5. Установите APK

## Если сборка падает с ошибкой

Проблема обычно в зависимостях. Выполните:

```powershell
# Очистка и переустановка
Remove-Item -Recurse -Force node_modules
yarn install

# Попробуйте снова
eas build --platform android --profile preview
```

## Альтернативный способ (Локальная сборка)

Если облачная сборка не работает, нужен Android Studio:

1. Установите Android Studio
2. Установите Android SDK
3. Выполните:

```powershell
npx expo prebuild --platform android
cd android
.\gradlew.bat assembleRelease
```

APK будет в: `android\app\build\outputs\apk\release\app-release.apk`

## Текущий статус

Ваш проект настроен для сборки APK. Запустите:

```powershell
eas build --platform android --profile preview
```

И дождитесь завершения (обычно 10-20 минут).

