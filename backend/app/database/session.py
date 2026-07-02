import os
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import declarative_base

from backend.app.config import settings

# Load connection strings from config
DATABASE_URL = settings.DATABASE_URL

# If running locally or without postgres, support SQLite async fallback
if DATABASE_URL.startswith("sqlite"):
    # Ensure correct format for sqlite async
    if not DATABASE_URL.startswith("sqlite+aiosqlite"):
        DATABASE_URL = DATABASE_URL.replace("sqlite://", "sqlite+aiosqlite://")

# Async Engine configuration
engine = create_async_engine(
    DATABASE_URL,
    echo=False,
    future=True,
    # SQLite doesn't support pool_size or max_overflow
    **({} if "sqlite" in DATABASE_URL else {
        "pool_size": 20,
        "max_overflow": 10,
        "pool_recycle": 3600,
    })
)

# Async session factory
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False
)

Base = declarative_base()

# Dependency to get async DB session
async def get_db():
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()
