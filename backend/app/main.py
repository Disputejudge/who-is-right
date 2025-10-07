from fastapi import FastAPI, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

from .analysis import analyze_text
from .providers import resource_links
from .models import AnalysisResponse, IssueVerdict, ConductScores, TraitIndicator

app = FastAPI(title="DisputeJudge MVP", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextBody(BaseModel):
    text: str
    geo: Optional[str] = None

@app.post("/analyze-text", response_model=AnalysisResponse)
async def analyze_text_endpoint(body: TextBody):
    result = analyze_text(body.text)
    disclaimers = [
        "This MVP is a heuristic tool for reflection and is not a substitute for therapy or legal advice.",
        "Trait indicators and EQ scores are non-diagnostic and may be inaccurate without full context.",
    ]
    resources = resource_links(body.geo)
    return AnalysisResponse(
        summary=result["summary"],
        verdict=IssueVerdict(**result["verdict"]),
        conduct=ConductScores(**result["conduct"]),
        traits=[TraitIndicator(**t) for t in result["traits"]],
        evidence=result["evidence"],
        resources=resources,
        disclaimers=disclaimers,
    )

@app.post("/analyze-audio", response_model=AnalysisResponse)
async def analyze_audio(file: UploadFile, geo: Optional[str] = None):
    await file.read()
    transcript = "A: I paid the bill yesterday with the receipt.\\nB: What about last month? You never listen.\\nA: I'm sorry about last month; here's the invoice."
    result = analyze_text(transcript)
    disclaimers = [
        "Audio transcription is stubbed in this text-only MVP. Upload text for best results.",
        "Heuristic tool; not a substitute for therapy or legal advice.",
    ]
    resources = resource_links(geo)
    return AnalysisResponse(
        summary="Audio path used a stub transcript. " + result["summary"],
        verdict=IssueVerdict(**result["verdict"]),
        conduct=ConductScores(**result["conduct"]),
        traits=[TraitIndicator(**t) for t in result["traits"]],
        evidence=result["evidence"],
        resources=resources,
        disclaimers=disclaimers,
    )

@app.get("/health")
async def health():
    return {"ok": True}
