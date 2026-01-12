# Решение проблемы с Gradle и кириллицей в путях

## Проблема

Gradle не может найти файлы из-за кириллицы в пути проекта (`Прочее\Трпо задание`).

Ошибка:
```
Could not read script 'C:\РџСЂРѕС‡РµРµ\РўСЂРїРѕ Р·Р°РґР°РЅРёРµ\node_modules\expo\scripts\autolinking.gradle'
```

## Решение

Исправлен файл `android/settings.gradle` для правильной обработки путей с не-ASCII символами.

## Использование

Запустите автоматический скрипт сборки:

```powershell
npm run apk
```

Или напрямую:

```powershell
powershell -ExecutionPolicy Bypass -File .\build-apk-final.ps1
```

Скрипт автоматически:
1. Проверит наличие Android проекта
2. Исправит settings.gradle для работы с кириллицей
3. Соберет APK через Gradle
4. Скопирует APK в корень проекта

## Результат

После успешной сборки вы получите файл:
- `diet-app-release.apk` (release версия)
- или `diet-app-debug.apk` (debug версия, если release не собрался)

## Установка на Android

1. Скопируйте APK на Android устройство
2. Включите "Установка из неизвестных источников"
3. Откройте APK и установите

