"use strict";

/* ---------- Safe storage helpers ---------- */
function safeGet(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (err) {
    return fallback;
  }
}
function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    /* storage unavailable, ignore */
  }
}

/* ---------- Theme toggle ---------- */
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (themeBtn) themeBtn.textContent = theme === "dark" ? "🌙 Theme" : "☀️ Theme";
}
applyTheme(safeGet("unipulse-theme", "dark"));

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    safeSet("unipulse-theme", next);
  });
}

/* ---------- Today's date ---------- */
const dateEl = document.getElementById("today-date");
if (dateEl) {
  dateEl.textContent = new Date().toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

/* ---------- Task progress ---------- */
const taskList = document.getElementById("task-list");
const progressBar = document.getElementById("task-progress-bar");
const progressText = document.getElementById("task-progress-text");

function updateProgress() {
  if (!taskList) return;
  const boxes = taskList.querySelectorAll("input[type='checkbox']");
  const done = taskList.querySelectorAll("input[type='checkbox']:checked").length;
  progressText.textContent = `${done} of ${boxes.length} done`;
  progressBar.style.width = boxes.length ? `${(done / boxes.length) * 100}%` : "0%";
}
if (taskList) {
  taskList.addEventListener("change", (e) => {
    if (e.target.matches("input[type='checkbox']")) {
      e.target.closest(".task").classList.toggle("done", e.target.checked);
      updateProgress();
    }
  });
  updateProgress();
}

/* ---------- Exam countdown ---------- */
document.querySelectorAll(".countdown").forEach((el) => {
  const target = new Date(el.dataset.date + "T00:00:00");
  if (isNaN(target)) {
    el.textContent = "Invalid date";
    return;
  }
  const days = Math.ceil((target - new Date()) / (1000 * 60 * 60 * 24));
  el.textContent = days > 0 ? `${days} days` : days === 0 ? "Today" : "Passed";
});

/* ---------- Pomodoro timer ---------- */
const FOCUS_SECONDS = 25 * 60;
let remaining = FOCUS_SECONDS;
let timerId = null;

const display = document.getElementById("timer-display");
const statusEl = document.getElementById("timer-status");
const startBtn = document.getElementById("timer-start");
const resetBtn = document.getElementById("timer-reset");

function renderTimer() {
  const m = String(Math.floor(remaining / 60)).padStart(2, "0");
  const s = String(remaining % 60).padStart(2, "0");
  display.textContent = `${m}:${s}`;
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  startBtn.textContent = "Start";
}

function tick() {
  remaining -= 1;
  renderTimer();
  if (remaining <= 0) {
    stopTimer();
    remaining = FOCUS_SECONDS;
    statusEl.textContent = "Session complete! Take a short break.";
    renderTimer();
  }
}

if (startBtn && resetBtn && display) {
  startBtn.addEventListener("click", () => {
    if (timerId) {
      stopTimer();
      statusEl.textContent = "Paused";
    } else {
      timerId = setInterval(tick, 1000);
      startBtn.textContent = "Pause";
      statusEl.textContent = "Stay focused...";
    }
  });
  resetBtn.addEventListener("click", () => {
    stopTimer();
    remaining = FOCUS_SECONDS;
    statusEl.textContent = "Ready to focus";
    renderTimer();
  });
  renderTimer();
}

/* ---------- Situation-based quotes ---------- */
const quotes = [
  { tag: "Deadline mode", text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { tag: "Deadline mode", text: "It always seems impossible until it is done.", author: "Nelson Mandela" },
  { tag: "Streak mode", text: "We are what we repeatedly do. Excellence is a habit.", author: "Will Durant" },
  { tag: "Relax mode", text: "Rest is not idleness. It is part of the work.", author: "UniPulse" },
];
let quoteIndex = 0;

const quoteBtn = document.getElementById("quote-btn");
if (quoteBtn) {
  quoteBtn.addEventListener("click", () => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    const q = quotes[quoteIndex];
    document.getElementById("quote-text").textContent = `"${q.text}"`;
    document.getElementById("quote-author").textContent = `- ${q.author}`;
    document.getElementById("quote-tag").textContent = q.tag;
  });
}