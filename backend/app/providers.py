
from typing import List, Dict
from urllib.parse import urlencode

def resource_links(geo: str | None) -> List[Dict[str, str]]:
    q = (geo or "local")
    links = []
    links.append({
        "name": "Find a Therapist (PsychologyToday)",
        "url": f"https://www.psychologytoday.com/us/therapists?{urlencode({'search': q})}",
        "type": "therapy"
    })
    links.append({
        "name": "Locate a Mediator (Mediate.com)",
        "url": f"https://www.mediate.com/mediators/?{urlencode({'zipcode': q})}",
        "type": "mediation"
    })
    links.append({
        "name": "SAMHSA Treatment Locator",
        "url": f"https://findtreatment.gov/locator?{urlencode({'address': q})}",
        "type": "support"
    })
    links.append({
        "name": "988 Suicide & Crisis Lifeline",
        "url": "https://988lifeline.org/",
        "type": "crisis"
    })
    return links
