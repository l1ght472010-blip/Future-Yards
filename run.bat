@echo off
REM Future Yards - Windows Quick Start
REM Скрипт для быстрого запуска на Windows

echo.
echo =====================================
echo 🏘️  Future Yards - Умное сообщество
echo =====================================
echo.

REM Check Python installation
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python не найден!
    echo.
    echo Пожалуйста, установите Python 3.8+ с https://www.python.org/downloads/
    echo ВАЖНО: При установке отметьте "Add Python to PATH"
    echo.
    pause
    exit /b 1
)

echo ✅ Python найден
python --version
echo.

REM Check if venv exists
if not exist "venv" (
    echo 📦 Создаю виртуальное окружение...
    python -m venv venv
    echo ✅ Виртуальное окружение создано
    echo.
)

REM Activate venv
echo ⚙️  Активирую виртуальное окружение...
call venv\Scripts\activate.bat
echo ✅ Виртуальное окружение активировано
echo.

REM Install requirements
echo 📚 Устанавливаю зависимости...
pip install -r requirements.txt
echo ✅ Зависимости установлены
echo.

REM Run app
echo 🚀 Запускаю приложение...
echo.
echo =====================================
echo 📍 Откройте браузер: http://localhost:5000
echo 📍 Для остановки нажмите Ctrl+C
echo =====================================
echo.

python app.py

pause
