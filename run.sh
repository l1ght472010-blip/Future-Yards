#!/bin/bash
# Future Yards - Quick Start Script
# Этот скрипт помогает быстро запустить приложение

echo "🏘️  Future Yards - Умное сообщество"
echo "=================================="
echo ""

# Check Python installation
if command -v python3 &> /dev/null; then
    PYTHON_CMD="python3"
elif command -v python &> /dev/null; then
    PYTHON_CMD="python"
else
    echo "❌ Python не найден!"
    echo "Пожалуйста, установите Python 3.8+ с https://www.python.org/downloads/"
    exit 1
fi

echo "✅ Python найден: $PYTHON_CMD"
echo ""

# Check if venv exists
if [ ! -d "venv" ]; then
    echo "📦 Создаю виртуальное окружение..."
    $PYTHON_CMD -m venv venv
fi

# Activate venv
echo "⚙️  Активирую виртуальное окружение..."
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

# Install requirements
echo "📚 Устанавливаю зависимости..."
pip install -r requirements.txt

# Run app
echo ""
echo "🚀 Запускаю приложение..."
echo "📍 Откройте браузер: http://localhost:5000"
echo ""
$PYTHON_CMD app.py
