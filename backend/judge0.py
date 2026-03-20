from __future__ import annotations

import asyncio
import os
from typing import Any

import httpx

from .config import settings

# Environment variables (required by spec)
JUDGE0_API_URL = os.getenv("JUDGE0_API_URL", settings.judge0_base_url).rstrip("/")
JUDGE0_API_KEY = os.getenv("JUDGE0_API_KEY")
JUDGE0_API_KEY_HEADER = os.getenv("JUDGE0_API_KEY_HEADER", "X-RapidAPI-Key")


class Judge0TimeoutError(TimeoutError):
    pass


def _judge0_headers() -> dict[str, str]:
    headers: dict[str, str] = {}
    if JUDGE0_API_KEY:
        headers[JUDGE0_API_KEY_HEADER] = JUDGE0_API_KEY
    return headers


async def _create_judge0_submission(
    *,
    client: httpx.AsyncClient,
    source_code: str,
    language_id: int,
    stdin: str,
) -> str:
    url = f"{JUDGE0_API_URL}/submissions"
    params = {
        # Use plain text. Judge0 may still return stdout/stderr/compile_output as strings.
        "base64_encoded": "false",
        "wait": "false",
        "fields": "token",
    }
    payload = {
        "language_id": language_id,
        "source_code": source_code,
        "stdin": stdin,
    }

    resp = await client.post(url, params=params, json=payload, headers=_judge0_headers())
    resp.raise_for_status()
    data = resp.json()

    token = data.get("token")
    if not token:
        raise RuntimeError("Judge0 did not return a submission token")
    return str(token)


async def _poll_submission_until_done(
    *,
    client: httpx.AsyncClient,
    token: str,
    poll_interval_seconds: float,
    poll_max_attempts: int,
) -> dict[str, Any]:
    url = f"{JUDGE0_API_URL}/submissions/{token}"

    # 1 = In Queue, 2 = In Progress. Any other status_id is "final".
    terminal_fields = "status_id,stdout,stderr,compile_output,message"

    for _ in range(poll_max_attempts):
        params = {"base64_encoded": "false", "fields": terminal_fields}
        resp = await client.get(url, params=params, headers=_judge0_headers())
        resp.raise_for_status()
        data = resp.json()

        status_id = data.get("status_id")
        if status_id not in (1, 2):
            return data
        await asyncio.sleep(poll_interval_seconds)

    raise Judge0TimeoutError("Judge0 polling timed out")


async def run_single(
    *,
    source_code: str,
    language_id: int,
    stdin: str,
) -> dict[str, Any]:
    """
    Internal helper for /submissions/run and for building run_all.
    """
    async with httpx.AsyncClient(timeout=settings.judge0_timeout_seconds) as client:
        token = await _create_judge0_submission(
            client=client,
            source_code=source_code,
            language_id=language_id,
            stdin=stdin,
        )
        result = await _poll_submission_until_done(
            client=client,
            token=token,
            poll_interval_seconds=settings.judge0_poll_interval_seconds,
            poll_max_attempts=settings.judge0_poll_max_attempts,
        )
    return result


async def run_all(source_code: str, language_id: int, test_cases: list) -> dict[str, Any]:
    """
    Run Judge0 for each test case, compare stdout vs expected_output (trim whitespace),
    and return structured results.
    """

    results: list[dict[str, Any]] = []
    all_passed = True

    for tc in test_cases:
        test_input = (tc.get("input") or "")
        expected_output = (tc.get("expected_output") or "")

        try:
            result = await run_single(
                source_code=source_code,
                language_id=language_id,
                stdin=test_input,
            )

            stdout = result.get("stdout") or ""
            stderr = result.get("stderr") or ""
            compile_output = result.get("compile_output") or ""
            status_id = result.get("status_id")
            message = result.get("message")

            expected_trimmed = str(expected_output).strip()
            actual_trimmed = str(stdout).strip()

            passed = actual_trimmed == expected_trimmed

            # If Judge0 reports compilation/runtime errors, surface them in `error`.
            error: str | None = None
            if str(status_id) not in ("3", "4") or compile_output or stderr:
                # We still set error if status indicates non-success.
                # `message` is usually more concise than stdout/stderr.
                if compile_output:
                    error = str(compile_output).strip()
                elif stderr:
                    error = str(stderr).strip()
                elif message:
                    error = str(message).strip()
                else:
                    error = f"Judge0 status_id={status_id}"

            # If Judge0 indicates an execution/compile failure, do not mark as passed.
            if error is not None:
                passed = False

            results.append(
                {
                    "input": test_input,
                    "expected": expected_output,
                    "output": stdout,
                    "passed": passed,
                    "error": error,
                }
            )
            all_passed = all_passed and passed and error is None
        except asyncio.TimeoutError as e:
            results.append(
                {
                    "input": test_input,
                    "expected": expected_output,
                    "output": "",
                    "passed": False,
                    "error": "Execution timed out",
                }
            )
            all_passed = False
        except TimeoutError:
            results.append(
                {
                    "input": test_input,
                    "expected": expected_output,
                    "output": "",
                    "passed": False,
                    "error": "Execution timed out",
                }
            )
            all_passed = False
        except Exception as e:  # noqa: BLE001
            results.append(
                {
                    "input": test_input,
                    "expected": expected_output,
                    "output": "",
                    "passed": False,
                    "error": str(e)[:1000],
                }
            )
            all_passed = False

    return {"results": results, "all_passed": all_passed}

