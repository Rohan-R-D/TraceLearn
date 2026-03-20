from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, EmailStr, Field  # type: ignore


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserRegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class UserLoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class UserPublic(BaseModel):
    id: int
    email: EmailStr
    created_at: datetime

    model_config = {"from_attributes": True}


class ChallengeTestcase(BaseModel):
    stdin: str
    expected_output: str


class ChallengeOut(BaseModel):
    id: int
    title: str
    description: str
    language_id: int
    language_label: str
    starter_code: str
    tests: list[ChallengeTestcase]


class SubmissionRunRequest(BaseModel):
    challenge_id: int
    language_id: int | None = None
    source_code: str = Field(min_length=1)
    stdin: str | None = None


class SubmissionTestResult(BaseModel):
    test_index: int
    stdin: str
    expected_output: str
    actual_output: str
    passed: bool


class SubmissionRunResponse(BaseModel):
    submission_id: int
    judge0_status_id: int | None
    status: str | None
    stdout: str | None
    stderr: str | None
    compile_output: str | None
    test_results: list[SubmissionTestResult]


class SubmissionListResponse(BaseModel):
    id: int
    challenge_id: int
    language: str | None
    language_id: int | None
    is_draft: bool
    overall_status: str | None
    created_at: datetime


class SubmissionSubmitRequest(BaseModel):
    challenge_id: int
    language_id: int | None = None
    source_code: str = Field(min_length=1)


class SubmissionSubmitResponse(BaseModel):
    submission_id: int
    overall_status: str
    test_results: list[SubmissionTestResult]


class HealthResponse(BaseModel):
    status: str = "ok"

