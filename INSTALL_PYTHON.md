# 🐍 Установка Python 3 на Windows - Пошаговое руководство

## ⚠️ ПРОБЛЕМА
`Python was not found` - это означает, что Python не установлен или не добавлен в PATH.

---

## ✅ РЕШЕНИЕ 1: Быстрая установка из Microsoft Store (легче всего)

### Шаг 1: Откройте Microsoft Store
1. Нажмите `Win + S` (поиск)
2. Введите "Microsoft Store"
3. Откройте приложение

### Шаг 2: Найдите Python
1. В поиске введите "Python 3.11" (или новее)
2. Найдите официальный пакет от Python Software Foundation
3. Нажмите "Get" (Получить)
4. Дождитесь установки (2-3 минуты)

### Шаг 3: Проверьте установку
```powershell
python --version
```

**✅ Готово!** Можете сразу переходить к запуску приложения.

---

## ✅ РЕШЕНИЕ 2: Скачать установщик с python.org (более полный контроль)

### Шаг 1: Скачайте установщик
1. Откройте https://www.python.org/downloads/
2. Нажмите на желтую кнопку "Download Python 3.11.x"
3. Сохраните файл `python-3.11.x-amd64.exe`

### Шаг 2: Запустите установщик
1. Двойной клик по загруженному файлу
2. **⚠️ ВАЖНО**: Отметьте галочку "Add Python 3.11 to PATH"
3. Нажмите "Install Now"
4. Дождитесь завершения

### Шаг 3: Проверьте установку
```powershell
python --version
```

**✅ Готово!**

---

## 🚀 ПОСЛЕ УСТАНОВКИ PYTHON: Запуск Future Yards

### 1️⃣ Откройте PowerShell в папке проекта

```powershell
# Перейдите в папку (если еще не там)
cd "C:\Users\Admin\Desktop\Future-Yards"
```

### 2️⃣ Создайте виртуальное окружение

```powershell
python -m venv venv
```

Это создаст папку `venv` с изолированным окружением Python.

### 3️⃣ ПРАВИЛЬНАЯ АКТИВАЦИЯ для PowerShell

⚠️ **Важно**: В PowerShell синтаксис отличается от CMD/Git Bash!

```powershell
# ДЛЯ POWERSHELL (правильно):
venv\Scripts\Activate.ps1

# ДЛЯ CMD (неправильно для PowerShell):
venv\Scripts\activate
```

### 4️⃣ Установите зависимости

```powershell
pip install flask
```

### 5️⃣ Запустите приложение

```powershell
python app.py
```

**✅ Готово!** Откройте браузер на [http://localhost:5000](http://localhost:5000)

---

## 🆘 ЕСЛИ АКТИВАЦИЯ НЕ РАБОТАЕТ

### Проблема: "Activate.ps1 cannot be loaded"

**Решение**: Включите выполнение скриптов PowerShell

```powershell
# Запустите один раз:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Потом должна сработать активация:
venv\Scripts\Activate.ps1
```

### Проблема: "venv folder not found"

**Решение**: Убедитесь, что вы в правильной папке

```powershell
# Проверьте текущую папку:
pwd

# Должно быть: C:\Users\Admin\Desktop\Future-Yards

# Перейдите туда:
cd "C:\Users\Admin\Desktop\Future-Yards"

# Создайте venv заново:
python -m venv venv
```

---

## 🎯 ПОЛНЫЙ ПРОЦЕСС ШАГ ЗА ШАГОМ

```powershell
# 1. Проверка Python
python --version

# 2. Перейти в папку проекта
cd "C:\Users\Admin\Desktop\Future-Yards"

# 3. Создать виртуальное окружение
python -m venv venv

# 4. Активировать его (PowerShell)
venv\Scripts\Activate.ps1

# 5. Установить Flask
pip install flask

# 6. Запустить приложение
python app.py

# 7. Открыть в браузере
# http://localhost:5000
```

---

## ✨ СОВЕТЫ

### Чтобы выйти из виртуального окружения:
```powershell
deactivate
```

### Если PowerShell ругается на скрипты:
```powershell
# Один раз выполните:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Ответьте "Y" на вопрос
```

### Проверить, активировано ли окружение:
```powershell
# В начале строки будет "(venv)":
# (venv) PS C:\Users\Admin\Desktop\Future-Yards>
```

---

## 📋 КРАТКАЯ ИНСТРУКЦИЯ (Скопировать-вставить)

```powershell
python -m venv venv
venv\Scripts\Activate.ps1
pip install flask
python app.py
```

Затем откройте браузер: **http://localhost:5000** ✅

---

## 🎉 ГОТОВО!

После этого должны увидеть:
```
 * Running on http://127.0.0.1:5000
 * Press CTRL+C to quit
```

Тогда все работает! 🚀
