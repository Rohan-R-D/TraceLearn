from __future__ import annotations

import asyncio
from typing import Any

import httpx

from .config import settings


RESULT_FIELDS = "status_id,stdout,stderr,compile_output,message"


class Judge0TimeoutError(RuntimeError):
    pass


async def run_submission_code(
    *,
    source_code: str,
    language_id: int,
    stdin: str,
) -> dict[str, Any]:
    """
    Creates a Judge0 submission and waits for completion.
    Returns the final submission payload (including status_id and stdout/stderr).
    """

    try:
        async with httpx.AsyncClient(timeout=settings.judge0_timeout_seconds) as client:
            create_url = f"{settings.judge0_base_url}/submissions"
            create_params = {
                "base64_encoded": "false",
                "wait": "false",
                "fields": "token",
            }
            create_payload = {
                "language_id": language_id,
                "source_code": source_code,
                "stdin": stdin or "",
            }

            create_resp = await client.post(create_url, params=create_params, json=create_payload)
            create_resp.raise_for_status()
            create_data = create_resp.json()

            token = create_data.get("token")
            if not token:
                raise RuntimeError("Judge0 did not return a submission token")

            get_url = f"{settings.judge0_base_url}/submissions/{token}"

            for _ in range(settings.judge0_poll_max_attempts):
                get_params = {
                    "base64_encoded": "false",
                    "fields": RESULT_FIELDS,
                }
                result_resp = await client.get(get_url, params=get_params)
                result_resp.raise_for_status()
                result_data = result_resp.json()

                status_id = result_data.get("status_id")
                # 1 = In Queue, 2 = In Progress (Judge0 status ids)
                if status_id not in (1, 2):
                    # Include token for DB traceability.
                    result_data["token"] = token
                    return result_data

                await asyncio.sleep(settings.judge0_poll_interval_seconds)

    except httpx.HTTPError as e:
        raise RuntimeError("Judge0 is not reachable right now") from e

    raise Judge0TimeoutError("Judge0 polling timed out")

