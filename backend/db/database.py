import logging
import os
from typing import Any

from psycopg.rows import dict_row
from psycopg_pool import AsyncConnectionPool

logger = logging.getLogger(__name__)

_pool: AsyncConnectionPool | None = None


async def open_database() -> None:
    """Try to open the optional database pool; keep the app usable without it."""
    global _pool

    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        logger.info("DATABASE_URL not set; cloud persistence is disabled.")
        return

    try:
        pool = AsyncConnectionPool(
            conninfo=database_url,
            min_size=1,
            max_size=3,
            open=False,
            kwargs={"row_factory": dict_row, "connect_timeout": 5},
            timeout=5,
        )
        await pool.open()
        await pool.wait(timeout=5)
        _pool = pool
        logger.info("Database connection pool opened.")
    except Exception:
        logger.exception("Database unavailable; using local-storage fallback.")
        if _pool is not None:
            try:
                await _pool.close()
            except Exception:
                logger.exception("Failed to close unavailable database pool.")
        _pool = None


async def close_database() -> None:
    global _pool
    if _pool is not None:
        await _pool.close()
        _pool = None


def database_available() -> bool:
    return _pool is not None


async def fetch_one(query: str, params: tuple[Any, ...] = ()) -> dict | None:
    if _pool is None:
        raise RuntimeError("Database is not available")
    async with _pool.connection() as conn:
        async with conn.cursor() as cur:
            await cur.execute(query, params)
            return await cur.fetchone()


async def fetch_all(query: str, params: tuple[Any, ...] = ()) -> list[dict]:
    if _pool is None:
        raise RuntimeError("Database is not available")
    async with _pool.connection() as conn:
        async with conn.cursor() as cur:
            await cur.execute(query, params)
            return await cur.fetchall()


async def execute(query: str, params: tuple[Any, ...] = ()) -> None:
    if _pool is None:
        raise RuntimeError("Database is not available")
    async with _pool.connection() as conn:
        async with conn.cursor() as cur:
            await cur.execute(query, params)