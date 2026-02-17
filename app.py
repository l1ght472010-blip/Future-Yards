import importlib
import importlib.util
import pkgutil

# Compatibility for Python 3.14+: some libraries still reference ast.Str
import ast
if not hasattr(ast, 'Str'):
    class Str(ast.Constant):
        def __init__(self, s=None, *args, **kwargs):
            super().__init__(value=s)

        @property
        def s(self):
            return self.value

    ast.Str = Str

# Compatibility shim: some newer Python versions may not expose
# pkgutil.get_loader — provide a simple implementation if missing.
if not hasattr(pkgutil, 'get_loader'):
    def _get_loader(name):
        # Avoid asking for a loader for the special "__main__" module —
        # importlib.util.find_spec can raise when __spec__ is None.
        if name == "__main__":
            return None
        try:
            spec = importlib.util.find_spec(name)
            return spec.loader if spec is not None else None
        except Exception:
            return None
    pkgutil.get_loader = _get_loader

from flask import Flask, render_template, request, redirect, url_for, session, jsonify
from datetime import datetime
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = "future_yards_hackathon_secret"

# Points per kilogram for each material
POINTS_MAP = {
    "plastic": 10,
    "glass": 8,
    "paper": 5,
    "metal": 12,
    "cardboard": 6,
    "aluminum": 15
}

MARKETPLACE_ITEMS = [
    {"id": 1, "name": "Эко-сумка", "price": 100, "emoji": "🛍️"},
    {"id": 2, "name": "Доступ в спортзал", "price": 150, "emoji": "💪"},
    {"id": 3, "name": "Экобрики", "price": 200, "emoji": "🧱"},
    {"id": 4, "name": "Завтрак", "price": 80, "emoji": "🥐"},
    {"id": 5, "name": "Бумажный блокнот", "price": 60, "emoji": "📓"},
    {"id": 6, "name": "Растение для дома", "price": 250, "emoji": "🌱"}
]

# -------- DATABASE --------

def get_db():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cur = conn.cursor()

    cur.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE,
        password TEXT,
        points INTEGER DEFAULT 0,
        max_points INTEGER DEFAULT 0,
        avatar TEXT DEFAULT '👤',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    # Add password column to existing table if it doesn't exist
    try:
        cur.execute("ALTER TABLE users ADD COLUMN password TEXT")
    except:
        pass  # Column already exists

    # Add max_points column to existing table if it doesn't exist
    try:
        cur.execute("ALTER TABLE users ADD COLUMN max_points INTEGER DEFAULT 0")
    except:
        pass  # Column already exists

    cur.execute("""
    CREATE TABLE IF NOT EXISTS recycling (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        material TEXT,
        weight REAL,
        points INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(user_id) REFERENCES users(id)
    )
    """)

    cur.execute("""
    CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        field_name TEXT,
        booking_time TEXT,
        status TEXT DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(user_id) REFERENCES users(id)
    )
    """)

    cur.execute("""
    CREATE TABLE IF NOT EXISTS purchases (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        item_id INTEGER,
        item_name TEXT,
        price INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(user_id) REFERENCES users(id)
    )
    """)

    conn.commit()
    conn.close()

init_db()

# -------- HELPER FUNCTIONS --------

def validate_password(password):
    """Validate password meets requirements"""
    if len(password) < 6:
        return False, "Пароль должен быть минимум 6 символов"
    if not any(c.isupper() for c in password):
        return False, "Пароль должен содержать прописные буквы (A-Z)"
    if not any(c.isdigit() for c in password):
        return False, "Пароль должен содержать цифры (0-9)"
    return True, "OK"

def get_current_user():
    if 'user_id' in session:
        conn = get_db()
        user = conn.execute("SELECT * FROM users WHERE id = ?", (session['user_id'],)).fetchone()
        conn.close()
        return user
    return None

def get_all_users_ranking():
    conn = get_db()
    users = conn.execute("SELECT * FROM users ORDER BY max_points DESC LIMIT 10").fetchall()
    conn.close()
    return users

# -------- ROUTES --------

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        mode = request.form.get("mode", "login").strip()
        name = request.form.get("name", "").strip()
        password = request.form.get("password", "")

        # Validation
        if not name or len(name) < 2:
            return render_template("login.html", error="Имя должно содержать минимум 2 символа", mode="login")

        if mode == "register":
            # Registration mode
            password_confirm = request.form.get("password_confirm", "")

            # Validate password
            valid, msg = validate_password(password)
            if not valid:
                return render_template("login.html", error=msg, mode="register", name=name)

            # Check password confirmation
            if password != password_confirm:
                return render_template("login.html", error="Пароли не совпадают", mode="register", name=name)

            try:
                conn = get_db()
                cur = conn.cursor()

                # Check if username already exists
                existing = conn.execute("SELECT id FROM users WHERE name = ?", (name,)).fetchone()
                if existing:
                    conn.close()
                    return render_template("login.html", error="Это имя пользователя уже занято", mode="register", name=name)

                # Hash password and create user
                hashed_password = generate_password_hash(password)
                cur.execute("INSERT INTO users (name, password, avatar) VALUES (?, ?, ?)",
                           (name, hashed_password, "👤"))
                conn.commit()
                user_id = cur.lastrowid
                conn.close()

                # Set session and redirect
                session['user_id'] = user_id
                session['username'] = name
                return redirect("/dashboard")

            except Exception as e:
                conn.close()
                return render_template("login.html", error="Ошибка при регистрации", mode="register", name=name)

        else:
            # Login mode
            if not password:
                return render_template("login.html", error="Введите пароль", mode="login", name=name)

            try:
                conn = get_db()
                user = conn.execute("SELECT * FROM users WHERE name = ?", (name,)).fetchone()
                conn.close()

                if not user:
                    return render_template("login.html", error="Пользователь не найден", mode="login", name=name)

                # Check password
                if not user['password'] or not check_password_hash(user['password'], password):
                    return render_template("login.html", error="Неверный пароль", mode="login", name=name)

                # Set session and redirect
                session['user_id'] = user['id']
                session['username'] = name
                return redirect("/dashboard")

            except Exception as e:
                return render_template("login.html", error="Ошибка при входе", mode="login", name=name)

    return render_template("login.html", mode="login")

@app.route("/logout")
def logout():
    session.clear()
    return redirect("/")

@app.route("/dashboard")
def dashboard():
    user = get_current_user()
    if not user:
        return redirect("/login")
    
    conn = get_db()
    
    # Get user's recycling history
    recycling_history = conn.execute(
        "SELECT * FROM recycling WHERE user_id = ? ORDER BY created_at DESC LIMIT 5",
        (user['id'],)
    ).fetchall()
    
    # Get top 5 users for leaderboard
    top_users = conn.execute(
        "SELECT * FROM users ORDER BY points DESC LIMIT 5"
    ).fetchall()
    
    conn.close()
    
    return render_template("dashboard.html", 
                         user=user, 
                         history=recycling_history,
                         top_users=top_users)

@app.route("/recycle", methods=["POST"])
def recycle():
    user = get_current_user()
    if not user:
        return redirect("/login")
    
    try:
        material = request.form.get("material", "").lower()
        weight = float(request.form.get("weight", 0))
        
        if material not in POINTS_MAP or weight <= 0:
            return redirect("/dashboard")
        
        points = int(weight * POINTS_MAP[material])
        
        conn = get_db()
        conn.execute(
            "INSERT INTO recycling (user_id, material, weight, points) VALUES (?, ?, ?, ?)",
            (user['id'], material, weight, points)
        )
        conn.execute(
            "UPDATE users SET points = points + ? WHERE id = ?",
            (points, user['id'])
        )
        # Update max_points if new total is higher
        user_updated = conn.execute("SELECT points FROM users WHERE id = ?", (user['id'],)).fetchone()
        current_points = user_updated['points']
        conn.execute(
            "UPDATE users SET max_points = ? WHERE id = ? AND max_points < ?",
            (current_points, user['id'], current_points)
        )
        conn.commit()
        conn.close()
        
        return redirect("/dashboard")
    except Exception as e:
        return redirect("/dashboard")

@app.route("/marketplace")
def marketplace():
    user = get_current_user()
    if not user:
        return redirect("/login")
    
    conn = get_db()
    purchases = conn.execute(
        "SELECT * FROM purchases WHERE user_id = ? ORDER BY created_at DESC",
        (user['id'],)
    ).fetchall()
    conn.close()
    
    return render_template("marketplace.html", 
                         user=user,
                         items=MARKETPLACE_ITEMS,
                         purchases=purchases)

@app.route("/buy_item/<int:item_id>", methods=["POST"])
def buy_item(item_id):
    user = get_current_user()
    if not user:
        return redirect("/login")
    
    item = next((i for i in MARKETPLACE_ITEMS if i["id"] == item_id), None)
    if not item:
        return redirect("/marketplace")
    
    if user['points'] < item['price']:
        return redirect("/marketplace")
    
    try:
        conn = get_db()
        conn.execute(
            "INSERT INTO purchases (user_id, item_id, item_name, price) VALUES (?, ?, ?, ?)",
            (user['id'], item_id, item['name'], item['price'])
        )
        conn.execute(
            "UPDATE users SET points = points - ? WHERE id = ?",
            (item['price'], user['id'])
        )
        conn.commit()
        conn.close()
    except:
        pass
    
    return redirect("/marketplace")

@app.route("/yard")
def yard():
    user = get_current_user()
    if not user:
        return redirect("/login")
    
    conn = get_db()
    bookings = conn.execute(
        "SELECT * FROM bookings WHERE user_id = ? AND status = 'active' ORDER BY booking_time",
        (user['id'],)
    ).fetchall()
    conn.close()
    
    return render_template("yard.html", user=user, bookings=bookings)

@app.route("/book_field", methods=["POST"])
def book_field():
    user = get_current_user()
    if not user:
        return redirect("/login")
    
    try:
        field_name = request.form.get("field_name", "Футбольное поле")
        booking_time = request.form.get("booking_time", "")
        
        if not booking_time:
            return redirect("/yard")
        
        conn = get_db()
        conn.execute(
            "INSERT INTO bookings (user_id, field_name, booking_time) VALUES (?, ?, ?)",
            (user['id'], field_name, booking_time)
        )
        conn.commit()
        conn.close()
    except:
        pass
    
    return redirect("/yard")

@app.route("/ranking")
def ranking():
    users = get_all_users_ranking()
    return render_template("ranking.html", users=users)

@app.route("/api/user_stats")
def user_stats():
    user = get_current_user()
    if not user:
        return jsonify({"error": "Not logged in"}), 401
    
    conn = get_db()
    recycling_count = conn.execute(
        "SELECT COUNT(*) as count FROM recycling WHERE user_id = ?",
        (user['id'],)
    ).fetchone()
    
    recycling_weight = conn.execute(
        "SELECT SUM(weight) as total FROM recycling WHERE user_id = ?",
        (user['id'],)
    ).fetchone()
    
    conn.close()
    
    return jsonify({
        "points": user['points'],
        "recycling_count": recycling_count['count'],
        "recycling_weight": recycling_weight['total'] or 0
    })

if __name__ == "__main__":
    app.run(debug=True)

