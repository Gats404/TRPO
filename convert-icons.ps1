# Скрипт для конвертации .ico файлов в .png
# Использование: .\convert-icons.ps1

Write-Host "=== Конвертация иконок из .ico в .png ===" -ForegroundColor Green
Write-Host ""

# Проверка наличия папки assets
if (-not (Test-Path ".\assets")) {
    Write-Host "Папка assets не найдена. Создаю..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path ".\assets" | Out-Null
}

# Загрузка .NET библиотеки для работы с изображениями
try {
    Add-Type -AssemblyName System.Drawing
} catch {
    Write-Host "Ошибка: Не удалось загрузить System.Drawing" -ForegroundColor Red
    Write-Host "Убедитесь, что .NET Framework установлен" -ForegroundColor Yellow
    exit 1
}

# Поиск .ico файлов
$icoFiles = Get-ChildItem -Path ".\assets" -Filter "*.ico" -ErrorAction SilentlyContinue

if ($icoFiles.Count -eq 0) {
    Write-Host "Не найдено .ico файлов в папке assets" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Поместите .ico файлы в папку assets и запустите скрипт снова" -ForegroundColor Cyan
    exit 0
}

Write-Host "Найдено .ico файлов: $($icoFiles.Count)" -ForegroundColor Cyan
Write-Host ""

foreach ($ico in $icoFiles) {
    try {
        $pngPath = Join-Path $ico.DirectoryName ($ico.BaseName + ".png")
        
        Write-Host "Конвертация: $($ico.Name) -> $($ico.BaseName).png" -ForegroundColor Yellow
        
        # Загружаем ICO файл
        $icon = [System.Drawing.Icon]::ExtractAssociatedIcon($ico.FullName)
        
        # Создаем Bitmap из иконки
        $bitmap = $icon.ToBitmap()
        
        # Получаем размеры
        $width = $bitmap.Width
        $height = $bitmap.Height
        
        Write-Host "  Размер: ${width}x${height}" -ForegroundColor Gray
        
        # Если размер не 1024x1024, предупреждаем
        if ($width -ne 1024 -or $height -ne 1024) {
            Write-Host "  ⚠ Внимание: Рекомендуемый размер 1024x1024" -ForegroundColor Yellow
        }
        
        # Сохраняем как PNG
        $bitmap.Save($pngPath, [System.Drawing.Imaging.ImageFormat]::Png)
        
        Write-Host "  ✓ Успешно сохранено: $pngPath" -ForegroundColor Green
        
        # Освобождаем ресурсы
        $bitmap.Dispose()
        $icon.Dispose()
        
    } catch {
        Write-Host "  ✗ Ошибка при конвертации $($ico.Name): $_" -ForegroundColor Red
    }
    
    Write-Host ""
}

Write-Host "=== Конвертация завершена ===" -ForegroundColor Green
Write-Host ""
Write-Host "Проверьте файлы в папке assets:" -ForegroundColor Cyan
Write-Host "  - icon.png (1024x1024)" -ForegroundColor White
Write-Host "  - adaptive-icon.png (1024x1024)" -ForegroundColor White
Write-Host "  - splash.png (рекомендуется 1284x2778)" -ForegroundColor White


