from main import answer_query


def main() -> None:
    print("=== Cyber Rights Legal Chatbot (CLI Test) ===")
    print("Type your legal question and press Enter. Type 'exit' or 'quit' to stop.\n")

    while True:
        try:
            query = input("You: ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\nExiting.")
            break

        if not query:
            continue
        if query.lower() in {"exit", "quit"}:
            print("Goodbye.")
            break

        print("\nSearching legal documents and generating answer...")
        try:
            result = answer_query(query)
        except Exception as exc:
            print(f"\n[ERROR] {exc}\n")
            continue

        print(f"\nModel Used: {result['model_used']}")
        print(f"\nAnswer:\n{result['answer']}")
        print("\nRetrieved Sources:")
        for i, src in enumerate(result["sources"], start=1):
            preview = src["excerpt"][:140].replace("\n", " ")
            print(
                f"  {i}. {src['source_file']} (chunk {src['chunk_index']}, dist={src['distance']}): {preview}..."
            )
        print("-" * 60 + "\n")


if __name__ == "__main__":
    main()
