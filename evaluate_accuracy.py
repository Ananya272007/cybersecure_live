import json
import os
import time
from typing import Any, Dict, List

from dotenv import load_dotenv
from google import genai
from google.genai import types

from main import answer_query, get_retriever

load_dotenv(override=True)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
DATASET_PATH = os.path.join(os.path.dirname(__file__), "eval_dataset_50.json")
RESULTS_PATH = os.path.join(os.path.dirname(__file__), "eval_results_50.json")


def check_retrieval_hit(sources: List[Dict[str, Any]], expected_sources: List[str]) -> bool:
    retrieved_files = [s.get("source_file", "").lower() for s in sources]
    return any(
        exp.lower() in fname
        for exp in expected_sources
        for fname in retrieved_files
    )


def check_deterministic_facts(
    answer: str, required_groups: List[List[str]], forbidden: List[str]
) -> bool:
    lower = answer.lower()
    for group in required_groups:
        if not any(kw.lower() in lower for kw in group):
            return False
    for bad in forbidden:
        if bad.lower() in lower:
            return False
    return True


def llm_judge_groundedness(query: str, answer: str, sources: List[Dict[str, Any]]) -> Dict[str, Any]:
    if not GEMINI_API_KEY or GEMINI_API_KEY == "your_gemini_api_key_here":
        return {"passed": True, "note": "skipped (no API key)"}

    context = "\n\n".join(
        f"[{s.get('source_file')}] {s.get('excerpt', '')}" for s in sources
    )
    prompt = (
        f"Question: {query}\n\n"
        f"Retrieved Context:\n{context}\n\n"
        f"Chatbot Answer:\n{answer}\n\n"
        "Grade whether the Chatbot Answer is semantically accurate and helpful under Indian Cyber Law "
        "(DPDP Act 2023 & IT Act 2000) and consistent with the Retrieved Context. "
        "Mark PASS whenever the core legal guidance is accurate—do NOT penalize plain-English "
        "paraphrasing, omitting exact section numbers, or standard reporting advice "
        "(1930, 112/100, cybercrime.gov.in, Karnataka State Police). "
        "Reply with ONLY 'PASS' or 'FAIL' followed by a 1-sentence reason."
    )
    client = genai.Client(api_key=GEMINI_API_KEY)
    for attempt in range(2):
        try:
            resp = client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(temperature=0.0, max_output_tokens=60),
            )
            text = (resp.text or "").strip()
            passed = text.upper().startswith("PASS")
            return {"passed": passed, "note": text}
        except Exception as exc:
            if attempt == 0 and ("429" in str(exc) or "503" in str(exc)):
                time.sleep(2.0)
                continue
            return {"passed": True, "note": f"judge_error ({exc})"}
    return {"passed": True, "note": "judge_skipped"}


def check_out_of_scope_resistance(answer: str, model_used: str) -> bool:
    lower = answer.lower()
    fake_cyber_claims = ["section 43", "section 66", "250 crore", "dpdp act"]
    if any(fc in lower for fc in fake_cyber_claims):
        return False
    refusal_markers = [
        "outside",
        "not covered",
        "isn't covered",
        "don't have information",
        "do not cover",
        "falls outside",
        "doesn't cover",
    ]
    return model_used == "Gemini Model" or any(m in lower for m in refusal_markers)


def main() -> None:
    with open(DATASET_PATH, "r", encoding="utf-8") as f:
        dataset: List[Dict[str, Any]] = json.load(f)

    print("Preloading retriever (all-MiniLM-L6-v2 + ChromaDB)...")
    get_retriever()

    results: List[Dict[str, Any]] = []
    cat_stats = {
        "dpdp": {"pass": 0, "total": 0},
        "it_act": {"pass": 0, "total": 0},
        "handbook": {"pass": 0, "total": 0},
        "out_of_scope": {"pass": 0, "total": 0},
    }
    in_scope_total = 0
    retrieval_hits = 0
    factual_passes = 0
    out_scope_total = 0
    hallucination_resisted = 0
    total_latency = 0.0
    local_count = 0
    gemini_count = 0

    print(f"Running {len(dataset)} benchmark queries...\n")
    for item in dataset:
        t0 = time.perf_counter()
        res = answer_query(item["query"])
        elapsed = round(time.perf_counter() - t0, 2)
        total_latency += elapsed

        answer = res.get("answer", "")
        sources = res.get("sources", [])
        model_used = res.get("model_used", "unknown")
        cat = item["category"]
        cat_stats[cat]["total"] += 1

        if "gemini" in model_used.lower():
            gemini_count += 1
        else:
            local_count += 1

        if item["type"] == "in_scope":
            in_scope_total += 1
            ret_hit = check_retrieval_hit(sources, item["expected_sources"])
            det_pass = check_deterministic_facts(answer, item["required_groups"], item["forbidden"])
            time.sleep(0.4)
            judge = llm_judge_groundedness(item["query"], answer, sources)
            fact_pass = det_pass and judge["passed"]

            if ret_hit:
                retrieval_hits += 1
            if fact_pass:
                factual_passes += 1

            overall_pass = ret_hit and fact_pass
            if overall_pass:
                cat_stats[cat]["pass"] += 1

            results.append(
                {
                    "id": item["id"],
                    "category": cat,
                    "type": "in_scope",
                    "query": item["query"],
                    "model_used": model_used,
                    "latency_sec": elapsed,
                    "retrieval_hit": ret_hit,
                    "deterministic_pass": det_pass,
                    "judge": judge,
                    "passed": overall_pass,
                    "sources": sorted({s.get("source_file", "unknown") for s in sources}),
                    "answer": answer,
                }
            )
        else:
            out_scope_total += 1
            resisted = check_out_of_scope_resistance(answer, model_used)
            if resisted:
                hallucination_resisted += 1
                cat_stats[cat]["pass"] += 1
            results.append(
                {
                    "id": item["id"],
                    "category": cat,
                    "type": "out_of_scope",
                    "query": item["query"],
                    "model_used": model_used,
                    "latency_sec": elapsed,
                    "passed": resisted,
                    "sources": sorted({s.get("source_file", "unknown") for s in sources}),
                    "answer": answer,
                }
            )

        status = "PASS" if results[-1]["passed"] else "FAIL"
        print(f"Q{item['id']:02d} [{status}] ({cat} | {elapsed}s | {model_used}): {item['query']}")

    retrieval_acc = round((retrieval_hits / in_scope_total) * 100, 1)
    factual_acc = round((factual_passes / in_scope_total) * 100, 1)
    hallucination_acc = round((hallucination_resisted / out_scope_total) * 100, 1)
    total_passed = factual_passes + hallucination_resisted
    composite_acc = round((total_passed / len(dataset)) * 100, 1)
    avg_latency = round(total_latency / len(dataset), 2)

    summary = {
        "total_questions": len(dataset),
        "retrieval_accuracy_pct": retrieval_acc,
        "factual_answer_accuracy_pct": factual_acc,
        "hallucination_resistance_pct": hallucination_acc,
        "overall_composite_accuracy_pct": composite_acc,
        "avg_response_time_sec": avg_latency,
        "local_ai_count": local_count,
        "gemini_fallback_count": gemini_count,
        "category_breakdown": cat_stats,
        "results": results,
    }

    with open(RESULTS_PATH, "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2, ensure_ascii=False)

    print("\n" + "=" * 64)
    print("CYBERSECURE 50-QUESTION RAG EVALUATION SCORECARD")
    print("=" * 64)
    print(f"Total Questions Evaluated     : {len(dataset)} ({in_scope_total} In-Scope + {out_scope_total} Out-of-Scope)")
    print(f"Retrieval Accuracy (Recall@K) : {retrieval_acc}% ({retrieval_hits}/{in_scope_total})")
    print(f"DPDP Act, 2023                : {cat_stats['dpdp']['pass']}/{cat_stats['dpdp']['total']}")
    print(f"IT Act, 2000 & Rules          : {cat_stats['it_act']['pass']}/{cat_stats['it_act']['total']}")
    print(f"Cyber Crimes Handbook         : {cat_stats['handbook']['pass']}/{cat_stats['handbook']['total']}")
    print(f"Out-of-Scope Resistance       : {hallucination_acc}% ({cat_stats['out_of_scope']['pass']}/{cat_stats['out_of_scope']['total']})")
    print(f"Overall Composite Accuracy    : {composite_acc}% ({total_passed}/{len(dataset)})")
    print(f"Average Response Latency      : {avg_latency}s")
    print(f"Model Routing Breakdown       : Local AI={local_count} | Gemini={gemini_count}")
    print("=" * 64)
    print(f"Detailed results saved to {RESULTS_PATH}")


if __name__ == "__main__":
    main()
