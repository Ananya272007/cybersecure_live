# Development Progress

## Completed
- [x] Move existing legal `.pdf` files into `data/`
- [x] Create `requirements.txt` and `.env.example`
- [x] Implement `ingest.py` (PDF/TXT loading, 1000/200 chunking, `all-MiniLM-L6-v2` embeddings, ChromaDB persistence)
- [x] Implement `llm_router.py` (LM Studio primary + Gemini 2.5 Flash fallback)
- [x] Implement `main.py` (FastAPI `/api/chat` and `/api/health` with CORS and strict-grounding prompt)
- [x] Implement `test_chat.py` (interactive CLI test script)
- [x] Create `README.md`
- [x] Initialize `PROJECT_CONTEXT.md`, `PROGRESS.md`, `AI_HANDOVER.md`
- [x] Install Python dependencies (`pip install -r requirements.txt`)
- [x] Run `python ingest.py` to build `./laws_vectordb` (491 authentic chunks indexed after removing synthetic/noisy PDFs)
- [x] Verify RAG pipeline via `test_chat.py` and 5-query evaluation suite (`lm-studio:qwen3.5-4b`)
- [x] Update `GEMINI_MODEL` to `gemini-3.5-flash-lite` in `.env`, `.env.example`, and `llm_router.py`
- [x] Build humanized frontend (`frontend/index.html`, `frontend/style.css`, `frontend/app.js`)
- [x] Mount `frontend/` in `main.py` via FastAPI `StaticFiles`
- [x] Scaffold `website/` (React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide)
- [x] Implement `website/` global Search, Navbar, Footer, `ChatbotSlot.tsx`, and Pages 1–9 (`/`, `/understanding-the-act`, `/your-rights`, `/company-responsibilities`, `/real-world-cases`, `/data-breaches`, `/penalties`, `/take-action`, `/about`)
- [x] Verify `website/` production build (`tsc -b && vite build` passed with 0 errors)
- [x] Connect `website/src/components/ChatbotSlot.tsx` to FastAPI `http://localhost:8000/api/chat` and `/api/health`

## Pending
- [ ] Start FastAPI backend (`uvicorn main:app --reload`) alongside `npm run dev` for end-to-end live testing in browser

## Known Issues / Notes
- `cyber_crime_portal.txt` in root is 0 bytes.
- `cyber_crime_portal.pdf` and `Final_English_Manual_Basic.pdf` had no extractable text (likely scanned PDFs).
