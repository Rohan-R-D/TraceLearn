from fastapi import APIRouter  # type: ignore
from pydantic import BaseModel  # type: ignore
from .services.ai_service import review_code  # type: ignore

router = APIRouter(prefix="/ai", tags=["ai"])

class AIReviewRequest(BaseModel):
    code: str
    problem: str
    language: str

class AIReviewResponse(BaseModel):
    analysis: str
    reasoning: list[str]

@router.post("/review", response_model=AIReviewResponse)
async def review_code_endpoint(req: AIReviewRequest) -> AIReviewResponse:
    result = await review_code(req.code, req.problem, req.language)
    return AIReviewResponse(
        analysis=result.get("analysis", "AI feedback unavailable"),  # type: ignore
        reasoning=result.get("reasoning", [])  # type: ignore
    )
