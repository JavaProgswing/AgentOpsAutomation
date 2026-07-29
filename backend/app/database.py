import sqlite3
from datetime import datetime, timezone

from . import config


def connect():
    conn = sqlite3.connect(config.DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = connect()
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS runs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            command TEXT NOT NULL,
            workflow TEXT,
            status TEXT NOT NULL,
            output TEXT,
            error TEXT,
            started_at TEXT NOT NULL,
            finished_at TEXT
        )
        """
    )
    conn.commit()
    conn.close()


def now():
    return datetime.now(timezone.utc).isoformat()


def create_run(command, workflow):
    conn = connect()
    cur = conn.execute(
        "INSERT INTO runs (command, workflow, status, started_at) VALUES (?, ?, 'Running', ?)",
        (command, workflow, now()),
    )
    conn.commit()
    run_id = cur.lastrowid
    conn.close()
    return run_id


def finish_run(run_id, status, output=None, error=None):
    conn = connect()
    conn.execute(
        "UPDATE runs SET status = ?, output = ?, error = ?, finished_at = ? WHERE id = ?",
        (status, output, error, now(), run_id),
    )
    conn.commit()
    conn.close()


def get_run(run_id):
    conn = connect()
    row = conn.execute("SELECT * FROM runs WHERE id = ?", (run_id,)).fetchone()
    conn.close()
    return dict(row) if row else None


def list_runs(limit=50):
    conn = connect()
    rows = conn.execute(
        "SELECT * FROM runs ORDER BY id DESC LIMIT ?", (limit,)
    ).fetchall()
    conn.close()
    return [dict(row) for row in rows]


def stats():
    conn = connect()
    rows = conn.execute(
        "SELECT status, COUNT(*) AS count FROM runs GROUP BY status"
    ).fetchall()
    conn.close()
    counts = {row["status"]: row["count"] for row in rows}
    return {
        "total": sum(counts.values()),
        "success": counts.get("Success", 0),
        "running": counts.get("Running", 0),
        "failed": counts.get("Failed", 0),
    }
