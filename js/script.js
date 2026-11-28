/* =========================================================
   Portfolio interactivity
   0. Greeting by time of day             (dynamic content)
   0b. Visitor name (state saved in localStorage)
   1. Mobile navigation menu
   2. Projects: filter by category + level, then sort
   3. Codeforces stats from the public API (data handling + feedback)
   3a. Shared API helpers: timeout, saved copy of the last good data
   3b. GitHub repositories from the GitHub API
   3c. Offline notice
   3d. Codeforces rating history chart (SVG, no library)
   4. Contact form validation, counter, Send enabled only when valid
   5. Fade sections in while scrolling    (animation)
   6. Time on site timer
   7. Light/dark mode toggle (state saved in localStorage)
   8. Show/hide sections (state saved in localStorage)
   9. Highlight the nav link of the section on screen
   ========================================================= */

/* ---------- 0. Greeting by time of day ---------- */
function setGreeting() {
  const hour = new Date().getHours(); // 0–23 on the visitor's clock
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 18) greeting = "Good afternoon";

  // Add the visitor's saved name, if any, and fill it into the contact form
  const name = localStorage.getItem("visitorName");
  document.getElementById("greeting").textContent = name ? `${greeting}, ${name}.` : `${greeting}.`;
  document.getElementById("nameBtn").textContent = name ? "Not you?" : "What's your name?";
  document.getElementById("name").value = name || "";
}

/* ---------- 0b. Ask for the visitor's name (inline form) and remember it ---------- */
function setupVisitorName() {
  const btn = document.getElementById("nameBtn");
  const form = document.getElementById("nameForm");
  const input = document.getElementById("nameInput");

  function showForm(show) {
    form.hidden = !show;
    btn.hidden = show;
    btn.setAttribute("aria-expanded", String(show));
    if (show) {
      input.value = localStorage.getItem("visitorName") || "";
      input.focus();
    } else {
      btn.focus();
    }
  }

  btn.addEventListener("click", () => showForm(true));
  document.getElementById("nameCancel").addEventListener("click", () => showForm(false));
  form.addEventListener("keydown", (event) => {
    if (event.key === "Escape") showForm(false);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = input.value.trim();
    if (name) localStorage.setItem("visitorName", name);
    else localStorage.removeItem("visitorName"); // empty box = forget the name
    setGreeting();
    showForm(false);
  });
}

/* ---------- 1. Mobile navigation ---------- */
function setupMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  function closeMenu() {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after a link is chosen, or with the Escape key
  menu.querySelectorAll(".nav__link").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

/* ---------- 2. Projects: filter by category + level, then sort ---------- */
// Projects marked sample: true are made-up examples for testing the filters.
const PROJECTS = [
  { title: "Spam Email Detector", level: "advanced", category: "ai", date: "2026-03", tech: "Python, LLM",
    description: "An AI model that detects spam emails. An LLM studies many emails, then classifies a new one as normal or spam." },
  { title: "Deal Finder", level: "advanced", category: "web", date: "2026-05", tech: "JavaScript, CSS, HTML, Python",
    description: "A web platform that helps online shoppers find, evaluate and access reliable e-commerce stores." },
  { title: "Student Performance Dashboard", level: "beginner", category: "data", date: "2025-11", tech: "Python, Pandas, Matplotlib", sample: true,
    description: "Charts how study time, sleep and attendance relate to final grades in a public dataset." },
  { title: "Housing Price Predictor", level: "beginner", category: "data", date: "2026-01", tech: "Python, scikit-learn", sample: true,
    description: "A regression model that estimates a house price from its size, location and age." },
  { title: "Arabic Sentiment Classifier", level: "advanced", category: "ai", date: "2026-06", tech: "Python, PyTorch", sample: true,
    description: "Labels Arabic tweets as positive, negative or neutral using a fine-tuned transformer." },
  { title: "Handwritten Digit Recognizer", level: "beginner", category: "ai", date: "2025-09", tech: "Python, TensorFlow", sample: true,
    description: "A neural network trained on MNIST that recognizes digits drawn on a canvas." },
  { title: "Course Schedule Planner", level: "beginner", category: "web", date: "2025-12", tech: "HTML, CSS, JavaScript", sample: true,
    description: "Builds a weekly timetable from chosen course sections and warns about time clashes." },
];

const CATEGORY_LABELS = { ai: "AI", data: "Data Science", web: "Web Dev" };
const CATEGORY_ICONS = { ai: "fa-brain", data: "fa-chart-line", web: "fa-code" };

function setupProjects() {
  const grid = document.getElementById("projectGrid");
  const buttons = document.querySelectorAll(".filter-btn");
  const levelSelect = document.getElementById("levelSelect");
  const sortSelect = document.getElementById("sortSelect");
  let filter = "all";

  // how each sort option orders two projects (dates are "YYYY-MM", so text comparison works)
  const SORTS = {
    newest: (a, b) => b.date.localeCompare(a.date),
    oldest: (a, b) => a.date.localeCompare(b.date),
    az: (a, b) => a.title.localeCompare(b.title),
  };

  function render() {
    const level = levelSelect.value;

    // step 1: keep projects matching both the category and the level; step 2: sort them
    const visible = PROJECTS
      .filter((p) => (filter === "all" || p.category === filter) && (level === "all" || p.level === level))
      .sort(SORTS[sortSelect.value]);

    if (visible.length === 0) {
      grid.innerHTML = "<p>No projects match these choices.</p>";
      return;
    }

    // build the cards (the data is written above, not typed by users, so innerHTML is safe here)
    grid.innerHTML = visible.map((p) => `
      <article class="project">
        <div class="project__cover project__cover--${p.category}">
          <i class="fa-solid ${CATEGORY_ICONS[p.category]}" aria-hidden="true"></i>
          ${p.sample ? '<span class="project__sample">Sample</span>' : ""}
        </div>
        <div class="project__body">
          <p class="project__meta">${CATEGORY_LABELS[p.category]} · ${p.level} · ${p.date}</p>
          <h3 class="project__title">${p.title}</h3>
          <p class="project__desc">${p.description}</p>
          <p class="project__tech">${p.tech}</p>
        </div>
      </article>`).join("");
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filter = btn.dataset.filter;
      buttons.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      render();
    });
  });

  levelSelect.addEventListener("change", render);
  sortSelect.addEventListener("change", render);
  render();
}

/* ---------- 3a. Shared helpers for the two APIs ---------- */

// fetch JSON, but give up after 8 seconds and treat HTTP errors (404, 403 rate limit…) as failures
async function fetchJSON(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

// keep the last good answer so the section still shows something if the next request fails
function saveCache(key, data) {
  localStorage.setItem(key, JSON.stringify({ data, savedAt: Date.now() }));
}

function readCache(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null; // missing or damaged cache: behave as if there is none
  }
}

// "Showing saved data from 28 Nov, 21:05" note under a section, or hide it
function showCacheNote(id, savedAt) {
  const note = document.getElementById(id);
  note.hidden = !savedAt;
  if (savedAt) {
    const when = new Date(savedAt).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    note.textContent = `Couldn't refresh, so this is saved data from ${when}.`;
  }
}

/* ---------- 3. Codeforces stats from the public API ---------- */
const CF_URL = "https://codeforces.com/api/user.info?handles=Naser_md";

function renderCodeforces(user) {
  document.getElementById("cfHandle").textContent = user.handle;
  document.getElementById("cfRating").textContent = user.rating || "Unrated";
  document.getElementById("cfMaxRating").textContent = user.maxRating || "–";
  document.getElementById("cfRank").textContent = user.rank || "Unrated";
  document.getElementById("cfMaxRank").textContent = user.maxRank || "–";
  document.getElementById("cfContent").hidden = false;
}

async function loadCodeforces() {
  const loading = document.getElementById("cfLoading");
  const error = document.getElementById("cfError");

  loading.hidden = false;
  error.hidden = true;
  document.getElementById("cfContent").hidden = true;

  try {
    const data = await fetchJSON(CF_URL);
    if (data.status !== "OK") throw new Error(data.comment);
    renderCodeforces(data.result[0]);
    saveCache("cache-cf", data.result[0]);
    showCacheNote("cfNote", null);
  } catch (err) {
    // No internet, timeout, or Codeforces down: use saved data if we have it, otherwise show the error box
    const cached = readCache("cache-cf");
    if (cached) {
      renderCodeforces(cached.data);
      showCacheNote("cfNote", cached.savedAt);
    } else {
      error.hidden = false;
    }
  } finally {
    loading.hidden = true;
  }
}

/* ---------- 3b. GitHub repositories from the GitHub API ---------- */
const GH_URL = "https://api.github.com/users/NaserAlmasoud/repos?sort=updated&per_page=6";

function renderGitHub(repos) {
  // these are my own repos, so their text is trusted (same approach as the project cards)
  document.getElementById("ghList").innerHTML = repos.map((repo) => `
    <li class="gh__repo">
      <a href="${repo.html_url}" target="_blank" rel="noopener">${repo.name}</a>
      <p>${repo.description || "No description yet."}</p>
      <small>${repo.language || "Code"} · ★ ${repo.stargazers_count}</small>
    </li>`).join("");
}

async function loadGitHub() {
  const list = document.getElementById("ghList");
  const error = document.getElementById("ghError");
  error.hidden = true;
  list.innerHTML = "<li>Loading repositories…</li>";

  try {
    const repos = await fetchJSON(GH_URL);
    // keep only the fields we show, so the saved copy stays small
    const slim = repos.map(({ name, html_url, description, language, stargazers_count }) =>
      ({ name, html_url, description, language, stargazers_count }));
    renderGitHub(slim);
    saveCache("cache-gh", slim);
    showCacheNote("ghNote", null);
  } catch (err) {
    // offline, timeout, GitHub down, or hourly limit (60 requests) reached
    const cached = readCache("cache-gh");
    if (cached) {
      renderGitHub(cached.data);
      showCacheNote("ghNote", cached.savedAt);
    } else {
      list.innerHTML = "";
      error.hidden = false;
    }
  }
}

/* ---------- 3c. Tell the visitor when they go offline, and reload data when back ---------- */
function setupOfflineNotice() {
  const banner = document.getElementById("offlineBanner");

  function update() {
    banner.hidden = navigator.onLine;
  }

  window.addEventListener("offline", update);
  window.addEventListener("online", () => {
    update();
    loadCodeforces(); // refresh the live sections now that the connection is back
    loadRatingHistory();
    loadGitHub();
  });
  update();
}

/* ---------- 3d. Codeforces rating history chart ---------- */
const CF_HISTORY_URL = "https://codeforces.com/api/user.rating?handle=Naser_md";
let ratingHistory = []; // the contests currently drawn, kept so the chart can be redrawn on resize

async function loadRatingHistory() {
  const status = document.getElementById("cfChartStatus");
  status.hidden = false;
  status.textContent = "Loading rating history…";

  let contests;
  try {
    const data = await fetchJSON(CF_HISTORY_URL);
    if (data.status !== "OK") throw new Error(data.comment);
    // keep only what the chart needs
    contests = data.result.map((c) => ({
      name: c.contestName, rank: c.rank, rating: c.newRating, time: c.ratingUpdateTimeSeconds * 1000,
    }));
    saveCache("cache-cf-history", contests);
  } catch (err) {
    contests = readCache("cache-cf-history")?.data;
    if (!contests) {
      status.textContent = "Couldn't load the rating history. Press Try again above, or check back later.";
      return;
    }
  }

  if (contests.length === 0) {
    status.textContent = "No rated contests yet.";
    return;
  }
  status.hidden = true;
  document.getElementById("cfChartPlot").hidden = false; // must be visible before measuring its width
  ratingHistory = contests;
  drawRatingChart(contests);
}

// redraw the chart at the new width when the window is resized (once per resize burst)
function setupChartResize() {
  let timer;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (ratingHistory.length) drawRatingChart(ratingHistory);
    }, 150);
  });
}

function drawRatingChart(contests) {
  const svg = document.getElementById("cfChartSvg");
  const tip = document.getElementById("cfChartTip");
  const NS = "http://www.w3.org/2000/svg";
  // draw at the real on-screen width so text stays 12px on phones and desktops
  const W = svg.parentElement.clientWidth || 640;
  const H = W < 480 ? 200 : 240;
  const PAD = { top: 16, right: 16, bottom: 28, left: 44 };

  // y range: round outward to the nearest 100 so the grid lines land on round numbers
  const ratings = contests.map((c) => c.rating);
  const yMin = Math.floor((Math.min(...ratings) - 50) / 100) * 100;
  const yMax = Math.ceil((Math.max(...ratings) + 50) / 100) * 100;
  const t0 = contests[0].time, t1 = contests.at(-1).time;

  // data value -> pixel position
  const x = (t) => PAD.left + (t1 === t0 ? 0.5 : (t - t0) / (t1 - t0)) * (W - PAD.left - PAD.right);
  const y = (r) => H - PAD.bottom - ((r - yMin) / (yMax - yMin)) * (H - PAD.top - PAD.bottom);
  const fmtDate = (t) => new Date(t).toLocaleDateString([], { month: "short", year: "numeric" });

  // small helper to create an SVG element with attributes
  function el(tag, attrs, parent = svg) {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    parent.appendChild(node);
    return node;
  }

  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("aria-label", `Codeforces rating over ${contests.length} contests, latest ${ratings.at(-1)}.`);
  svg.replaceChildren();

  // horizontal grid lines with rating labels (about 4 steps)
  const step = Math.max(100, Math.ceil((yMax - yMin) / 4 / 100) * 100);
  for (let r = yMin; r <= yMax; r += step) {
    el("line", { class: "chart__grid", x1: PAD.left, x2: W - PAD.right, y1: y(r), y2: y(r) });
    el("text", { class: "chart__axis", x: PAD.left - 8, y: y(r) + 4, "text-anchor": "end" }).textContent = r;
  }

  // first and last dates under the x axis
  el("text", { class: "chart__axis", x: PAD.left, y: H - 8 }).textContent = fmtDate(t0);
  if (t1 !== t0) el("text", { class: "chart__axis", x: W - PAD.right, y: H - 8, "text-anchor": "end" }).textContent = fmtDate(t1);

  // the rating line, then a dot per contest (dots only when there is room for them)
  el("polyline", { class: "chart__line", points: contests.map((c) => `${x(c.time)},${y(c.rating)}`).join(" ") });
  if (contests.length <= 40) contests.forEach((c) => el("circle", { class: "chart__dot", cx: x(c.time), cy: y(c.rating), r: 4 }));

  // label the latest rating directly, so the key number is readable without hovering
  const last = contests.at(-1);
  el("text", { class: "chart__label", x: x(last.time) - 8, y: y(last.rating) - 10, "text-anchor": "end" }).textContent = last.rating;

  // hover layer: a vertical crosshair and a highlighted dot that snap to the nearest contest
  const cross = el("line", { class: "chart__cross", y1: PAD.top, y2: H - PAD.bottom, visibility: "hidden" });
  const focusDot = el("circle", { class: "chart__focus", r: 6, visibility: "hidden" });
  let current = contests.length - 1;

  function show(i) {
    current = i;
    const c = contests[i];
    cross.setAttribute("x1", x(c.time));
    cross.setAttribute("x2", x(c.time));
    focusDot.setAttribute("cx", x(c.time));
    focusDot.setAttribute("cy", y(c.rating));
    cross.setAttribute("visibility", "visible");
    focusDot.setAttribute("visibility", "visible");

    // contest names come from the API, so they are inserted with textContent, not innerHTML
    const change = i > 0 ? c.rating - contests[i - 1].rating : 0;
    tip.replaceChildren();
    const value = document.createElement("strong");
    value.textContent = `${c.rating}${i > 0 ? ` (${change >= 0 ? "+" : ""}${change})` : ""}`;
    const name = document.createElement("span");
    name.textContent = c.name;
    const meta = document.createElement("small");
    meta.textContent = `${new Date(c.time).toLocaleDateString()} · rank ${c.rank}`;
    tip.append(value, name, meta);
    tip.hidden = false;

    // place the tooltip next to the point, flipping to the left near the right edge
    const box = svg.getBoundingClientRect();
    const px = (x(c.time) / W) * box.width;
    tip.style.top = `${(y(c.rating) / H) * box.height}px`;
    tip.style.left = `${px}px`;
    tip.classList.toggle("is-left", px > box.width * 0.6);
  }

  function hide() {
    cross.setAttribute("visibility", "hidden");
    focusDot.setAttribute("visibility", "hidden");
    tip.hidden = true;
  }

  // find the contest closest to the pointer along x
  svg.onpointermove = (event) => {
    const box = svg.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * W;
    let best = 0;
    contests.forEach((c, i) => {
      if (Math.abs(x(c.time) - px) < Math.abs(x(contests[best].time) - px)) best = i;
    });
    show(best);
  };
  svg.onpointerleave = hide;
  svg.onfocus = () => show(current);
  svg.onblur = hide;
  svg.onkeydown = (event) => {
    if (event.key === "ArrowLeft" && current > 0) show(current - 1);
    else if (event.key === "ArrowRight" && current < contests.length - 1) show(current + 1);
  };

  // the same data as a table, newest first, for anyone who can't use the chart
  const rows = document.getElementById("cfChartRows");
  rows.replaceChildren(...contests.slice().reverse().map((c) => {
    const tr = document.createElement("tr");
    [new Date(c.time).toLocaleDateString(), c.name, c.rank, c.rating].forEach((v) => {
      const td = document.createElement("td");
      td.textContent = v;
      tr.appendChild(td);
    });
    return tr;
  }));

  document.getElementById("cfChartTable").hidden = false;
}

/* ---------- 4. Contact form validation ---------- */
function setupContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const fields = [...form.querySelectorAll("input, textarea")];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Each rule returns an error message, or an empty string when the value is valid
  const rules = {
    name: (value) => (value.length < 2 ? "Enter your name (at least 2 characters)." : ""),
    email: (value) => (!emailPattern.test(value) ? "Enter a valid email, like name@example.com." : ""),
    message: (value) => (value.length < 10 ? "Write a message of at least 10 characters." : ""),
  };

  function validateField(field) {
    const error = rules[field.name](field.value.trim());
    document.getElementById(`${field.name}Error`).textContent = error;
    field.classList.toggle("is-invalid", Boolean(error));
    field.setAttribute("aria-invalid", String(Boolean(error)));
    return !error;
  }

  function showStatus(message, type) {
    status.textContent = message;
    status.className = `form__status form__status--${type}`;
  }

  const sendBtn = document.getElementById("sendBtn");
  const count = document.getElementById("messageCount");

  // Re-check a field when the user leaves it
  fields.forEach((field) => field.addEventListener("blur", () => validateField(field)));

  // While typing: update the character counter, and enable Send only when all rules pass
  form.addEventListener("input", () => {
    count.textContent = `${form.elements.message.value.length} / 500`;
    sendBtn.disabled = !fields.every((field) => !rules[field.name](field.value.trim()));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // no backend: stay on the page

    // map() checks every field so all errors show at once
    const allValid = fields.map(validateField).every(Boolean);

    if (!allValid) {
      showStatus("Please fix the highlighted fields and try again.", "error");
      fields.find((field) => field.classList.contains("is-invalid")).focus();
      return;
    }

    const name = form.elements.name.value.trim();
    showStatus(`Thanks, ${name}! This demo form has no backend yet, so nothing was sent. Please email me at me@naser.md.`, "success");
    form.reset();
    sendBtn.disabled = true;
    count.textContent = "0 / 500";
  });
}

/* ---------- 5. Fade sections in while scrolling ---------- */
function setupReveal() {
  document.documentElement.classList.add("js"); // lets the CSS hide sections until they appear

  // IntersectionObserver tells us when a section enters the screen (cheaper than a scroll listener)
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // animate each section only once
      });
    },
    { threshold: 0.1 } // start when 10% of the section is visible
  );

  document.querySelectorAll("main section").forEach((section) => observer.observe(section));
}

/* ---------- 6. Time on site (counts up every second) ---------- */
function startVisitTimer() {
  const timer = document.getElementById("visitTimer");
  let seconds = 0;
  setInterval(() => {
    seconds++;
    // show as m:ss, e.g. 2:05
    timer.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  }, 1000);
}

/* ---------- 7. Light/dark mode, remembered in localStorage ---------- */
function setupThemeToggle() {
  document.getElementById("themeToggle").addEventListener("click", () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });
}

/* ---------- 8. Show/hide sections, remembered in localStorage ---------- */
function setupSectionToggles() {
  document.querySelectorAll(".section-toggle").forEach((btn) => {
    const section = btn.closest("section");
    const key = `hide-${section.id}`;

    function apply(hidden) {
      section.classList.toggle("is-collapsed", hidden);
      btn.textContent = hidden ? "Show" : "Hide";
      btn.setAttribute("aria-expanded", String(!hidden));
      localStorage.setItem(key, hidden);
    }

    apply(localStorage.getItem(key) === "true"); // restore the last choice
    btn.addEventListener("click", () => apply(!section.classList.contains("is-collapsed")));
  });
}

/* ---------- 9. Highlight the nav link of the section on screen ---------- */
function setupActiveNav() {
  const links = document.querySelectorAll(".nav__link");
  const sections = [...document.querySelectorAll("main section[id]")];

  function update() {
    // current = the last section whose top has passed 40% of the screen height
    let current = sections.filter((s) => s.getBoundingClientRect().top < innerHeight * 0.4).pop() || sections[0];
    // at the very bottom the last section may never reach that line, so pick it directly
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = sections.at(-1);

    links.forEach((link) => {
      if (link.hash === `#${current.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* Run everything once the HTML is ready */
document.addEventListener("DOMContentLoaded", () => {
  setGreeting();
  setupVisitorName();
  setupMobileNav();
  setupProjects();
  setupContactForm();
  setupReveal();
  startVisitTimer();
  setupThemeToggle();
  setupSectionToggles();
  setupActiveNav();
  setupOfflineNotice();
  document.getElementById("year").textContent = new Date().getFullYear();
  loadCodeforces();
  loadRatingHistory();
  setupChartResize();
  document.getElementById("cfRetry").addEventListener("click", () => {
    loadCodeforces();
    loadRatingHistory();
  });
  loadGitHub();
  document.getElementById("ghRetry").addEventListener("click", loadGitHub);
});
