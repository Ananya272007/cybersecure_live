# Project Context

## Project Overview
- **Name:** Cyber Rights RAG Legal Chatbot
- **Description:** A local-first Retrieval-Augmented Generation (RAG) legal chatbot focused on Indian Cyber Law, including the Digital Personal Data Protection (DPDP) Act 2023, Information Technology Act 2000 & Rules, and the Telangana Cyber Crimes Handbook.
- **Target Users:** Citizens, legal researchers, and cybercrime victims seeking grounded legal information with citations.

## Technology Stack
- **Language:** Python
- **Document Parsing:** `pypdf` (`strict=False`) and UTF-8 `.txt` reader
- **Embeddings:** `sentence-transformers/all-MiniLM-L6-v2` (local)
- **Vector Database:** ChromaDB (`./laws_vectordb`, persistent)
- **Primary LLM:** Local LM Studio OpenAI-compatible server (`http://localhost:1234/v1`, `gemma-3n-e4b-it-text`, switchable to `qwen3.5-4b` via `.env`)
- **Fallback LLM:** Google Gemini API via `google-genai` (`gemini-3.5-flash-lite`)
- **Backend API:** FastAPI + Uvicorn (CORS enabled, mounts `frontend/` via `StaticFiles`)
- **Frontend (Simple):** Dependency-free HTML/CSS/JS (`frontend/index.html`, `frontend/style.css`, `frontend/app.js`)
- **Educational Website (`website/`):** React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide Icons (`CyberSecure`)

## Project Structure
- `data/` — Source `.pdf` legal documents
- `frontend/` — Simple citizen-facing chatbot UI mounted at `/` in `main.py`
- `website/` — Multi-page editorial educational site (`src/data/`, `src/components/`, `src/pages/` for all 9 pages)
- `laws_vectordb/` — Persistent ChromaDB vector store (491 chunks)
- `ingest.py` — Document loading, chunking (1000 chars / 200 overlap), embedding, and ChromaDB upsert
- `llm_router.py` — Primary LM Studio + fallback Gemini 2.5 Flash router
- `main.py` — RAG retrieval, strict-grounding prompt, and FastAPI endpoints (`POST /api/chat`, `GET /api/health`)
- `test_chat.py` — Interactive CLI chat test script
- `requirements.txt` — Python dependencies
- `.env.example` — Environment variable template
- `README.md` — Setup and run instructions

## Important Technical Decisions
- **Local-first privacy:** Embeddings and primary LLM inference run locally; Gemini API is only used as an automatic fallback when LM Studio is offline, times out, or errors.
- **Strict grounding:** System prompt enforces answering only from retrieved excerpts with citations, and explicitly stating when information is not in the documents.
- **Phase 1 Scope:** Backend, ingestion, LLM router, and CLI test only (no frontend UI yet).
