from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
import bcrypt
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from .config import settings
from .database import get_db
from .models import User
from .schemas import TokenResponse, UserPublic, UserLoginRequest, UserRegisterRequest


router = APIRouter(prefix="/auth", tags=["auth"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def _create_access_token(*, user: User) -> str:
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.access_token_expire_minutes)
    to_encode = {
        "sub": str(user.id),
        "email": user.email,
        "exp": expire,
    }
    return jwt.encode(to_encode, settings.jwt_secret, algorithm=settings.jwt_algorithm)


async def _get_user_by_email(db: AsyncSession, *, email: str) -> User | None:
    result = await db.execute(select(User).where(User.email == email))
    return result.scalar_one_or_none()


async def _get_user_by_id(db: AsyncSession, *, user_id: int) -> User | None:
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalar_one_or_none()


async def get_current_user(
    token: Annotated[str, Depends(oauth2_scheme)],
    db: AsyncSession = Depends(get_db),
) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(token, settings.jwt_secret, algorithms=[settings.jwt_algorithm])
        sub = payload.get("sub")
        if sub is None:
            raise credentials_exception
        user = await _get_user_by_id(db, user_id=int(sub))
        if user is None:
            raise credentials_exception
        return user
    except (JWTError, ValueError):
        raise credentials_exception


@router.post("/register", response_model=TokenResponse)
async def register(
    req: UserRegisterRequest,
    db: AsyncSession = Depends(get_db),
) -> TokenResponse:
    email = str(req.email).lower().strip()
    existing = await _get_user_by_email(db, email=email)
    if existing is not None:
        raise HTTPException(status_code=400, detail="Email already registered")

    password_hash_bytes = bcrypt.hashpw(req.password.encode("utf-8"), bcrypt.gensalt())
    password_hash = password_hash_bytes.decode("utf-8")
    user = User(email=email, password_hash=password_hash)
    db.add(user)
    await db.commit()
    await db.refresh(user)

    return TokenResponse(access_token=_create_access_token(user=user))


@router.post("/login", response_model=TokenResponse)
async def login(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    db: AsyncSession = Depends(get_db),
) -> TokenResponse:
    email = str(form_data.username).lower().strip()
    user = await _get_user_by_email(db, email=email)
    if user is None:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    is_valid = bcrypt.checkpw(
        form_data.password.encode("utf-8"),
        user.password_hash.encode("utf-8"),
    )
    if not is_valid:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return TokenResponse(access_token=_create_access_token(user=user))

