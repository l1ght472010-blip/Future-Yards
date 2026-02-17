from flask import Flask, render_template, request, redirect, url_for
import sqlite3

app = Flask(__name__)

# ---------------- DATABASE ----------------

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
        name TEXT,
        points INTEGER DEFAULT 0
    )
    """)

    cur.execute("""
    CREATE TABLE IF NOT EXISTS recycling (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        material TEXT,
        weight REAL,
        points INTEGER
    )
    """)

    cur.execute("""
    CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        type TEXT,
        time TEXT
    )
    """)

    conn.commit()
    conn.close()

init_db()

# ---------------- ROUTES ----------------

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/login", methods=["GET","POST"])
def login():
    if request.method == "POST":
        name = request.form["name"]
        conn = get_db()
        cur = conn.cursor()
        cur.execute("INSERT INTO users (name) VALUES (?)", (name,))
        conn.commit()
        return redirect("/dashboard")
    return render_template("login.html")

@app.route("/dashboard")
def dashboard():
    conn = get_db()
    users = conn.execute("SELECT * FROM users").fetchall()
    return render_template("dashboard.html", users=users)

@app.route("/recycle", methods=["POST"])
def recycle():
    material = request.form["material"]
    weight = float(request.form["weight"])

    points_map = {
        "plastic": 10,
        "glass": 8,
        "paper": 5,
        "metal": 12
    }

    points = int(weight * points_map[material])

    conn = get_db()
    conn.execute("INSERT INTO recycling (user_id, material, weight, points) VALUES (1,?,?,?)",
                 (material, weight, points))
    conn.execute("UPDATE users SET points = points + ? WHERE id = 1", (points,))
    conn.commit()

    return redirect("/dashboard")

@app.route("/marketplace")
def marketplace():
    return render_template("marketplace.html")

@app.route("/yard")
def yard():
    return render_template("yard.html")

@app.route("/ranking")
def ranking():
    conn = get_db()
    users = conn.execute("SELECT * FROM users ORDER BY points DESC").fetchall()
    return render_template("ranking.html", users=users)

@app.route("/book_field", methods=["POST"])
def book_field():
    time = request.form["time"]
    conn = get_db()
    conn.execute("INSERT INTO bookings (user_id, type, time) VALUES (1,'field',?)",(time,))
    conn.commit()
    return redirect("/yard")

if __name__ == "__main__":
    app.run(debug=True)
