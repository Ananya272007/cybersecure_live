import { useState, useEffect, useRef, Fragment } from "react";
import {
  MessageSquareText,
  X,
  Send,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Maximize2,
  Minimize2,
} from "lucide-react";

const API_BASE = "";

interface SourceChunk {
  source_file: string;
  chunk_index: number;
  distance: number;
  excerpt: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  modelUsed?: string;
  sources?: SourceChunk[];
}

const STARTER_CHIPS = [
  "A company leaked my phone number",
  "Someone stole money via a fake UPI link",
  "Someone hacked my Instagram account",
  "How do I ask an app to delete my data?",
];

function renderInlineText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\bhttps?:\/\/[^\s]+|\bcybercrime\.gov\.in\b)/gi);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (/^(https?:\/\/|cybercrime\.gov\.in)/i.test(part)) {
      const href = part.startsWith("http") ? part : `https://${part}`;
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1D6F63] underline"
        >
          {part}
        </a>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function FormattedBotText({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);
  const blocks: Array<{ type: "p" | "ul"; content: string | string[] }> = [];
  let currentBullets: string[] = [];

  for (const raw of lines) {
    const trimmed = raw.trim();
    const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      currentBullets.push(bulletMatch[1]);
    } else {
      if (currentBullets.length > 0) {
        blocks.push({ type: "ul", content: currentBullets });
        currentBullets = [];
      }
      if (trimmed.length > 0) {
        blocks.push({ type: "p", content: trimmed });
      }
    }
  }
  if (currentBullets.length > 0) {
    blocks.push({ type: "ul", content: currentBullets });
  }

  return (
    <div className="space-y-2 text-sm leading-relaxed text-[#0F2537]">
      {blocks.map((block, i) =>
        block.type === "ul" ? (
          <ul key={i} className="list-disc space-y-1.5 pl-5">
            {(block.content as string[]).map((item, j) => (
              <li key={j}>{renderInlineText(item)}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{renderInlineText(block.content as string)}</p>
        )
      )}
    </div>
  );
}

export default function ChatbotSlot() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [indexedChunks, setIndexedChunks] = useState<number | null>(null);
  const [openSources, setOpenSources] = useState<Record<string, boolean>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hi! I'm the CyberSecure Legal Assistant. Ask any question about Indian cyber laws or data privacy in plain English.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 150);

    fetch(`${API_BASE}/api/health`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setBackendOnline(true);
        setIndexedChunks(typeof data.indexed_chunks === "number" ? data.indexed_chunks : null);
      })
      .catch(() => {
        setBackendOnline(false);
      });
  }, [open]);

  async function handleSend(queryText: string) {
    const trimmed = queryText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.detail || `Server error (${res.status})`);
      }

      const data = await res.json();
      setBackendOnline(true);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "bot",
        text: data.answer || "No response received.",
        modelUsed: data.model_used,
        sources: Array.isArray(data.sources) ? data.sources : [],
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to reach server";
      const isNetworkError = message.toLowerCase().includes("failed to fetch");
      if (isNetworkError) {
        setBackendOnline(false);
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "bot",
          text: isNetworkError
            ? "I couldn't reach the backend server right now. You can still explore all 9 educational pages on CyberSecure, or try again in a moment."
            : "The AI service is experiencing a temporary spike in demand. Please click your question again in a few seconds.",
          modelUsed: "offline",
          sources: [],
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }

  function toggleSources(msgId: string) {
    setOpenSources((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open CyberSecure Legal Assistant"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#0F2537]/15 bg-[#0F2537] px-4 py-3 text-sm font-semibold text-[#FAF8F5] shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6F63]"
      >
        <MessageSquareText className="h-4 w-4 text-[#FAF8F5]" aria-hidden="true" />
        <span>Legal Q&amp;A Assistant</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0F2537]/40 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chatbot-slot-title"
        >
          <div
            className={`flex h-full w-full flex-col bg-[#FAF8F5] shadow-2xl transition-all ${
              expanded ? "max-w-2xl" : "max-w-md"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#0F2537]/10 bg-white px-5 py-4">
              <div>
                <h2 id="chatbot-slot-title" className="font-serif text-lg font-bold text-[#0F2537]">
                  CyberSecure Legal Assistant
                </h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#0F2537]/70">
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${
                      backendOnline === true
                        ? "bg-[#1D6F63]"
                        : backendOnline === false
                        ? "bg-[#C84B31]"
                        : "bg-amber-500"
                    }`}
                  />
                  {backendOnline === true
                    ? `Connected${indexedChunks !== null ? ` • ${indexedChunks} legal excerpts` : ""}`
                    : backendOnline === false
                    ? "Backend offline (Educational site remains active)"
                    : "Checking FastAPI backend..."}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-label={expanded ? "Restore panel size" : "Expand panel"}
                  className="rounded-lg p-1.5 text-[#0F2537]/70 hover:bg-[#EFECE6]"
                >
                  {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant drawer"
                  className="rounded-lg p-1.5 text-[#0F2537]/70 hover:bg-[#EFECE6]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Offline Notice */}
            {backendOnline === false && (
              <div className="flex items-start gap-2 border-b border-[#C84B31]/20 bg-[#C84B31]/10 px-5 py-2.5 text-xs text-[#0F2537]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31]" />
                <span>
                  FastAPI backend is not reachable at <code>{API_BASE}</code>. Start{" "}
                  <code>uvicorn main:app --reload</code> for live AI answers.
                </span>
              </div>
            )}

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-[#0F2537] text-sm text-[#FAF8F5]"
                        : "rounded-bl-sm border border-[#0F2537]/10 bg-white shadow-xs"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <p>{msg.text}</p>
                    ) : (
                      <FormattedBotText text={msg.text} />
                    )}
                  </div>

                  {/* Model Badge & Collapsible Sources */}
                  {msg.role === "bot" && msg.modelUsed && msg.modelUsed !== "offline" && (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          msg.modelUsed.toLowerCase().includes("gemini")
                            ? "bg-[#C84B31]/12 text-[#C84B31]"
                            : "bg-[#1D6F63]/12 text-[#1D6F63]"
                        }`}
                      >
                        {msg.modelUsed.toLowerCase().includes("gemini")
                          ? "Gemini Model"
                          : "Local AI (LM Studio)"}
                      </span>

                      {msg.sources && msg.sources.length > 0 && (
                        <button
                          type="button"
                          onClick={() => toggleSources(msg.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#0F2537]/15 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2537]/80 hover:border-[#1D6F63] hover:text-[#1D6F63]"
                        >
                          <span>View Official Law Sources ({msg.sources.length})</span>
                          {openSources[msg.id] ? (
                            <ChevronUp className="h-3 w-3" />
                          ) : (
                            <ChevronDown className="h-3 w-3" />
                          )}
                        </button>
                      )}
                    </div>
                  )}

                  {msg.role === "bot" &&
                    openSources[msg.id] &&
                    msg.sources &&
                    msg.sources.length > 0 && (
                      <div className="mt-2 w-full max-w-[95%] space-y-2 rounded-xl border border-[#0F2537]/10 bg-[#EFECE6]/70 p-3 text-xs">
                        {msg.sources.map((src, idx) => (
                          <div
                            key={`${msg.id}-src-${idx}`}
                            className="border-b border-[#0F2537]/10 pb-2 last:border-b-0 last:pb-0"
                          >
                            <p className="font-semibold text-[#1D6F63]">{src.source_file}</p>
                            <p className="mt-0.5 text-[#0F2537]/75">
                              {src.excerpt.slice(0, 200)}
                              {src.excerpt.length > 200 ? "..." : ""}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-bl-sm border border-[#0F2537]/10 bg-white px-4 py-3 text-xs font-medium text-[#0F2537]/70">
                    Checking Indian cyber laws...
                  </div>
                </div>
              )}
            </div>

            {/* Starter Chips */}
            <div className="border-t border-[#0F2537]/10 bg-white px-4 pt-3 pb-2">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#0F2537]/60">
                Common Questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {STARTER_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={loading}
                    onClick={() => handleSend(chip)}
                    className="rounded-full border border-[#0F2537]/15 bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#0F2537] transition-colors hover:border-[#1D6F63] hover:bg-[#EFECE6] disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex gap-2 bg-white px-4 py-3"
            >
              <label htmlFor="chatbot-slot-input" className="sr-only">
                Ask a cyber law question
              </label>
              <input
                ref={inputRef}
                id="chatbot-slot-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                placeholder="Ask about DPDP Act, scams, or privacy..."
                className="flex-1 rounded-lg border border-[#0F2537]/15 bg-[#FAF8F5] px-3 py-2 text-sm text-[#0F2537] placeholder:text-[#0F2537]/45 focus:border-[#1D6F63] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="inline-flex items-center justify-center rounded-lg bg-[#0F2537] px-3.5 py-2 text-white transition-colors hover:bg-[#0F2537]/90 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {/* Disclaimer */}
            <p className="border-t border-[#0F2537]/10 bg-[#EFECE6] px-4 py-2 text-center text-[11px] text-[#0F2537]/70">
              Educational awareness only — not legal advice or a substitute for a licensed advocate.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
