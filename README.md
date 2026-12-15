# CyberSecure – Digital Safety & Legal Awareness RAG Platform

**CyberSecure** is a local-first Retrieval-Augmented Generation (RAG) legal chatbot and citizen-friendly educational web platform for Indian Cyber Law & Data Protection (DPDP Act, 2023, Information Technology Act, 2000 & Rules, and Cyber Crime reporting).

## Tech Stack
- **Backend & RAG:** Python, FastAPI, Uvicorn, ChromaDB (`./laws_vectordb`), `sentence-transformers/all-MiniLM-L6-v2`, `pypdf`
- **LLM Router:** Local LM Studio (`http://localhost:1234/v1`, Gemma / Qwen) with automatic fallback to Google Gemini (`google-genai`)
- **Frontend (`website/`):** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide Icons

## Setup

1. **Install Python dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and set your `LM_STUDIO_MODEL` and `GEMINI_API_KEY`:
   ```powershell
   Copy-Item .env.example .env
   ```

3. **Ingest legal documents (optional—`laws_vectordb/` is already included):**
   ```powershell
   python ingest.py
   ```

## Running the Platform

### 1. Start the FastAPI Backend
```powershell
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
- Health check: `GET http://localhost:8000/api/health`
- Chat endpoint: `POST http://localhost:8000/api/chat`

### 2. Start the CyberSecure Website (`website/`)
```powershell
cd website
npm install
npm run dev
```
Open `http://localhost:5173/` and click **Legal Q&A Assistant** in the bottom-right corner to chat with the RAG backend.
