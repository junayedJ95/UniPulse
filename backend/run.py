"""Entry point for the UniPulse backend.

Run from the backend folder:
    python run.py
"""
from app import create_app

app = create_app()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)