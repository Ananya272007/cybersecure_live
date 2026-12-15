const API_BASE = "";

const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");
const serverStatus = document.getElementById("server-status");
const offlineBanner = document.getElementById("offline-banner");
const heroCta = document.getElementById("hero-cta");
const mobileFab = document.getElementById("mobile-fab");
const chips = document.querySelectorAll(".chip");

function focusChatbot() {
  document.getElementById("chatbot").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => chatInput.focus(), 350);
}

heroCta.addEventListener("click", focusChatbot);
mobileFab.addEventListener("click", focusChatbot);

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function formatBotMarkdown(rawText) {
  const escaped = escapeHtml(rawText);
  const lines = escaped.split(/\r?\n/);
  let html = "";
  let inList = false;

  for (const line of lines) {
    const trimmed = line.trim();
    const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/);

    if (bulletMatch) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${applyInlineFormatting(bulletMatch[1])}</li>`;
    } else {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      if (trimmed.length > 0) {
        html += `<p>${applyInlineFormatting(trimmed)}</p>`;
      }
    }
  }

  if (inList) {
    html += "</ul>";
  }
  return html || `<p>${escaped}</p>`;
}

function applyInlineFormatting(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(
      /\b(https?:\/\/[^\s<]+|cybercrime\.gov\.in)\b/gi,
      (match) => {
        const href = match.startsWith("http") ? match : `https://${match}`;
        return `<a href="${href}" target="_blank" rel="noopener noreferrer">${match}</a>`;
      }
    );
}

function appendUserMessage(text) {
  const wrapper = document.createElement("div");
  wrapper.className = "message message-user";
  wrapper.innerHTML = `<div class="message-bubble"><p>${escapeHtml(text)}</p></div>`;
  chatMessages.appendChild(wrapper);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendTypingIndicator() {
  const wrapper = document.createElement("div");
  wrapper.className = "message message-bot";
  wrapper.id = "typing-row";
  wrapper.innerHTML = `
    <div class="message-bubble">
      <div class="typing-indicator">
        <div class="typing-dots"><span></span><span></span><span></span></div>
        <span>Checking Indian cyber laws...</span>
      </div>
    </div>
  `;
  chatMessages.appendChild(wrapper);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  const row = document.getElementById("typing-row");
  if (row) row.remove();
}

function appendBotMessage(data) {
  const wrapper = document.createElement("div");
  wrapper.className = "message message-bot";

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  bubble.innerHTML = formatBotMarkdown(data.answer || "No answer returned.");
  wrapper.appendChild(bubble);

  const meta = document.createElement("div");
  meta.className = "bot-meta";

  const isCloud = (data.model_used || "").startsWith("gemini:");
  const modelBadge = document.createElement("span");
  modelBadge.className = `model-badge ${isCloud ? "cloud" : ""}`;
  modelBadge.textContent = isCloud ? "Cloud Fallback (Gemini)" : "Local AI (LM Studio)";
  meta.appendChild(modelBadge);

  if (Array.isArray(data.sources) && data.sources.length > 0) {
    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "sources-toggle";
    toggleBtn.textContent = `View Official Law Sources (${data.sources.length})`;

    const panel = document.createElement("div");
    panel.className = "sources-panel hidden";

    data.sources.forEach((src) => {
      const item = document.createElement("div");
      item.className = "source-item";
      const preview = (src.excerpt || "").slice(0, 220);
      item.innerHTML = `
        <div class="source-title">${escapeHtml(src.source_file || "Official Document")}</div>
        <p class="source-excerpt">${escapeHtml(preview)}${(src.excerpt || "").length > 220 ? "..." : ""}</p>
      `;
      panel.appendChild(item);
    });

    toggleBtn.addEventListener("click", () => {
      const isHidden = panel.classList.toggle("hidden");
      toggleBtn.textContent = isHidden
        ? `View Official Law Sources (${data.sources.length})`
        : "Hide Official Law Sources";
    });

    meta.appendChild(toggleBtn);
    wrapper.appendChild(meta);
    wrapper.appendChild(panel);
  } else {
    wrapper.appendChild(meta);
  }

  chatMessages.appendChild(wrapper);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendQuery(query) {
  const trimmed = query.trim();
  if (!trimmed) return;

  appendUserMessage(trimmed);
  chatInput.value = "";
  chatInput.disabled = true;
  sendBtn.disabled = true;
  appendTypingIndicator();

  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: trimmed }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.detail || `Server returned ${res.status}`);
    }

    const data = await res.json();
    offlineBanner.classList.add("hidden");
    removeTypingIndicator();
    appendBotMessage(data);
  } catch (err) {
    removeTypingIndicator();
    offlineBanner.classList.remove("hidden");
    appendBotMessage({
      answer: `I couldn't reach the backend server right now (${err.message}). Please make sure FastAPI is running and try again.`,
      sources: [],
      model_used: "none",
    });
  } finally {
    chatInput.disabled = false;
    sendBtn.disabled = false;
    chatInput.focus();
  }
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendQuery(chatInput.value);
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const q = chip.getAttribute("data-query");
    if (q) sendQuery(q);
  });
});

async function checkHealth() {
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    if (!res.ok) throw new Error("Health check failed");
    const data = await res.json();
    serverStatus.innerHTML = `<span class="status-dot status-online"></span> Ready • ${data.indexed_chunks} legal excerpts indexed`;
    offlineBanner.classList.add("hidden");
  } catch {
    serverStatus.innerHTML = `<span class="status-dot status-offline"></span> Backend offline`;
    offlineBanner.classList.remove("hidden");
  }
}

checkHealth();
