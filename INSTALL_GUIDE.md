# Руководство по установке зависимостей

Если `npm install` зависает или работает очень долго, попробуйте следующие решения:

## Решение 1: Очистка кеша и повторная установка

```powershell
# Очистить кеш npm
npm cache clean --force

# Удалить node_modules и package-lock.json (если есть)
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

# Установить зависимости заново
npm install
```

## Решение 2: Использование npx expo install (Рекомендуется)

Expo рекомендует использовать `npx expo install` для установки совместимых версий:

```powershell
# Сначала установите expo-cli глобально (если еще не установлен)
npm install -g expo-cli

# Или используйте npx для установки зависимостей
npx expo install --fix
```

## Решение 3: Установка через yarn (альтернатива)

Yarn часто работает быстрее и стабильнее:

```powershell
# Установите yarn глобально (если еще не установлен)
npm install -g yarn

# Установите зависимости через yarn
yarn install
```

## Решение 4: Установка с таймаутом и реестром

```powershell
# Установить с увеличенным таймаутом
npm install --timeout=60000

# Или использовать другой реестр
npm install --registry https://registry.npmjs.org/
```

## Решение 5: Установка по частям

Если проблема в конкретных пакетах, установите основные зависимости сначала:

```powershell
# Установить только Expo и React
npm install expo@~49.0.0 react@18.2.0 react-native@0.72.6

# Затем остальные зависимости
npm install
```

## Решение 6: Проверка сетевых настроек

Если у вас корпоративный прокси или VPN:

```powershell
# Проверить настройки прокси npm
npm config get proxy
npm config get https-proxy

# Если нужно, отключить прокси
npm config set proxy null
npm config set https-proxy null
```

## После успешной установки

После установки зависимостей запустите приложение:

```powershell
npm start
```

Или если используете yarn:

```powershell
yarn start
```

## Если ничего не помогает

1. Проверьте версию Node.js (должна быть 16.x или выше):
   ```powershell
   node --version
   ```

2. Обновите npm до последней версии:
   ```powershell
   npm install -g npm@latest
   ```

3. Попробуйте создать новый проект Expo и скопировать туда файлы:
   ```powershell
   npx create-expo-app@latest diet-app-new
   ```


