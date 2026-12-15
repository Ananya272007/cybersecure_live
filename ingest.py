import os
from pathlib import Path
from typing import List, Dict, Any

import chromadb
from dotenv import load_dotenv
from pypdf import PdfReader
from sentence_transformers import SentenceTransformer

load_dotenv()

DATA_DIR = Path(os.getenv("DATA_DIR", "./data"))
CHROMA_DB_DIR = os.getenv("CHROMA_DB_DIR", "./laws_vectordb")
CHROMA_COLLECTION = os.getenv("CHROMA_COLLECTION", "cyber_laws")
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2")

CHUNK_SIZE = 1000
CHUNK_OVERLAP = 200
BATCH_SIZE = 100


def extract_text_from_pdf(pdf_path: Path) -> str:
    """Extract text from a PDF file using pypdf with strict=False."""
    reader = PdfReader(str(pdf_path), strict=False)
    pages_text = []
    for page in reader.pages:
        text = page.extract_text()
        if text:
            pages_text.append(text)
    return "\n".join(pages_text)


def extract_text_from_txt(txt_path: Path) -> str:
    """Read text from a UTF-8 .txt file."""
    return txt_path.read_text(encoding="utf-8", errors="ignore")


def chunk_text(text: str, chunk_size: int = CHUNK_SIZE, overlap: int = CHUNK_OVERLAP) -> List[str]:
    """Split text into overlapping character chunks."""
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


def load_documents(data_dir: Path) -> List[Dict[str, Any]]:
    """Load and chunk all .pdf and .txt files from data_dir."""
    if not data_dir.exists():
        raise FileNotFoundError(f"Data directory not found: {data_dir.resolve()}")

    all_chunks: List[Dict[str, Any]] = []
    files = sorted(
        [p for p in data_dir.iterdir() if p.is_file() and p.suffix.lower() in {".pdf", ".txt"}]
    )

    if not files:
        print(f"No .pdf or .txt files found in {data_dir.resolve()}")
        return all_chunks

    for file_path in files:
        print(f"Processing: {file_path.name}")
        try:
            if file_path.suffix.lower() == ".pdf":
                raw_text = extract_text_from_pdf(file_path)
            else:
                raw_text = extract_text_from_txt(file_path)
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
                    "id": f"{file_path.name}::chunk_{idx}",
                    "text": chunk,
                    "metadata": {
                        "source_file": file_path.name,
                        "chunk_index": idx,
                    },
                }
            )
        print(f"  -> {len(chunks)} chunks")

    return all_chunks


def main() -> None:
    print(f"Loading documents from {DATA_DIR.resolve()}...")
    documents = load_documents(DATA_DIR)
    if not documents:
        print("No chunks to ingest. Exiting.")
        return

    print(f"Loading embedding model: {EMBEDDING_MODEL}...")
    embedder = SentenceTransformer(EMBEDDING_MODEL)

    print(f"Initializing ChromaDB at {CHROMA_DB_DIR} (collection: {CHROMA_COLLECTION})...")
    client = chromadb.PersistentClient(path=CHROMA_DB_DIR)
    collection = client.get_or_create_collection(name=CHROMA_COLLECTION)

    total = len(documents)
    print(f"Generating embeddings and upserting {total} chunks...")
    for start in range(0, total, BATCH_SIZE):
        batch = documents[start : start + BATCH_SIZE]
        texts = [item["text"] for item in batch]
        ids = [item["id"] for item in batch]
        metadatas = [item["metadata"] for item in batch]
        embeddings = embedder.encode(texts, show_progress_bar=False).tolist()

        collection.upsert(
            ids=ids,
            documents=texts,
            metadatas=metadatas,
            embeddings=embeddings,
        )
        print(f"  Upserted {min(start + BATCH_SIZE, total)}/{total}")

    print(f"Ingestion complete. Total documents in collection: {collection.count()}")


if __name__ == "__main__":
    main()
