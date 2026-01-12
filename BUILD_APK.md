# Инструкция по сборке APK файла

Это руководство поможет вам собрать APK файл из вашего Expo приложения.

## Способ 1: EAS Build (Рекомендуется - облачная сборка)

EAS Build - это облачный сервис от Expo для сборки приложений. Это самый простой способ.

### Шаг 1: Установка EAS CLI

```powershell
npm install -g eas-cli
```

### Шаг 2: Вход в аккаунт Expo

```powershell
eas login
```

Если у вас нет аккаунта, создайте его:
```powershell
eas register
```

### Шаг 3: Настройка проекта

```powershell
eas build:configure
```

Эта команда создаст или обновит файл `eas.json`.

### Шаг 4: Сборка APK

Для тестовой сборки (APK):
```powershell
npm run build:android
```

Или напрямую:
```powershell
eas build --platform android --profile preview
```

Для production сборки:
```powershell
npm run build:android:prod
```

Или:
```powershell
eas build --platform android --profile production
```

### Шаг 5: Скачивание APK

После завершения сборки (обычно 10-20 минут), вы получите ссылку для скачивания APK файла.

---

## Способ 2: Локальная сборка (требует Android Studio)

Если вы хотите собрать APK локально на своем компьютере.

### Требования:

1. **Android Studio** - установите с [официального сайта](https://developer.android.com/studio)
2. **Java JDK** - обычно устанавливается вместе с Android Studio
3. **Android SDK** - установите через Android Studio SDK Manager

### Шаг 1: Установка EAS CLI

```powershell
npm install -g eas-cli
```

### Шаг 2: Вход в аккаунт Expo

```powershell
eas login
```

### Шаг 3: Генерация нативного кода

```powershell
npx expo prebuild --platform android
```

Эта команда создаст папку `android` с нативным Android проектом.

### Шаг 4: Локальная сборка

```powershell
npm run build:android:local
```

Или:
```powershell
eas build --platform android --profile preview --local
```

**Примечание:** Локальная сборка требует много времени и ресурсов. Облачная сборка обычно быстрее.

---

## Способ 3: Прямая сборка через Gradle (для продвинутых)

Если вы хотите собрать APK напрямую через Gradle без EAS.

### Шаг 1: Генерация нативного кода

```powershell
npx expo prebuild --platform android
```

### Шаг 2: Откройте проект в Android Studio

1. Откройте Android Studio
2. Выберите "Open an Existing Project"
3. Выберите папку `android` в корне проекта

### Шаг 3: Сборка APK

1. В Android Studio: **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Или через командную строку:

```powershell
cd android
.\gradlew assembleRelease
```

APK файл будет находиться в: `android/app/build/outputs/apk/release/app-release.apk`

---

## Настройка перед сборкой

### 1. Проверьте иконки

Убедитесь, что у вас есть файлы в папке `assets`:
- `icon.png` (1024x1024)
- `splash.png` (1284x2778)
- `adaptive-icon.png` (1024x1024)

Если их нет, создайте или скачайте подходящие изображения.

### 2. Обновите версию

В файле `app.json` измените:
- `version` - версия для пользователей (например, "1.0.1")
- `android.versionCode` - номер версии для Android (увеличьте на 1 при каждой новой сборке)

### 3. Настройте package name

В файле `app.json` в секции `android.package` укажите уникальный идентификатор:
```json
"package": "com.вашеимя.dietapp"
```

---

## Быстрая сборка (самый простой способ)

1. Установите EAS CLI:
```powershell
npm install -g eas-cli
```

2. Войдите в аккаунт:
```powershell
eas login
```

3. Соберите APK:
```powershell
npm run build:android
```

4. Дождитесь завершения и скачайте APK по ссылке

---

## Устранение проблем

### Ошибка: "No EAS project ID found"

Выполните:
```powershell
eas build:configure
```

### Ошибка: "Missing icon.png"

Создайте иконку 1024x1024 пикселей и поместите в `assets/icon.png`

### Ошибка при локальной сборке

Убедитесь, что:
- Android Studio установлен
- Android SDK настроен
- Переменные окружения ANDROID_HOME и PATH настроены правильно

### APK слишком большой

Используйте production профиль, который включает оптимизацию:
```powershell
npm run build:android:prod
```

---

## Где найти собранный APK

- **EAS Build (облачная сборка):** Ссылка будет предоставлена после завершения сборки
- **Локальная сборка:** `android/app/build/outputs/apk/release/app-release.apk`
- **Gradle сборка:** `android/app/build/outputs/apk/release/app-release.apk`

---

## Установка APK на устройство

1. Включите "Установку из неизвестных источников" в настройках Android
2. Передайте APK файл на устройство (через USB, email, облако)
3. Откройте APK файл на устройстве и установите

---

## Дополнительная информация

- [Документация EAS Build](https://docs.expo.dev/build/introduction/)
- [Настройка Android](https://docs.expo.dev/workflow/android-studio/)
- [Публикация в Google Play](https://docs.expo.dev/submit/android/)


