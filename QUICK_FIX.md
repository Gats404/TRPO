# Быстрое решение проблемы с установкой

## Проблема
`npm install` зависает или работает бесконечно.

## Решение 1: Установка по частям (РЕКОМЕНДУЕТСЯ)

Выполните команды по порядку:

```powershell
# 1. Остановите текущий процесс (Ctrl+C)

# 2. Очистите кеш
npm cache clean --force

# 3. Удалите старые файлы
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue

# 4. Установите основные зависимости сначала
npm install expo@~49.0.0 react@18.2.0 react-native@0.72.6

# 5. Затем навигацию
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack

# 6. Затем остальные
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated

# 7. Иконки и дополнительные пакеты
npm install @expo/vector-icons expo-image-picker expo-camera react-native-chart-kit react-native-svg

# 8. Dev зависимости
npm install --save-dev @babel/core @types/react @types/react-native typescript
```

## Решение 2: Использование готового скрипта

```powershell
.\install-step-by-step.ps1
```

## Решение 3: Использование Yarn (самый быстрый способ)

```powershell
# Установите Yarn
npm install -g yarn

# Установите зависимости через Yarn
yarn install
```

## Решение 4: Использование npx expo

```powershell
# Установите только Expo CLI
npm install -g expo-cli

# Затем используйте expo для установки
npx expo install --fix
```

## Решение 5: Минимальная установка (если ничего не помогает)

Создайте упрощенный package.json без проблемных пакетов:

```powershell
# Скопируйте package-simple.json в package.json
Copy-Item package-simple.json package.json -Force

# Установите зависимости
npm install

# Затем добавьте остальные пакеты по одному
npm install expo-image-picker
npm install expo-camera
npm install react-native-chart-kit
npm install react-native-svg
```

## Проверка после установки

После успешной установки проверьте:

```powershell
# Проверьте, что expo установлен
npx expo --version

# Запустите приложение
npm start
```

## Если все еще не работает

1. Проверьте версию Node.js (должна быть 16+):
   ```powershell
   node --version
   ```

2. Обновите npm:
   ```powershell
   npm install -g npm@latest
   ```

3. Проверьте интернет-соединение

4. Попробуйте другой реестр:
   ```powershell
   npm config set registry https://registry.npmjs.org/
   npm install
   ```


