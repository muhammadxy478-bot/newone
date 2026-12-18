from __future__ import annotations

import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

DB_PATH = Path(__file__).resolve().parent / "lumixatech.db"


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_connection() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS inquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                service TEXT NOT NULL,
                message TEXT NOT NULL,
                source TEXT NOT NULL DEFAULT 'contact_form',
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def create_inquiry(
    *,
    name: str,
    email: str,
    phone: str,
    service: str,
    message: str,
    source: str = "contact_form",
) -> dict[str, Any]:
    created_at = datetime.now(timezone.utc).isoformat()
    with get_connection() as conn:
        cursor = conn.execute(
            """
            INSERT INTO inquiries (name, email, phone, service, message, source, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (name, email, phone, service, message, source, created_at),
        )
        conn.commit()
        inquiry_id = cursor.lastrowid

    return {
        "id": inquiry_id,
        "name": name,
        "email": email,
        "phone": phone,
        "service": service,
        "message": message,
        "source": source,
        "created_at": created_at,
    }


def list_inquiries(limit: int = 100) -> list[dict[str, Any]]:
    with get_connection() as conn:
        rows = conn.execute(
            """
            SELECT id, name, email, phone, service, message, source, created_at
            FROM inquiries
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()
    return [dict(row) for row in rows]


def check_db_health() -> bool:
    try:
        with get_connection() as conn:
            conn.execute("SELECT 1")
        return True
    except sqlite3.Error:
        return False
