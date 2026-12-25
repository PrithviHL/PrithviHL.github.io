// "Ask about Prithvi" chat widget. Talks to the chatbot Lambda; see config.js.
import { CHAT_ENDPOINT, SUGGESTIONS } from "./config.js?v=20261214-chat2";

const STORE = "prithvi-chat-v1";
const GREETING =
  "Hi, I'm Prithvi! Well, an AI version of me. Ask me anything about my experience, projects, skills or education.";

if (CHAT_ENDPOINT) init();

function init() {
  let history = load();
  let busy = false;

  const root = document.createElement("div");
  root.className = "chat";
  root.innerHTML = `
    <button class="chat-launch" type="button" aria-expanded="false" aria-controls="chat-panel">
      <span class="chat-launch-dot" aria-hidden="true"></span><span>Ask about Prithvi</span>
    </button>
    <section class="chat-panel" id="chat-panel" role="dialog" aria-label="Chat with Prithvi" hidden>
      <header class="chat-head">
        <div><b>Chat with Prithvi</b></div>
        <button class="chat-icon" type="button" data-act="reset" title="Start over" aria-label="Start a new conversation">↺</button>
        <button class="chat-icon" type="button" data-act="close" title="Close" aria-label="Close chat">✕</button>
      </header>
      <div class="chat-log" aria-live="polite"></div>
      <div class="chat-suggest"></div>
      <form class="chat-form">
        <label class="sr-only" for="chat-input">Your question</label>
        <input id="chat-input" name="q" autocomplete="off" maxlength="500" placeholder="Ask me anything…" />
        <button type="submit" aria-label="Send">➤</button>
      </form>
      <p class="chat-foot">AI can make mistakes. For anything important, email me at prithviusanew@gmail.com.</p>
    </section>`;
  document.body.append(root);

  const launch = root.querySelector(".chat-launch");
  const panel = root.querySelector(".chat-panel");
  const log = root.querySelector(".chat-log");
  const suggest = root.querySelector(".chat-suggest");
  const form = root.querySelector(".chat-form");
  const input = form.elements.q;

  const open = (state) => {
    panel.hidden = !state;
    launch.setAttribute("aria-expanded", String(state));
    root.classList.toggle("open", state);
    if (state) {
      render();
      input.focus();
    } else {
      launch.focus();
    }
  };

  launch.addEventListener("click", () => open(panel.hidden));
  // Links ending in #chat (such as the chatbot's project card) open the chat.
  const openFromHash = () => {
    if (location.hash === "#chat" && panel.hidden) open(true);
  };
  addEventListener("hashchange", openFromHash);
  openFromHash();
  root.querySelector('[data-act="close"]').addEventListener("click", () => open(false));
  root.querySelector('[data-act="reset"]').addEventListener("click", () => {
    history = [];
    save(history);
    render();
    input.focus();
  });
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") open(false);
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    ask(input.value);
  });

  function render() {
    log.replaceChildren(bubble("assistant", GREETING), ...history.map((m) => bubble(m.role, m.content, m.error)));
    if (busy) log.append(typing());
    suggest.replaceChildren(
      ...(history.length || busy
        ? []
        : SUGGESTIONS.map((s) => {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = s;
            b.addEventListener("click", () => ask(s));
            return b;
          })),
    );
    log.scrollTop = log.scrollHeight;
  }

  async function ask(text) {
    const q = text.trim();
    if (!q || busy) return;
    input.value = "";
    history.push({ role: "user", content: q });
    busy = true;
    render();
    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.filter((m) => !m.error).slice(-6) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.answer) throw new Error(data.error || "Something went wrong. Please try again.");
      history.push({ role: "assistant", content: data.answer });
    } catch (err) {
      history.push({
        role: "assistant",
        error: true,
        content: err instanceof TypeError ? "Couldn't reach the chatbot. Please check your connection and try again." : err.message,
      });
    } finally {
      busy = false;
      save(history);
      render();
      input.focus();
    }
  }
}

function bubble(role, text, error) {
  const el = document.createElement("div");
  el.className = `chat-msg ${role}${error ? " error" : ""}`;
  el.append(...linkify(text));
  return el;
}

function typing() {
  const el = document.createElement("div");
  el.className = "chat-msg assistant typing";
  el.setAttribute("aria-label", "Thinking");
  el.innerHTML = "<i></i><i></i><i></i>";
  return el;
}

// Builds text nodes and links without innerHTML, so answers can't inject markup.
function linkify(text) {
  const nodes = [];
  const re = /(\[[^\]\n]+\]\((?:https?:\/\/|mailto:)[^)\s]+\)|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+|\*\*[^*]+\*\*)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) nodes.push(document.createTextNode(text.slice(last, m.index)));
    let tok = m[0];
    const md = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
    if (md) {
      // Markdown link: [label](url) → clickable label.
      const a = document.createElement("a");
      a.textContent = md[1];
      a.href = md[2];
      if (a.href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      nodes.push(a);
    } else if (tok.startsWith("**")) {
      const b = document.createElement("strong");
      b.textContent = tok.slice(2, -2);
      nodes.push(b);
    } else {
      const trail = /[.,;:!?]+$/.exec(tok)?.[0] ?? "";
      tok = tok.slice(0, tok.length - trail.length);
      const a = document.createElement("a");
      a.textContent = tok;
      a.href = tok.includes("@") && !tok.startsWith("http") ? `mailto:${tok}` : tok;
      if (a.href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      nodes.push(a);
      if (trail) nodes.push(document.createTextNode(trail));
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(document.createTextNode(text.slice(last)));
  return nodes;
}

function load() {
  try {
    return JSON.parse(sessionStorage.getItem(STORE)) ?? [];
  } catch {
    return [];
  }
}

function save(history) {
  try {
    sessionStorage.setItem(STORE, JSON.stringify(history.slice(-20)));
  } catch {
    /* private mode: keep it in memory only */
  }
}
