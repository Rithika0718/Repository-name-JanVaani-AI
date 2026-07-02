import os
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import declarative_base

from app.config import settings

# Load connection strings from config
DATABASE_URL = settings.DATABASE_URL

# If running locally or without postgres, support SQLite async fallback
if DATABASE_URL.startswith("sqlite"):
    # Detect if we are on Render (or if the database URL points to a Windows path but we are on Linux)
    is_render = os.getenv("RENDER") == "true"
    is_linux_with_windows_default = os.name != "nt" and "c:/Users" in DATABASE_URL
    
    if is_render or is_linux_with_windows_default:
        # Override database URL to use /tmp directory on Render/Linux fallback
        DATABASE_URL = "sqlite+aiosqlite:////tmp/janvaani.db"
    
    # Ensure correct format for sqlite async
    if not DATABASE_URL.startswith("sqlite+aiosqlite"):
        DATABASE_URL = DATABASE_URL.replace("sqlite://", "sqlite+aiosqlite://")

    # Extract file path from connection string to create parent directories if needed
    for prefix in ["sqlite+aiosqlite:////", "sqlite+aiosqlite:///"]:
        if DATABASE_URL.startswith(prefix):
            db_path = DATABASE_URL[len(prefix):]
            if prefix == "sqlite+aiosqlite:////":
                db_path = "/" + db_path
            db_dir = os.path.dirname(db_path)
            if db_dir:
                try:
                    os.makedirs(db_dir, exist_ok=True)
                except Exception:
                    if os.name != "nt" and db_dir != "/tmp":
                        DATABASE_URL = "sqlite+aiosqlite:////tmp/janvaani.db"
                        try:
                            os.makedirs("/tmp", exist_ok=True)
                        except Exception:
                            pass
            break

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
