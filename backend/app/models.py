from pydantic import BaseModel
from typing import List, Optional, Literal, Dict, Any

SpeakerId = Literal["A", "B", "C"]

class Turn(BaseModel):
    speaker: SpeakerId
    start: Optional[float] = None
    end: Optional[float] = None
    text: str
    asr_conf: Optional[float] = None

class IssueVerdict(BaseModel):
    issue: str
    winner: Optional[SpeakerId]
    confidence: float
    rationale: List[str]

class ConductScores(BaseModel):
    fallacy_rate: Dict[SpeakerId, float]
    toxicity_rate: Dict[SpeakerId, float]
    interruption_rate: Dict[SpeakerId, float]
    empathy_score: Dict[SpeakerId, float]
    evidence_rate: Dict[SpeakerId, float]
    eq_score: Dict[SpeakerId, float]  # Emotional Intelligence score 0..1

class TraitIndicator(BaseModel):
    trait: str
    level: Literal["low","medium","high"]
    speaker: SpeakerId
    confidence: float
    notes: str

class AnalysisResponse(BaseModel):
    summary: str
    verdict: IssueVerdict
    conduct: ConductScores
    traits: List[TraitIndicator]
    evidence: List[Dict[str, Any]]  # {speaker, turn_index, span, label}
    resources: List[Dict[str, str]]  # {name, url, type}
    disclaimers: List[str]
