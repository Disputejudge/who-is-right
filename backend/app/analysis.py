from typing import List, Dict, Any
from .heuristics import split_conversation, detect_fallacies, toxicity_score, empathy_score, evidence_flag
from .models import Turn, IssueVerdict, ConductScores, TraitIndicator

def analyze_text(raw_text: str) -> Dict[str, Any]:
    pairs = split_conversation(raw_text)
    turns: List[Turn] = [Turn(speaker=s, text=t) for s, t in pairs]

    speakers = sorted({t.speaker for t in turns})
    fall_counts = {s: 0 for s in speakers}
    tox_scores = {s: 0.0 for s in speakers}
    emp_scores = {s: [] for s in speakers}
    evid_counts = {s: 0 for s in speakers}
    turn_counts = {s: 0 for s in speakers}

    evidences: List[Dict[str, Any]] = []

    for idx, t in enumerate(turns):
        turn_counts[t.speaker] += 1
        falls = detect_fallacies(t.text)
        fall_counts[t.speaker] += len(falls)
        tox_scores[t.speaker] += toxicity_score(t.text)
        emp_scores[t.speaker].append(empathy_score(t.text))
        ev = evidence_flag(t.text)
        evid_counts[t.speaker] += ev
        if falls or ev:
            evidences.append({
                "speaker": t.speaker,
                "turn_index": idx,
                "span": t.text[:160],
                "label": ", ".join(falls) if falls else "evidence_ref"
            })

    fall_rate = {s: (fall_counts[s] / max(1, turn_counts[s])) for s in speakers}
    tox_rate  = {s: (tox_scores[s] / max(1, turn_counts[s])) for s in speakers}
    emp_avg   = {s: (sum(emp_scores[s]) / max(1, len(emp_scores[s]))) for s in speakers}
    evid_rate = {s: (evid_counts[s] / max(1, turn_counts[s])) for s in speakers}

    # Emotional Intelligence score (0..1): empathy up, toxicity fallacies down
    eq_score = {}
    for s in speakers:
        eq = 0.5*emp_avg[s] + 0.3*(1 - tox_rate[s]) + 0.2*(1 - fall_rate[s])
        eq_score[s] = max(0.0, min(1.0, eq))

    def speaker_score(s: str) -> float:
        return 0.45*evid_rate[s] + 0.25*emp_avg[s] - 0.2*fall_rate[s] - 0.1*tox_rate[s]

    ranked = sorted(((s, speaker_score(s)) for s in speakers), key=lambda x: x[1], reverse=True)
    winner, win_score = ranked[0]
    second = ranked[1][1] if len(ranked) > 1 else 0.0
    margin = max(0.0, win_score - second)
    confidence = min(0.9, max(0.5, 0.5 + margin))

    verdict = IssueVerdict(
        issue="General fairness of claims/conduct (MVP)",
        winner=winner,
        confidence=confidence,
        rationale=[
            f"Higher evidence references ({evid_rate[winner]:.2f})",
            f"Lower fallacy/toxicity ({fall_rate[winner]:.2f}/{tox_rate[winner]:.2f})",
            f"More empathy/repair language ({emp_avg[winner]:.2f})",
            f"Emotional intelligence advantage ({eq_score[winner]:.2f})"
        ]
    )

    conduct = ConductScores(
        fallacy_rate=fall_rate,
        toxicity_rate=tox_rate,
        interruption_rate={s: 0.0 for s in speakers},
        empathy_score=emp_avg,
        evidence_rate=evid_rate,
        eq_score=eq_score,
    )

    traits: List[TraitIndicator] = []
    for s in speakers:
        traits.append(TraitIndicator(
            trait="concession_rate",
            level="low" if emp_avg[s] < 0.4 else ("medium" if emp_avg[s] < 0.7 else "high"),
            speaker=s,
            confidence=0.6,
            notes="Heuristic from apology/understanding markers"
        ))
        traits.append(TraitIndicator(
            trait="volatility",
            level="high" if tox_rate[s] > 0.4 else ("medium" if tox_rate[s] > 0.15 else "low"),
            speaker=s,
            confidence=0.55,
            notes="Heuristic from insults/profanity occurrences"
        ))

    summary = "Heuristic analysis with evidence, conduct, and EQ scoring."
    return {
        "summary": summary,
        "verdict": verdict.model_dump(),
        "conduct": conduct.model_dump(),
        "traits": [t.model_dump() for t in traits],
        "evidence": evidences,
    }
