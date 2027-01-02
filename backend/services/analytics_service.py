
import sqlite3
from pathlib import Path

DATABASE_DIR = Path(__file__).resolve().parents[1] / "database"
DATABASE_DIR.mkdir(parents=True, exist_ok=True)

DATABASE_PATH = DATABASE_DIR / "analytics.db"


def get_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    with get_connection() as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS request_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                requested_provider TEXT NOT NULL,
                actual_provider TEXT NOT NULL,
                model TEXT,
                total_tokens INTEGER,
                response_time_ms REAL,
                fallback_used BOOLEAN NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        """)


def log_request(
    requested_provider,
    actual_provider,
    model,
    total_tokens,
    response_time_ms,
    fallback_used
):
    with get_connection() as connection:
        connection.execute("""
            INSERT INTO request_logs (
                requested_provider,
                actual_provider,
                model,
                total_tokens,
                response_time_ms,
                fallback_used
            )
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            requested_provider,
            actual_provider,
            model,
            total_tokens,
            response_time_ms,
            fallback_used
        ))
