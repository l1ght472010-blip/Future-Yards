# Future Yards - Руководство разработчика

## 🎯 Цель проекта

"Future Yards" - это платформа умного сообщества, которая объединяет:
- ♻️ **Экологичность** - система стимулирования переработки отходов
- 🪙 **Экономику** - баллы как валюта сообщества
- 🏘️ **Управление** - бронирование общественных объектов
- 🛍️ **Обмен** - маркетплейс для экологичных товаров
- 🏆 **Мотивацию** - рейтинг и достижения

---

## 📋 Требования

### Обязательные
- Python 3.8+
- pip (менеджер пакетов Python)
- Текстовый редактор или IDE (VS Code, PyCharm и т.д.)
- Интернет для установки зависимостей

### Опциональные
- Git для контроля версий
- Postman для тестирования API
- Docker для контейнеризации

---

## 🚀 Быстрый старт

### Windows
```bash
# Открыть командную строку в папке проекта
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### macOS/Linux
```bash
# Открыть терминал в папке проекта
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 app.py
```

### Открыть в браузере
```
http://localhost:5000
```

---

## 📂 Структура проекта

```
future-yards/
├── app.py                      # Основное Flask приложение
├── config.py                   # Конфигурация
├── database.db                 # SQLite БД (создается автоматически)
├── requirements.txt            # Зависимости проекта
├── run.bat                     # Скрипт запуска (Windows)
├── run.sh                      # Скрипт запуска (Unix)
├── README.md                   # Основная документация
├── DEVELOPMENT.md              # Этот файл
├── API_DOCUMENTATION.md        # Документация API
│
├── static/                     # Статические файлы
│   ├── style.css              # Основные стили (500+ строк)
│   └── script.js              # JavaScript функциональность
│
└── templates/                  # HTML шаблоны
    ├── index.html             # Главная страница
    ├── login.html             # Вход
    ├── dashboard.html         # Панель управления
    ├── marketplace.html       # Маркетплейс
    ├── yard.html             # Умный двор
    └── ranking.html          # Рейтинг
```

---

## 🔧 Установка зависимостей

### Способ 1: Использовать requirements.txt
```bash
pip install -r requirements.txt
```

### Способ 2: Установить вручную
```bash
pip install Flask==2.3.0
```

---

## 💻 Запуск приложения

### Способ 1: Прямой запуск Python
```bash
python app.py
```

### Способ 2: Использовать скрипт (рекомендуется)
```bash
# Windows
run.bat

# macOS/Linux
bash run.sh
```

### Способ 3: Использовать Flask CLI
```bash
export FLASK_APP=app.py
export FLASK_ENV=development
flask run
```

---

## 🧪 Тестирование

### Ручное тестирование
1. Откройте http://localhost:5000
2. Нажмите "Войти"
3. Введите любое имя (минимум 2 символа)
4. Проверьте каждый раздел:
   - Dashboard (сдача материалов)
   - Marketplace (покупка товаров)
   - Yard (бронирование)
   - Ranking (рейтинг)

### Автоматизированное тестирование
```bash
# Создайте файл test_app.py
import unittest
import sys
sys.path.insert(0, '.')
from app import app

class AppTestCase(unittest.TestCase):
    def setUp(self):
        self.app = app
        self.app.config['TESTING'] = True
        self.client = self.app.test_client()
    
    def test_index(self):
        response = self.client.get('/')
        assert response.status_code == 200
    
    def test_login(self):
        response = self.client.post('/login', data={'name': 'Test User'})
        assert response.status_code in [200, 302]

if __name__ == '__main__':
    unittest.main()
```

### Использование curl для API
```bash
# Тест GET /api/user_stats
curl -X GET http://localhost:5000/api/user_stats

# Тест POST /recycle
curl -X POST http://localhost:5000/recycle \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "material=plastic&weight=2.5"
```

---

## 🎨 Изменение стилей

### Основной файл стилей
Все стили находятся в `static/style.css` (700+ строк)

### Цветовая палитра (CSS переменные)
```css
:root {
    --primary: #10B981;        /* Зеленый */
    --secondary: #3B82F6;      /* Синий */
    --danger: #EF4444;         /* Красный */
    --text: #1F2937;           /* Основной текст */
    --light: #F3F4F6;          /* Светлый фон */
}
```

### Добавление нового стиля
1. Откройте `static/style.css`
2. Добавьте новый класс в конце файла
3. Используйте в HTML шаблон

Пример:
```css
.my-custom-button {
    background: var(--primary);
    color: white;
    padding: 1rem 2rem;
    border-radius: 8px;
    transition: all 0.3s ease;
}

.my-custom-button:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow);
}
```

---

## 🔨 Изменение функциональности

### Добавление нового маршрута
1. Откройте `app.py`
2. Добавьте новый маршрут:

```python
@app.route("/my_page")
def my_page():
    # Получить текущего пользователя
    user = get_current_user()
    if not user:
        return redirect("/login")
    
    # Ваша логика здесь
    return render_template("my_page.html", user=user)
```

3. Создайте новый шаблон в `templates/my_page.html`

### Добавление нового товара в маркетплейс
1. Откройте `app.py`
2. Найдите `MARKETPLACE_ITEMS`
3. Добавьте новый предмет:

```python
MARKETPLACE_ITEMS = [
    # ... существующие товары ...
    {"id": 7, "name": "Мой товар", "price": 100, "emoji": "🎁"},
]
```

### Добавление нового материала для переработки
1. Откройте `app.py`
2. Найдите `POINTS_MAP`
3. Добавьте новый материал:

```python
POINTS_MAP = {
    # ... существующие материалы ...
    "my_material": 10,  # 10 баллов за кг
}
```

4. Обновите HTML форму в `templates/dashboard.html`:

```html
<option value="my_material">🆕 Мой материал (10 баллов/кг)</option>
```

---

## 🐛 Отладка

### Включить подробные логи
```python
# В app.py установите:
app.config['DEBUG'] = True
```

### Просмотр логов сеанса
```python
# Добавьте в маршрут:
print(session)  # Выведет всю информацию о сеансе
```

### Проверить состояние БД
```bash
# Откройте SQLite консоль
sqlite3 database.db

# Посмотрите таблицы
.tables

# Посмотрите данные
SELECT * FROM users;
```

### Очистить БД (при необходимости)
```bash
# Удалите файл database.db и запустите app.py снова
# Или выполните в Python:
import os
os.remove('database.db')
# Затем перезагрузите app.py
```

---

## 📚 Полезные ресурсы

### Документация
- [Flask Official Docs](https://flask.palletsprojects.com/)
- [Python SQLite3](https://docs.python.org/3/library/sqlite3.html)
- [HTML5 MDN](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [CSS MDN](https://developer.mozilla.org/en-US/docs/Web/CSS)

### Инструменты
- [Visual Studio Code](https://code.visualstudio.com/) - Редактор кода
- [Postman](https://www.postman.com/) - Тестирование API
- [SQLiteStudio](https://sqlitestudio.pl/) - Консоль БД

### Туториалы
- [Flask Mega Tutorial](https://blog.miguelgrinberg.com/post/the-flask-mega-tutorial-part-i-hello-world)
- [Python для начинающих](https://docs.python.org/3/tutorial/)
- [Web Design for Beginners](https://www.freecodecamp.org/learn/responsive-web-design/)

---

## 🔐 Аспекты безопасности при разработке

### Никогда не делайте
```python
# ❌ НЕПРАВИЛЬНО
SECRET_KEY = "12345"  # Используйте переменные окружения
password_hash = password  # Никогда не сохраняйте пароли в открытом виде

# ❌ НЕПРАВИЛЬНО
query = f"SELECT * FROM users WHERE name = '{name}'"  # SQL injection!

# ❌ НЕПРАВИЛЬНО
app.config['DEBUG'] = True  # В продакшене отключите DEBUG
```

### Всегда делайте
```python
# ✅ ПРАВИЛЬНО
import os
SECRET_KEY = os.environ.get('SECRET_KEY', 'fallback-for-dev-only')

# ✅ ПРАВИЛЬНО - используйте параметризованные запросы
conn.execute("SELECT * FROM users WHERE name = ?", (name,))

# ✅ ПРАВИЛЬНО
app.config['DEBUG'] = os.environ.get('DEBUG', False)

# ✅ ПРАВИЛЬНО - валидируйте все входные данные
if len(name) < 2:
    return "Invalid name"
```

---

## 🚀 Развертывание

### На Heroku
1. Установите Heroku CLI
2. `heroku login`
3. `heroku create your-app-name`
4. `git push heroku main`

### На собственном сервере
1. Установите Python 3.8+
2. Скопируйте файлы проекта
3. Установите зависимости: `pip install -r requirements.txt`
4. Используйте Gunicorn: `pip install gunicorn`
5. Запустите: `gunicorn app:app`

### Docker контейнер
```dockerfile
FROM python:3.9
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "app.py"]
```

---

## 📊 Метрики и отслеживание

### Google Analytics
```html
<!-- Добавьте в base.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Логирование
```python
import logging
logging.basicConfig(filename='app.log', level=logging.INFO)
logging.info('User logged in: ' + username)
```

---

## 🤝 Контрибьютинг

### Как внести свой вклад
1. Форкните репозиторий
2. Создайте ветку для своей функции (`git checkout -b feature/AmazingFeature`)
3. Внесите изменения
4. Закоммитьте (`git commit -m 'Add AmazingFeature'`)
5. Запушьте (`git push origin feature/AmazingFeature`)
6. Откройте Pull Request

### Стандарты кода
- Используйте PEP 8 для Python
- Используйте camelCase для JavaScript
- Добавляйте комментарии на русском
- Тестируйте перед отправкой

---

## 📞 Поддержка

Если у вас есть вопросы или проблемы:
1. Проверьте README.md
2. Проверьте API_DOCUMENTATION.md
3. Посмотрите существующие Issues
4. Создайте новый Issue с подробным описанием

---

**Спасибо за внимание к Future Yards! Удачи в разработке! 🚀**
