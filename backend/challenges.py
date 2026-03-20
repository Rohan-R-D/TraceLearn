from __future__ import annotations

from typing import Any

from fastapi import APIRouter, HTTPException

from .schemas import ChallengeOut


router = APIRouter(prefix="/challenges", tags=["challenges"])


CHALLENGES: list[dict[str, Any]] = [
    {
        "id": 1,
        "title": "Hello, TraceLearn",
        "description": "Read input and print a greeting.",
        "language_id": 71,  # Judge0: Python 3
        "language_label": "Python 3",
        "starter_code": "def main():\n    # Your code here\n    pass\n\n\nif __name__ == '__main__':\n    main()\n",
        "tests": [
            {"stdin": "", "expected_output": "Hello, TraceLearn!\n"},
        ],
    },
    {
        "id": 2,
        "title": "Sum Two Numbers",
        "description": "Read two integers and print their sum.",
        "language_id": 71,  # Judge0: Python 3
        "language_label": "Python 3",
        "starter_code": "def main():\n    # Read two integers from stdin\n    a, b = map(int, input().split())\n    print(a + b)\n\n\nif __name__ == '__main__':\n    main()\n",
        "tests": [
            {"stdin": "2 3\n", "expected_output": "5\n"},
            {"stdin": "-1 10\n", "expected_output": "9\n"},
        ],
    },
]


def get_challenge_by_id(challenge_id: int) -> dict[str, Any] | None:
    for ch in CHALLENGES:
        if ch["id"] == challenge_id:
            return ch
    return None


@router.get("/next", response_model=ChallengeOut)
def get_next_challenge() -> ChallengeOut:
    # Phase 1: deterministic ordering (no user progress tracking yet).
    return CHALLENGES[0]  # type: ignore[return-value]


@router.get("/{challenge_id}", response_model=ChallengeOut)
def get_challenge(challenge_id: int) -> ChallengeOut:
    ch = get_challenge_by_id(challenge_id)
    if ch is None:
        raise HTTPException(status_code=404, detail="Challenge not found")
    return ch  # type: ignore[return-value]

