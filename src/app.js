import { getLinks } from "./data/links.js";

const ALL = "הכול";
const state = { links: [], category: ALL, query: "" };

const $links = document.getElementById("links");
const $filters = document.getElementById("filters");
const $search = document.getElementById("search");
const $status = document.getElementById("status");
const $theme = document.getElementById("theme-toggle");

function renderFilters() {
  const cats = [ALL, ...new Set(state.links.map((l) => l.category))];
  $filters.replaceChildren(
    ...cats.map((cat) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = cat;
      b.setAttribute("aria-pressed", String(cat === state.category));
      b.addEventListener("click", () => {
        state.category = cat;
        renderFilters();
        renderLinks();
      });
      return b;
    })
  );
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    ta.remove();
    return ok;
  }
}

function createCard(link) {
  const li = document.createElement("li");
  li.className = "card";

  const cat = document.createElement("span");
  cat.className = "cat";
  cat.textContent = link.category;

  const h = document.createElement("h2");
  h.textContent = link.title;

  const p = document.createElement("p");
  p.textContent = link.description;

  const a = document.createElement("a");
  a.href = link.url;
  a.textContent = link.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn";
  btn.textContent = "העתק";
  let timer;
  btn.addEventListener("click", async () => {
    if (!(await copy(link.url))) return;
    btn.textContent = "הועתק";
    clearTimeout(timer);
    timer = setTimeout(() => { btn.textContent = "העתק"; }, 2000);
  });

  li.append(cat, h, p, a, btn);
  return li;
}

function renderLinks() {
  const q = state.query.trim().toLowerCase();
  const shown = state.links.filter(
    (l) =>
      (state.category === ALL || l.category === state.category) &&
      (!q || l.title.toLowerCase().includes(q) || l.description.toLowerCase().includes(q))
  );
  $links.replaceChildren(...shown.map(createCard));
  $status.textContent = shown.length ? "" : "לא נמצאו קישורים.";
}

function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $theme.setAttribute("aria-pressed", String(dark));
  $theme.textContent = dark ? "מצב בהיר" : "מצב כהה";
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch {}
  const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(dark);
  $theme.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme !== "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  });
}

async function init() {
  initTheme();
  $search.addEventListener("input", () => {
    state.query = $search.value;
    renderLinks();
  });
  try {
    state.links = await getLinks();
  } catch {
    $status.textContent = "טעינת הקישורים נכשלה.";
    return;
  }
  renderFilters();
  renderLinks();
}

init();
