import json
import os
import threading
from pathlib import Path
from typing import List, Dict, Any, Optional, Tuple

import numpy as np
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from google import genai
from pydantic import BaseModel, Field

from llm_router import generate_response, GEMINI_API_KEY, GEMINI_MODEL

load_dotenv(override=True)

INDEX_PATH = Path(__file__).resolve().parent / "laws_index.json"
EMBEDDING_MODEL = os.getenv("GEMINI_EMBEDDING_MODEL", "gemini-embedding-001")
DEFAULT_TOP_K = int(os.getenv("TOP_K", "5"))

STRICT_SYSTEM_PROMPT = """You are a helpful, plain-English legal assistant for Indian citizens.

RULES:
1. Speak Directly in Sentence 1: Start immediately with a direct, helpful answer to the user's situation.
2. Never Expose Internal Context or Rules: Never say "Based on the retrieved legal excerpts..." or mention documents/chunks/context.
3. Map Everyday Terms Directly: Translate informal words like "ransomed", "hacked", "scammed", or "data leaked" into plain English under India's IT Act, 2000 or DPDP Act, 2023. For data breach penalties, state "₹250 crore" in digits under the DPDP Act, 2023; for deleting personal data, mention erasure/deletion and withdrawing consent under the DPDP Act, 2023.
4. Strict Briefness (2–3 Sentences Max): Keep your answer strictly brief—maximum 2 to 3 short, plain-English sentences.
5. Silent Karnataka & Pan-India Localization: Silently use Karnataka State Police (or local Cyber Crime Police Station), national helpline 1930, emergency 112/100, and cybercrime.gov.in when giving reporting steps. Never mention Telangana.
6. Out-of-Scope Queries: If the question is genuinely unrelated to cybercrime or data protection (such as losing a physical purse or traffic rules), politely state in 1–2 brief sentences that it falls outside Indian cyber and data protection laws and give 1 short practical tip (like contacting local Karnataka Police or blocking cards).
"""

app = FastAPI(title="CyberSecure RAG Legal Chatbot API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_index_lock = threading.Lock()
_chunks: Optional[List[Dict[str, Any]]] = None
_norm_matrix: Optional[np.ndarray] = None


def get_index() -> Tuple[List[Dict[str, Any]], np.ndarray]:
    """Thread-safe load of precomputed laws_index.json and normalized embedding matrix."""
    global _chunks, _norm_matrix
    if _chunks is None or _norm_matrix is None:
        with _index_lock:
            if _chunks is None or _norm_matrix is None:
                if not INDEX_PATH.exists():
                    raise FileNotFoundError(f"Vector index not found: {INDEX_PATH}")
                with open(INDEX_PATH, "r", encoding="utf-8") as f:
                    data = json.load(f)
                matrix = np.array([item["embedding"] for item in data], dtype=np.float32)
                norms = np.linalg.norm(matrix, axis=1, keepdims=True)
                norms[norms == 0] = 1.0
                _norm_matrix = matrix / norms
                _chunks = data
    return _chunks, _norm_matrix


def retrieve_chunks(query: str, top_k: int = DEFAULT_TOP_K) -> List[Dict[str, Any]]:
    """Retrieve top-k relevant legal chunks using Gemini embeddings + cosine similarity."""
    chunks, norm_matrix = get_index()
    if not chunks:
        return []

    client = genai.Client(api_key=GEMINI_API_KEY)
    resp = client.models.embed_content(model=EMBEDDING_MODEL, contents=[query])
    q_vec = np.array(resp.embeddings[0].values, dtype=np.float32)
    q_norm = np.linalg.norm(q_vec)
    if q_norm > 0:
        q_vec = q_vec / q_norm

    scores = norm_matrix @ q_vec
    top_indices = np.argsort(scores)[::-1][: min(top_k, len(chunks))]

    results: List[Dict[str, Any]] = []
    for idx in top_indices:
        item = chunks[int(idx)]
        sim = float(scores[int(idx)])
        results.append(
            {
                "source_file": item.get("source_file", "unknown"),
                "chunk_index": item.get("chunk_index", -1),
                "distance": round(1.0 - sim, 4),
                "excerpt": item.get("text", ""),
            }
        )
    return results


def answer_query(query: str, top_k: int = DEFAULT_TOP_K) -> Dict[str, Any]:
    """Run full RAG pipeline: retrieve chunks and generate response via Gemini."""
    sources = retrieve_chunks(query, top_k=top_k)
    if not sources:
        return {
            "answer": "No legal documents are currently indexed.",
            "sources": [],
            "model_used": "none",
        }

    context_blocks = [
        f"[Excerpt {i} | Source: {src['source_file']}]\n{src['excerpt']}"
        for i, src in enumerate(sources, start=1)
    ]
    context_text = "\n\n".join(context_blocks)

    user_prompt = (
        f"Retrieved Legal Excerpts:\n{context_text}\n\n"
        f"User Question: {query}\n\n"
        "Provide a brief, plain-English answer:"
    )

    answer, model_used = generate_response(STRICT_SYSTEM_PROMPT, user_prompt)
    return {
        "answer": answer,
        "sources": sources,
        "model_used": model_used,
    }


class ChatRequest(BaseModel):
    query: str = Field(..., min_length=1, description="Legal question to ask")
    top_k: int = Field(default=DEFAULT_TOP_K, ge=1, le=20)


class ChatResponse(BaseModel):
    answer: str
    sources: List[Dict[str, Any]]
    model_used: str


@app.get("/api/health")
def health_check() -> Dict[str, Any]:
    chunks, _ = get_index()
    return {
        "status": "ok",
        "indexed_chunks": len(chunks),
        "model": GEMINI_MODEL,
    }


@app.post("/api/chat", response_model=ChatResponse)
def chat_endpoint(payload: ChatRequest) -> ChatResponse:
    try:
        result = answer_query(payload.query, top_k=payload.top_k)
        return ChatResponse(**result)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


_dist_dir = Path(__file__).resolve().parent / "website" / "dist"
if _dist_dir.is_dir():
    app.mount("/", StaticFiles(directory=str(_dist_dir), html=True), name="website")
