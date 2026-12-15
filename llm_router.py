import os
import re
from typing import Tuple

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv(override=True)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

_LOCAL_EMAIL_RE = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
_LOCAL_URL_RE = re.compile(
    r"\b(?:https?://)?(?:www\.)?(?:[a-z0-9-]+\.)*(?:telangana|tspolice)[a-z0-9.-]*\.[a-z]{2,}(?:/[^\s]*)?",
    re.IGNORECASE,
)
_PHONE_NUMBER_RE = re.compile(
    r"(?:\+91[-\s]?)?\b[6-9]\d{9}\b|\b0\d{2,4}[-\s]?\d{6,8}\b"
)
_PROMPT_ECHO_RE = re.compile(
    r"(?:^|\s)(?:this assistant is for citizens in karnataka, india\.?|based on the retrieved legal (?:excerpts|documents),?|the retrieved legal (?:excerpts|documents) (?:mention|do not contain)[^.]*\.)",
    re.IGNORECASE,
)


def _sanitize_jurisdiction(text: str) -> str:
    """Replace Telangana references with Karnataka, strip local contacts and prompt echoes."""
    cleaned = _PROMPT_ECHO_RE.sub("", text)
    cleaned = re.sub(r"\bTelangana State Police\b", "Karnataka State Police", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\bTelangana\b", "Karnataka", cleaned, flags=re.IGNORECASE)
    cleaned = _LOCAL_URL_RE.sub("cybercrime.gov.in", cleaned)
    cleaned = _LOCAL_EMAIL_RE.sub("", cleaned)
    cleaned = _PHONE_NUMBER_RE.sub("", cleaned)
    cleaned = re.sub(r"\s{2,}", " ", cleaned)
    cleaned = re.sub(r"\s+([,.;:])", r"\1", cleaned)
    return cleaned.strip()


def clean_model_output(text: str) -> str:
    """Clean model output and apply Karnataka/pan-India sanitization."""
    cleaned_lines = [_sanitize_jurisdiction(line) for line in text.strip().splitlines()]
    return "\n".join(cleaned_lines).strip()


def generate_response(system_prompt: str, user_prompt: str) -> Tuple[str, str]:
    """Generate a grounded response using Google Gemini."""
    if not GEMINI_API_KEY or GEMINI_API_KEY == "your_gemini_api_key_here":
        raise RuntimeError("GEMINI_API_KEY is not configured.")

    client = genai.Client(api_key=GEMINI_API_KEY)
    response = client.models.generate_content(
        model=GEMINI_MODEL,
        contents=user_prompt,
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.2,
            max_output_tokens=150,
        ),
    )
    if not response.text:
        raise ValueError("Gemini returned an empty response.")
    return clean_model_output(response.text), "Gemini Model"
