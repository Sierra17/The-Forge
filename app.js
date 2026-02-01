const statusEl = document.getElementById("status");

const screens = {
  home: document.getElementById("screenHome"),
  start: document.getElementById("screenStart"),
  log: document.getElementById("screenLog"),
  profile: document.getElementById("screenProfile"),
  settings: document.getElementById("screenSettings"),
};

function setStatus(msg) {
  if (statusEl) statusEl.textContent = msg;
}

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.add("hidden"));
  screens[name].classList.remove("hidden");
}

/* -------------------------
   LOG (PERSISTENT)
-------------------------- */
const LOG_KEY = "the_forge_log_entries_v1";

const logInput = document.getElementById("logInput");
const logList = document.getElementById("logList");
const saveLogBtn = document.getElementById("saveLog");
const clearLogBtn = document.getElementById("clearLog");

function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(LOG_KEY)) ?? [];
  } catch {
    return [];
  }
}

function saveEntries(entries) {
  localStorage.setItem(LOG_KEY, JSON.stringify(entries));
}

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleString();
}

function renderEntries() {
  const entries = loadEntries();
  logList.innerHTML = "";

  if (entries.length === 0) {
    logList.innerHTML = `<div class="item"><div class="meta">No entries yet.</div><div class="text">Write something and press Save.</div></div>`;
    return;
  }

  entries.forEach((e, idx) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div class="meta">${formatTime(e.ts)} • Entry ${entries.length - idx}</div>
      <div class="text">${escapeHtml(e.text)}</div>
    `;
    logList.appendChild(div);
  });
}

// prevents pasted <script> etc from rendering as HTML
function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

saveLogBtn.addEventListener("click", () => {
  const text = (logInput.value || "").trim();
  if (!text) {
    setStatus("Log is empty.");
    return;
  }

  const entries = loadEntries();
  // newest first
  entries.unshift({ ts: Date.now(), text });
  saveEntries(entries);

  logInput.value = "";
  setStatus("Saved.");
  renderEntries();
});

clearLogBtn.addEventListener("click", () => {
  localStorage.removeItem(LOG_KEY);
  setStatus("Log cleared.");
  renderEntries();
});

/* -------------------------
   NAVIGATION
-------------------------- */
document.getElementById("btnStart").addEventListener("click", () => {
  setStatus("Entering Start...");
  showScreen("start");
});

document.getElementById("btnLog").addEventListener("click", () => {
  setStatus("Opening Log...");
  showScreen("log");
  renderEntries();
});

document.getElementById("btnProfile").addEventListener("click", () => {
  setStatus("Loading Profile...");
  showScreen("profile");
});

document.getElementById("btnSettings").addEventListener("click", () => {
  setStatus("Opening Settings...");
  showScreen("settings");
});

document.getElementById("backFromStart").addEventListener("click", () => showScreen("home"));
document.getElementById("backFromLog").addEventListener("click", () => showScreen("home"));
document.getElementById("backFromProfile").addEventListener("click", () => showScreen("home"));
document.getElementById("backFromSettings").addEventListener("click", () => showScreen("home"));
