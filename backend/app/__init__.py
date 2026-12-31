"""UniPulse Flask application factory."""
import os

from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory

load_dotenv()

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
FRONTEND_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "..", "frontend"))


def create_app():
    """Create and configure the Flask app."""
    app = Flask(__name__, static_folder=FRONTEND_DIR, static_url_path="")

    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-change-me")
    app.config["DATABASE"] = os.getenv(
        "DATABASE_PATH", os.path.join(BASE_DIR, "..", "unipulse.db")
    )

    register_routes(app)
    register_error_handlers(app)
    return app


def register_routes(app):
    """Register basic routes. Feature blueprints will be added later."""

    @app.route("/")
    def index():
        return send_from_directory(FRONTEND_DIR, "index.html")

    @app.route("/api/health")
    def health():
        return jsonify(
            {
                "success": True,
                "data": {"app": "UniPulse", "status": "running", "version": "0.1.0"},
            }
        )


def _error_response(status, code, message):
    """Return JSON for API requests and a simple page for browser requests."""
    if request.path.startswith("/api/"):
        body = {"success": False, "error": {"code": code, "message": message}}
        return jsonify(body), status

    html = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<title>{status} | UniPulse</title>
<style>
  body {{ font-family: Segoe UI, sans-serif; background:#0b1020; color:#e8ecf8;
         display:grid; place-items:center; height:100vh; margin:0; text-align:center; }}
  h1 {{ font-size:4rem; margin:0; color:#6c7bff; }}
  a {{ color:#8b5cf6; }}
</style></head>
<body><div><h1>{status}</h1><p>{message}</p><a href="/">Back to dashboard</a></div></body></html>"""
    return html, status


def register_error_handlers(app):
    """Central error handling for the whole app."""

    @app.errorhandler(404)
    def not_found(_error):
        return _error_response(404, "NOT_FOUND", "The page or resource was not found.")

    @app.errorhandler(405)
    def method_not_allowed(_error):
        return _error_response(405, "METHOD_NOT_ALLOWED", "This method is not allowed here.")

    @app.errorhandler(500)
    def server_error(_error):
        return _error_response(500, "SERVER_ERROR", "Something went wrong on our side.")