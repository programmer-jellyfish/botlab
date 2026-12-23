from pathlib import Path
from flask import Flask, abort, send_from_directory

ROOT = Path(__file__).parent
FILES = {"ml.js", "ui.jsx", "worlds.jsx", "lab.jsx", "main.jsx", "style.css"}
app = Flask(__name__, static_folder=None)


@app.get("/")
def home():
    return send_from_directory(ROOT, "index.html")


@app.get("/<name>")
def asset(name):
    if name not in FILES:  # keeps app.py and other files private
        abort(404)
    return send_from_directory(ROOT, name)


if __name__ == "__main__":
    app.run(debug=True)
