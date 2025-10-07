import re
from typing import List, Tuple, Dict

AD_HOMINEM = re.compile(r"\b(idiot|stupid|moron|loser|crazy|nuts|psycho|dumb)\b", re.I)
WHATABOUT = re.compile(r"\bwhat about\b", re.I)
SLIPPERY = re.compile(r"\b(if|then).*\b(end|ruin|disaster)\b", re.I)
EVIDENCE_MARKERS = re.compile(r"\b(receipt|screenshot|invoice|bank|timestamp|gps|photo|video|contract|clause|policy)\b", re.I)
EMPATHY_MARKERS = re.compile(r"\b(i (understand|get) you|i hear you|sorry|apologize|let's fix|we can)\b", re.I)
CONCESSION = re.compile(r"\b(you are right|you're right|i was wrong|i admit)\b", re.I)

FALLACIES = [
    ("ad_hominem", AD_HOMINEM),
    ("whataboutism", WHATABOUT),
    ("slippery_slope", SLIPPERY),
]

NAME_PREFIX = re.compile(r"^([^:\-\u2013]{1,32})\s*[:\-–]\s*(.*)$")  # e.g., "Sam: hi" or "Sam - hi"

def detect_fallacies(text: str) -> List[str]:
    return [name for name, rx in FALLACIES if rx.search(text or "")]

def toxicity_score(text: str) -> float:
    baseline = 0.0
    if AD_HOMINEM.search(text or ""):
        baseline += 0.4
    if re.search(r"\b(fuck|shit|bitch|asshole)\b", text or "", re.I):
        baseline += 0.4
    return min(1.0, baseline)

def empathy_score(text: str) -> float:
    return 1.0 if EMPATHY_MARKERS.search(text or "") else (0.6 if CONCESSION.search(text or "") else 0.2)

def evidence_flag(text: str) -> int:
    return 1 if EVIDENCE_MARKERS.search(text or "") else 0

def split_conversation(raw: str) -> List[Tuple[str, str]]:
    """Return list of (speaker, text).
    Supports:
      - 'A: message', 'B: message'
      - 'Name: message' (maps first 3 unique names to A/B/C)
      - Continuation lines belong to the previous speaker.
    """
    lines = [l.strip() for l in (raw or "").splitlines() if l.strip()]
    out: List[Tuple[str, str]] = []
    current_speaker = "A"
    name_map: Dict[str, str] = {}
    labels = ["A", "B", "C"]

    for l in lines:
        m_ab = re.match(r"^(A|B|C|You|Me|Speaker\s*[ABC]):\s*(.*)$", l, re.I)
        if m_ab:
            s = m_ab.group(1).upper()[0]
            t = m_ab.group(2)
            out.append((s, t))
            current_speaker = s
            continue

        m_name = NAME_PREFIX.match(l)
        if m_name:
            name = m_name.group(1).strip()
            t = m_name.group(2)
            if name not in name_map and len(name_map) < 3:
                name_map[name] = labels[len(name_map)]
            s = name_map.get(name, current_speaker)
            out.append((s, t))
            current_speaker = s
        else:
            out.append((current_speaker, l))

    if not out:
        out = [("A", raw or "")]
    return out
