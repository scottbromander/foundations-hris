from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user import User
from app.models.item import Item
from app.schemas.user import UserCreate
from app.schemas.item import ItemCreate, ItemUpdate
from app.services.password import hash_password


# ── Users ──────────────────────────────────────────────

async def get_user_by_email(db: AsyncSession, email: str) -> User | None:
    result = await db.execute(select(User).where(User.email == email))
    return result.scalar_one_or_none()


async def get_user_by_id(db: AsyncSession, user_id: int) -> User | None:
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalar_one_or_none()


async def create_user(db: AsyncSession, data: UserCreate) -> User:
    user = User(
        email=data.email,
        hashed_password=hash_password(data.password),
        full_name=data.full_name,
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user


# ── Items ──────────────────────────────────────────────

async def list_items(db: AsyncSession, owner_id: int) -> list[Item]:
    result = await db.execute(select(Item).where(Item.owner_id == owner_id))
    return list(result.scalars().all())


async def get_item(db: AsyncSession, item_id: int, owner_id: int) -> Item | None:
    result = await db.execute(
        select(Item).where(Item.id == item_id, Item.owner_id == owner_id)
    )
    return result.scalar_one_or_none()


async def create_item(db: AsyncSession, data: ItemCreate, owner_id: int) -> Item:
    item = Item(title=data.title, description=data.description, owner_id=owner_id)
    db.add(item)
    await db.commit()
    await db.refresh(item)
    return item


async def update_item(
    db: AsyncSession, item: Item, data: ItemUpdate
) -> Item:
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(item, key, value)
    await db.commit()
    await db.refresh(item)
    return item


async def delete_item(db: AsyncSession, item: Item) -> None:
    await db.delete(item)
    await db.commit()
