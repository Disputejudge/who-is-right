
# DisputeJudge MVP (Text-Only)

## Prereqs
- Node 18+
- Python 3.10+

## Run backend
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

## Run frontend (new terminal)
cd frontend
npm i
npm run dev
# open http://localhost:5173

## Notes
- Audio route is stubbed. Upload text for best results.
- Heuristics are simple and explainable; swap in ML models as you iterate.
