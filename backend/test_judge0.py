import asyncio
import unittest
from unittest.mock import patch

from backend.judge0 import run_all


class Judge0RunAllTests(unittest.IsolatedAsyncioTestCase):
    async def test_multiple_cases_trim_compare(self):
        side_effect = [
            {
                "status_id": 3,
                "stdout": "  Hello! \n",
                "stderr": "",
                "compile_output": "",
                "message": "Accepted",
            },
            {
                "status_id": 3,
                "stdout": "5",
                "stderr": "",
                "compile_output": "",
                "message": "Accepted",
            },
        ]

        async def _mock_run_single(*args, **kwargs):
            return side_effect.pop(0)

        with patch("backend.judge0.run_single", side_effect=_mock_run_single):
            res = await run_all(
                source_code='print(input())',
                language_id=71,
                test_cases=[
                    {"input": "x", "expected_output": "Hello!"},
                    {"input": "y", "expected_output": "5"},
                ],
            )

        self.assertTrue(res["all_passed"])
        self.assertEqual(len(res["results"]), 2)
        self.assertTrue(res["results"][0]["passed"])
        self.assertTrue(res["results"][1]["passed"])

    async def test_wrong_output_sets_passed_false(self):
        async def _mock_run_single(*args, **kwargs):
            return {
                "status_id": 4,
                "stdout": "wrong",
                "stderr": "",
                "compile_output": "",
                "message": "Wrong Answer",
            }

        with patch("backend.judge0.run_single", side_effect=_mock_run_single):
            res = await run_all(
                source_code="print('ignored')",
                language_id=71,
                test_cases=[{"input": "1", "expected_output": "right"}],
            )

        self.assertFalse(res["all_passed"])
        self.assertFalse(res["results"][0]["passed"])
        self.assertIsNone(res["results"][0]["error"])

    async def test_runtime_error_sets_error_and_passed_false(self):
        async def _mock_run_single(*args, **kwargs):
            return {
                "status_id": 6,
                "stdout": "",
                "stderr": "Traceback (most recent call last)",
                "compile_output": "",
                "message": "Runtime Error",
            }

        with patch("backend.judge0.run_single", side_effect=_mock_run_single):
            res = await run_all(
                source_code="raise Exception('boom')",
                language_id=71,
                test_cases=[{"input": "", "expected_output": ""}],
            )

        self.assertFalse(res["all_passed"])
        self.assertFalse(res["results"][0]["passed"])
        self.assertIn("Traceback", res["results"][0]["error"])

    async def test_timeout_sets_execution_timed_out(self):
        async def _mock_run_single(*args, **kwargs):
            raise asyncio.TimeoutError("boom")

        with patch("backend.judge0.run_single", side_effect=_mock_run_single):
            res = await run_all(
                source_code="print(input())",
                language_id=71,
                test_cases=[{"input": "x", "expected_output": "x"}],
            )

        self.assertFalse(res["all_passed"])
        self.assertFalse(res["results"][0]["passed"])
        self.assertEqual(res["results"][0]["error"], "Execution timed out")


if __name__ == "__main__":
    unittest.main()

