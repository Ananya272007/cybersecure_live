import json
import os
import time
from pathlib import Path
from typing import List, Dict, Any

from dotenv import load_dotenv
from google import genai
from pypdf import PdfReader

load_dotenv(override=True)

DATA_DIR = Path(__file__).resolve().parent / "data"
OUTPUT_PATH = Path(__file__).resolve().parent / "laws_index.json"
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
EMBEDDING_MODEL = os.getenv("GEMINI_EMBEDDING_MODEL", "gemini-embedding-001")

CHUNK_SIZE = 1000
CHUNK_OVERLAP = 200
BATCH_SIZE = 50


def extract_text_from_pdf(pdf_path: Path) -> str:
    reader = PdfReader(str(pdf_path), strict=False)
    pages_text = []
    for page in reader.pages:
        text = page.extract_text()
        if text:
            pages_text.append(text)
    return "\n".join(pages_text)


def extract_text_from_txt(txt_path: Path) -> str:
    return txt_path.read_text(encoding="utf-8", errors="ignore")


def chunk_text(text: str, chunk_size: int = CHUNK_SIZE, overlap: int = CHUNK_OVERLAP) -> List[str]:
    cleaned = " ".join(text.split())
    if not cleaned:
        return []

    chunks = []
    start = 0
    text_len = len(cleaned)
    while start < text_len:
        end = min(start + chunk_size, text_len)
        chunk = cleaned[start:end].strip()
        if chunk:
            chunks.append(chunk)
        if end >= text_len:
            break
        start += chunk_size - overlap
    return chunks


def load_chunks(data_dir: Path) -> List[Dict[str, Any]]:
    all_chunks: List[Dict[str, Any]] = []
    files = sorted(
        [p for p in data_dir.iterdir() if p.is_file() and p.suffix.lower() in {".pdf", ".txt"}]
    )
    for file_path in files:
        print(f"Processing: {file_path.name}")
        try:
            raw_text = (
                extract_text_from_pdf(file_path)
                if file_path.suffix.lower() == ".pdf"
                else extract_text_from_txt(file_path)
            )
        except Exception as exc:
            print(f"  [WARN] Failed to read {file_path.name}: {exc}")
            continue

        chunks = chunk_text(raw_text)
        if not chunks:
            print(f"  [WARN] No extractable text in {file_path.name}")
            continue

        for idx, chunk in enumerate(chunks):
            all_chunks.append(
                {
                    "source_file": file_path.name,
                    "chunk_index": idx,
                    "text": chunk,
                }
            )
        print(f"  -> {len(chunks)} chunks")
    return all_chunks


def main() -> None:
    if not GEMINI_API_KEY or GEMINI_API_KEY == "your_gemini_api_key_here":
        raise RuntimeError("GEMINI_API_KEY is not configured in .env")

    chunks = load_chunks(DATA_DIR)
    print(f"Total chunks to embed with {EMBEDDING_MODEL}: {len(chunks)}")

    client = genai.Client(api_key=GEMINI_API_KEY)
    indexed: List[Dict[str, Any]] = []

    for start in range(0, len(chunks), BATCH_SIZE):
        batch = chunks[start : start + BATCH_SIZE]
        texts = [c["text"] for c in batch]
        for attempt in range(4):
            try:
                resp = client.models.embed_content(model=EMBEDDING_MODEL, contents=texts)
                break
            except Exception as exc:
                if "429" in str(exc) or "RESOURCE_EXHAUSTED" in str(exc):
                    print(f"  [Rate limit] Waiting 32s before retrying batch {start}...")
                    time.sleep(32)
                else:
                    raise
        for item, emb in zip(batch, resp.embeddings):
            indexed.append(
                {
                    "source_file": item["source_file"],
                    "chunk_index": item["chunk_index"],
                    "text": item["text"],
                    "embedding": emb.values,
                }
            )
        print(f"  Embedded {min(start + BATCH_SIZE, len(chunks))}/{len(chunks)}")
        if start + BATCH_SIZE < len(chunks):
            time.sleep(32)

    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(indexed, f)

    size_mb = round(OUTPUT_PATH.stat().st_size / (1024 * 1024), 2)
    print(f"Saved {len(indexed)} chunks to {OUTPUT_PATH} ({size_mb} MB)")


if __name__ == "__main__":
    main()
