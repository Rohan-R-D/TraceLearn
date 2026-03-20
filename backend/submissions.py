from __future__ import annotations

from typing import Any
from sqlalchemy import select  # type: ignore

from fastapi import APIRouter, Depends, HTTPException, status  # type: ignore
from sqlalchemy.ext.asyncio import AsyncSession  # type: ignore

from .auth import get_current_user  # type: ignore
from .challenges import get_challenge_by_id  # type: ignore
from .database import get_db  # type: ignore
from .judge0 import run_all, run_single  # type: ignore
from .models import Submission, User  # type: ignore
from .schemas import (  # type: ignore
    SubmissionRunRequest,
    SubmissionRunResponse,
    SubmissionSubmitRequest,
    SubmissionSubmitResponse,
    SubmissionTestResult,
    SubmissionListResponse,
)


router = APIRouter(prefix="/submissions", tags=["submissions"])


@router.get("", response_model=list[SubmissionListResponse])
async def get_user_submissions(
    userId: str,
    db: AsyncSession = Depends(get_db)
) -> list[SubmissionListResponse]:
    uid = int(userId) if userId.isdigit() else None
    if not uid:
        return []

    stmt = select(Submission).where(Submission.user_id == uid).order_by(Submission.created_at.desc())
    result = await db.execute(stmt)
    rows = result.scalars().all()

    return [
        SubmissionListResponse(
            id=r.id,
            challenge_id=r.challenge_id,
            language=r.language,
            language_id=r.language_id,
            is_draft=r.is_draft,
            overall_status=r.overall_status,
            created_at=r.created_at
        )
        for r in rows
    ]


@router.post("/run", response_model=SubmissionRunResponse)
async def run(
    req: SubmissionRunRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> SubmissionRunResponse:
    challenge = get_challenge_by_id(req.challenge_id)
    if challenge is None:
        raise HTTPException(status_code=404, detail="Challenge not found")

    language_id = req.language_id or int(challenge["language_id"])
    tests: list[dict[str, Any]] = challenge["tests"]

    judge0_test_cases: list[dict[str, Any]] = [
        {"input": (tc.get("stdin", "") or ""), "expected_output": (tc.get("expected_output", "") or "")}
        for tc in tests
    ]

    try:
        judge0_result = await run_all(req.source_code, language_id=language_id, test_cases=judge0_test_cases)
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e)) from e

    all_passed = bool(judge0_result.get("all_passed"))
    judge0_results: list[dict[str, Any]] = judge0_result.get("results", [])

    overall_status = "PASSED" if all_passed else "FAILED"
    stdout_last = judge0_results[-1].get("output") if judge0_results else None
    stderr_last = judge0_results[-1].get("stderr") if judge0_results else None
    compile_output_last = judge0_results[-1].get("compile_output") if judge0_results else None

    submission = Submission(
        user_id=current_user.id,
        challenge_id=req.challenge_id,
        language_id=language_id,
        language=challenge.get("language_label", "Python 3"),
        source_code=req.source_code,
        is_draft=True,
        overall_status=overall_status,
        judge0_status_id=None,
        stdout=stdout_last,
        stderr=stderr_last,
        compile_output=compile_output_last,
        test_results=[
            {
                "test_index": idx,
                "stdin": tr.get("input"),
                "expected_output": tr.get("expected"),
                "actual_output": tr.get("output"),
                "passed": tr.get("passed"),
            }
            for idx, tr in enumerate(judge0_results)
        ]
    )

    db.add(submission)
    await db.commit()
    await db.refresh(submission)

    return SubmissionRunResponse(
        submission_id=submission.id,
        judge0_status_id=None,
        status=overall_status,
        stdout=stdout_last,
        stderr=stderr_last,
        compile_output=compile_output_last,
        test_results=[
            SubmissionTestResult(
                test_index=idx,
                stdin=tr.get("input") or "",
                expected_output=tr.get("expected") or "",
                actual_output=tr.get("output") or "",
                passed=bool(tr.get("passed")),
            )
            for idx, tr in enumerate(judge0_results)
        ]
    )


@router.post("/submit", response_model=SubmissionSubmitResponse)
async def submit(
    req: SubmissionSubmitRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> SubmissionSubmitResponse:
    challenge = get_challenge_by_id(req.challenge_id)
    if challenge is None:
        raise HTTPException(status_code=404, detail="Challenge not found")

    language_id = req.language_id or int(challenge["language_id"])
    language_label = challenge.get("language_label", "Python 3")
    tests: list[dict[str, Any]] = challenge["tests"]

    # Build Judge0 "run_all" inputs.
    judge0_test_cases: list[dict[str, Any]] = [
        {"input": (tc.get("stdin", "") or ""), "expected_output": (tc.get("expected_output", "") or "")}
        for tc in tests
    ]

    try:
        judge0_result = await run_all(req.source_code, language_id=language_id, test_cases=judge0_test_cases)
    except Exception as e:  # noqa: BLE001
        raise HTTPException(status_code=502, detail=str(e)) from e

    all_passed = bool(judge0_result.get("all_passed"))
    judge0_results: list[dict[str, Any]] = judge0_result.get("results", [])

    overall_status = "PASSED" if all_passed else "FAILED"
    stdout_last = judge0_results[-1].get("output") if judge0_results else None

    submission = Submission(
        user_id=current_user.id,
        challenge_id=req.challenge_id,
        language_id=language_id,
        language=language_label,
        source_code=req.source_code,
        is_draft=False,
        overall_status=overall_status,
        judge0_token=None,
        judge0_status_id=None,
        stdout=stdout_last,
        stderr=None,
        compile_output=None,
        test_results=[
            {
                "test_index": idx,
                "stdin": tr.get("input"),
                "expected_output": tr.get("expected"),
                "actual_output": tr.get("output"),
                "passed": tr.get("passed"),
            }
            for idx, tr in enumerate(judge0_results)
        ],
    )

    db.add(submission)
    await db.commit()
    await db.refresh(submission)

    return SubmissionSubmitResponse(
        submission_id=submission.id,
        overall_status=submission.overall_status or overall_status,
        test_results=[
            SubmissionTestResult(
                test_index=idx,
                stdin=tr.get("input") or "",
                expected_output=tr.get("expected") or "",
                actual_output=tr.get("output") or "",
                passed=bool(tr.get("passed")),
            )
            for idx, tr in enumerate(judge0_results)
        ],
    )

