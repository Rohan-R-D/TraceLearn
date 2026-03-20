import json
import os
import google.generativeai as genai  # type: ignore
from dotenv import load_dotenv  # type: ignore

# Support loading from both the backend dir and the root dir
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), ".env"))
load_dotenv()


async def review_code(code: str, problem: str, language: str) -> dict:
    key = os.environ.get("GEMINI_API_KEY", "")
    if not key or key.startswith("AIza-your") or key == "your-gemini-api-key-here":
        return {
            "analysis": "AI feedback unavailable. Please configure your GEMINI_API_KEY in the TraceLearn/.env file.",
            "reasoning": []
        }

    prompt = f"""You are an expert coding mentor.

Analyze the following solution:

Problem:
{problem}

Language:
{language}

Code:
{code}

Return STRICT JSON:
{{
"analysis": "Explain time complexity, correctness, and issues",
"reasoning": [
"Step-by-step reasoning of approach",
"Explain key logic",
"Highlight mistakes if any"
]
}}

Rules:
* No markdown
* No extra text
* Keep reasoning as bullet points
* DO NOT give full solution
"""
    try:
        genai.configure(api_key=key)
        model = genai.GenerativeModel('gemini-1.5-flash')
        response = await model.generate_content_async(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        content = response.text
        if not content:
            raise ValueError("Empty response")
            
        parsed = json.loads(content)
        return {
            "analysis": parsed.get("analysis", "No analysis provided."),
            "reasoning": parsed.get("reasoning", [])
        }
    except Exception as e:
        print(f"AI Service Error: {e}")
        return {
            "analysis": "AI feedback unavailable",
            "reasoning": []
        }
