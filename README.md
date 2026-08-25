# HeartSync AI

A browser-based fictional AI dating simulation with a React frontend and FastAPI backend.

## Run locally

### Backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python seed.py
uvicorn main:app --reload
```

The API runs at `http://127.0.0.1:8000`. An OpenAI key is optional during development: without one, the backend uses a small local demo responder. To enable real responses, add `OPENAI_API_KEY` to `backend/.env` and optionally set `OPENAI_MODEL`.

### Frontend

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## Included in Phase 1

- Character discovery for three seeded characters
- Responsive editorial-style interface
- Character profile and persistent conversation history
- FastAPI chat endpoint with SQLite storage
- Server-only OpenAI integration
- Local fallback responses when no API key is configured
