(() => {
  "use strict";

  const STORAGE_KEY = "shubham_ai_studio_v2";
  const MOODS = [
    { id: "pop", label: "Pop Day" },
    { id: "cyber", label: "Cyber Neon" },
    { id: "sunset", label: "Sunset Candy" }
  ];

  const SECTION_META = [
    { id: "projects", icon: "🖥️", kicker: "DUAL AI WORKSTATION", title: "AI & ML Projects", headerBg: "linear-gradient(135deg, #FF6B6B, #FFD93D)" },
    { id: "skills", icon: "🧊", kicker: "HOLOGRAPHIC NEURAL CORE", title: "Skills & Tech Stack", headerBg: "linear-gradient(135deg, #9B5DE5, #00BBF9)" },
    { id: "about", icon: "📓", kicker: "FIELD NOTEBOOK & COFFEE", title: "About Me & Journey", headerBg: "linear-gradient(135deg, #FFD93D, #FF9F1C)" },
    { id: "ailab", icon: "🕹️", kicker: "RETRO AI ARCADE CABINET", title: "Playable AI Mini-Lab", headerBg: "linear-gradient(135deg, #F15BB5, #9B5DE5)" },
    { id: "achievements", icon: "🏆", kicker: "TROPHY RACK & BOOKSHELF", title: "Certifications & Wins", headerBg: "linear-gradient(135deg, #6BCB77, #4D96FF)" },
    { id: "contact", icon: "📬", kicker: "NEON PING POD", title: "Contact & Resume", headerBg: "linear-gradient(135deg, #4D96FF, #00BBF9)" }
  ];

  // ================= STATE =================
  let data = loadPortfolioData();
  let currentMoodIdx = 0;
  let soundEnabled = true;
  let activeSectionId = null;
  let activeProjectFilter = "All";
  let activeLabTab = "knn"; // "knn" | "ttt"

  // ================= DOM REFS =================
  const studioRoom = document.getElementById("studioRoom");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTopbar = document.getElementById("modalTopbar");
  const modalIcon = document.getElementById("modalIcon");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const customizerBackdrop = document.getElementById("customizerBackdrop");
  const customizerBody = document.getElementById("customizerBody");
  const toastEl = document.getElementById("toast");

  // ================= DATA LOADING =================
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadPortfolioData() {
    const base = clone(window.PORTFOLIO_DATA);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return base;
      const parsed = JSON.parse(saved);
      return {
        ...base,
        ...parsed,
        profile: {
          ...base.profile,
          ...(parsed.profile || {}),
          socials: {
            ...base.profile.socials,
            ...((parsed.profile && parsed.profile.socials) || {})
          }
        }
      };
    } catch {
      return base;
    }
  }

  function syncHeaderProfile() {
    const p = data.profile;
    const parts = (p.name || "AI").trim().split(/\s+/);
    const initials = parts.slice(0, 2).map((w) => w[0]?.toUpperCase() || "").join("") || "AI";

    document.getElementById("hudInitials").textContent = initials;
    document.getElementById("hudName").textContent = p.name;
    document.getElementById("hudRole").textContent = p.role;
    document.getElementById("hudAvailability").textContent = p.availability;
    document.getElementById("heroName").textContent = p.name;
    document.getElementById("heroTagline").textContent = p.tagline;
    document.title = `${p.name} — Interactive AI/ML Creative Studio`;
  }

  // ================= WEB AUDIO SFX =================
  let audioCtx = null;
  function playTone(freq = 520, duration = 0.08, type = "sine", gainVal = 0.05) {
    if (!soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore audio errors on locked browsers
    }
  }

  function playOpenChime() {
    playTone(480, 0.07, "triangle", 0.05);
    setTimeout(() => playTone(680, 0.1, "triangle", 0.05), 55);
  }

  // ================= CONFETTI / FX CANVAS =================
  const fxCanvas = document.getElementById("fxCanvas");
  const fxCtx = fxCanvas.getContext("2d");
  let particles = [];
  let fxRaf = null;

  function resizeFx() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeFx);
  resizeFx();

  function spawnConfetti(x = window.innerWidth / 2, y = window.innerHeight / 2, count = 26) {
    const colors = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#9B5DE5", "#F15BB5"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 2.5 + Math.random() * 5.5;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 5 + Math.random() * 5,
        color: colors[i % colors.length],
        life: 1
      });
    }
    if (!fxRaf) animateFx();
  }

  function animateFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.18;
      p.life -= 0.022;
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.fillStyle = p.color;
      fxCtx.fillRect(p.x, p.y, p.size, p.size);
    }
    fxCtx.globalAlpha = 1;
    if (particles.length > 0) {
      fxRaf = requestAnimationFrame(animateFx);
    } else {
      fxRaf = null;
      fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    }
  }

  // ================= TOAST =================
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // ================= 3D ROOM PARALLAX TILT =================
  const studioPerspective = document.querySelector(".studio-perspective");
  studioPerspective.addEventListener("mousemove", (e) => {
    if (window.matchMedia("(max-width: 720px)").matches) return;
    const rect = studioPerspective.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    studioRoom.style.setProperty("--tilt-y", `${(nx * 7).toFixed(2)}deg`);
    studioRoom.style.setProperty("--tilt-x", `${(-ny * 5).toFixed(2)}deg`);
  });

  studioPerspective.addEventListener("mouseleave", () => {
    studioRoom.style.setProperty("--tilt-y", "0deg");
    studioRoom.style.setProperty("--tilt-x", "0deg");
  });

  // ================= MOOD & SOUND CONTROLS =================
  function cycleMood() {
    currentMoodIdx = (currentMoodIdx + 1) % MOODS.length;
    const mood = MOODS[currentMoodIdx];
    document.body.setAttribute("data-mood", mood.id);
    document.getElementById("moodLabel").textContent = mood.label;
    playTone(390 + currentMoodIdx * 90, 0.08, "square", 0.03);
    showToast(`Studio lighting: ${mood.label}`);
  }

  document.getElementById("moodBtn").addEventListener("click", cycleMood);
  document.getElementById("wallSwitchBtn").addEventListener("click", cycleMood);
  document.getElementById("topResumeBtn").addEventListener("click", () => {
    playOpenChime();
    openPrintableResume();
  });

  let recruiterMode = false;
  const interactiveStage = document.getElementById("interactiveStage");
  const recruiterView = document.getElementById("recruiterView");
  const quickViewBtn = document.getElementById("quickViewBtn");
  const heroQuickViewBtn = document.getElementById("heroQuickViewBtn");

  function toggleRecruiterView() {
    recruiterMode = !recruiterMode;
    interactiveStage.hidden = recruiterMode;
    recruiterView.hidden = !recruiterMode;
    quickViewBtn.classList.toggle("active", recruiterMode);
    document.getElementById("quickViewLabel").textContent = recruiterMode
      ? "Interactive Studio"
      : "Recruiter Quick View";
    heroQuickViewBtn.textContent = recruiterMode
      ? "🎨 Back to Interactive Studio"
      : "⚡ View Everything on One Page";

    if (recruiterMode) {
      renderRecruiterView();
      showToast("Recruiter Quick View: all info on one page");
    } else {
      showToast("Interactive Studio Mode");
    }
    playOpenChime();
  }

  quickViewBtn.addEventListener("click", toggleRecruiterView);
  heroQuickViewBtn.addEventListener("click", toggleRecruiterView);

  function renderRecruiterView() {
    const p = data.profile;
    const socialEntries = [
      { key: "github", label: "GitHub ↗" },
      { key: "linkedin", label: "LinkedIn ↗" }
    ].filter((s) => p.socials && p.socials[s.key]);

    recruiterView.innerHTML = `
      <div class="recruiter-section-card">
        <div class="recruiter-section-head"><span>🖥️</span><h2>AI &amp; ML Projects</h2></div>
        <div class="projects-grid">
          ${data.projects
            .map(
              (pr) => `
            <article class="project-card" style="--card-accent: ${esc(pr.color)}">
              <div class="project-stripe"></div>
              <div class="project-head">
                <span class="project-emoji">${esc(pr.emoji)}</span>
                <span class="metric-badge">${esc(pr.metric)}</span>
              </div>
              <h3>${esc(pr.title)}</h3>
              <p>${esc(pr.summary)}</p>
              <div class="arch-box"><strong>Architecture:</strong> ${esc(pr.architecture)}</div>
              <div class="tag-row">${pr.tags.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("")}</div>
              ${pr.github ? `<div class="project-links"><a class="action-link primary" href="${esc(pr.github)}" target="_blank" rel="noopener">GitHub ↗</a></div>` : ""}
            </article>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="recruiter-section-card">
        <div class="recruiter-section-head"><span>🧊</span><h2>Skills &amp; Technical Stack</h2></div>
        ${Object.entries(data.skills)
          .map(
            ([groupName, items]) => `
          <div class="skills-group">
            <h3>${esc(groupName)}</h3>
            <div class="skill-chip-grid">
              ${items
                .map(
                  (s) => `
                <span class="skill-chip">
                  <span class="skill-chip-dot" style="background: ${esc(s.color)};"></span>
                  <span>${esc(s.name)}</span>
                </span>
              `
                )
                .join("")}
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="recruiter-section-card">
        <div class="recruiter-section-head"><span>🎓</span><h2>Summary, Education &amp; Training</h2></div>
        <div class="about-hero"><p style="margin-bottom:0;">${esc(p.aboutStory)}</p></div>
        <div class="timeline-list">
          ${data.educationAndExperience
            .map(
              (item) => `
            <div class="timeline-card" style="--accent: ${esc(item.color)}">
              <div class="timeline-meta">
                <span class="timeline-period">${esc(item.period)}</span>
                <span class="timeline-badge">${esc(item.badge)}</span>
              </div>
              <h4 style="font-family:'Space Grotesk',sans-serif; margin-bottom:2px;">${esc(item.title)}</h4>
              <div style="font-size:0.84rem; font-weight:700; color:#4f46e5; margin-bottom:6px;">${esc(item.org)}</div>
              <p style="font-size:0.86rem; line-height:1.45; color:var(--ink-soft);">${esc(item.details)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="recruiter-section-card">
        <div class="recruiter-section-head"><span>🏆</span><h2>Certifications &amp; Achievements</h2></div>
        <div class="projects-grid">
          ${data.achievements
            .map(
              (a) => `
            <article class="project-card" style="--card-accent: ${esc(a.color)}">
              <div class="project-stripe"></div>
              <div class="project-head">
                <span class="project-emoji">${esc(a.icon)}</span>
                <span class="metric-badge">${esc(a.year)}</span>
              </div>
              <h3>${esc(a.title)}</h3>
              <div style="font-size:0.82rem; font-weight:700; color:#4f46e5;">${esc(a.issuer)}</div>
              <p>${esc(a.note)}</p>
            </article>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="recruiter-section-card">
        <div class="recruiter-section-head"><span>📬</span><h2>Contact &amp; Resume</h2></div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:12px;">
          <code style="font-family:'JetBrains Mono',monospace; background:#f1f5f9; border:2px solid var(--ink); padding:8px 12px; border-radius:10px;">${esc(p.email)}</code>
          <button class="pop-btn" id="recruiterCopyBtn">Copy Email</button>
          <button class="pop-btn green" id="recruiterResumeBtn">📄 Print / Save Resume</button>
          ${socialEntries.map((s) => `<a class="action-link" style="flex:0 0 auto; padding:9px 14px;" href="${esc(p.socials[s.key])}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("")}
        </div>
      </div>
    `;

    document.getElementById("recruiterCopyBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(p.email);
      } catch {
        // Ignore clipboard errors
      }
      spawnConfetti();
      showToast(`Copied ${p.email}!`);
    });
    document.getElementById("recruiterResumeBtn").addEventListener("click", openPrintableResume);
  }

  document.getElementById("soundBtn").addEventListener("click", (e) => {
    soundEnabled = !soundEnabled;
    e.currentTarget.setAttribute("aria-pressed", String(soundEnabled));
    document.getElementById("soundIcon").textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) playTone(600, 0.08, "sine", 0.05);
    showToast(soundEnabled ? "Studio sound effects ON" : "Studio sound effects muted");
  });

  // ================= SECTION NAVIGATION =================
  function openSection(sectionId) {
    const meta = SECTION_META.find((s) => s.id === sectionId);
    if (!meta) return;
    activeSectionId = sectionId;

    modalIcon.textContent = meta.icon;
    modalKicker.textContent = meta.kicker;
    modalTitle.textContent = meta.title;
    modalTopbar.style.background = meta.headerBg;

    renderSectionBody(sectionId);
    modalBackdrop.hidden = false;
    playOpenChime();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    activeSectionId = null;
  }

  function stepSection(dir) {
    const idx = SECTION_META.findIndex((s) => s.id === activeSectionId);
    const nextIdx = (idx + dir + SECTION_META.length) % SECTION_META.length;
    openSection(SECTION_META[nextIdx].id);
  }

  document.querySelectorAll("[data-section]").forEach((el) => {
    el.addEventListener("mouseenter", () => playTone(660, 0.035, "sine", 0.02));
    el.addEventListener("click", () => openSection(el.dataset.section));
  });

  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("prevSectionBtn").addEventListener("click", () => stepSection(-1));
  document.getElementById("nextSectionBtn").addEventListener("click", () => stepSection(1));
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (e.key === "Escape") {
      if (!customizerBackdrop.hidden) customizerBackdrop.hidden = true;
      else if (!modalBackdrop.hidden) closeModal();
      return;
    }
    if (!modalBackdrop.hidden) {
      if (e.key === "ArrowLeft") stepSection(-1);
      if (e.key === "ArrowRight") stepSection(1);
    }
    const num = Number(e.key);
    if (num >= 1 && num <= SECTION_META.length) {
      openSection(SECTION_META[num - 1].id);
    }
  });

  // ================= ESCAPE HTML HELPER =================
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ================= RENDER SECTIONS =================
  function renderSectionBody(sectionId) {
    if (sectionId === "projects") renderProjects();
    else if (sectionId === "skills") renderSkills();
    else if (sectionId === "about") renderAbout();
    else if (sectionId === "ailab") renderAiLab();
    else if (sectionId === "achievements") renderAchievements();
    else if (sectionId === "contact") renderContact();
  }

  // 1. PROJECTS
  function renderProjects() {
    const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
    const filtered =
      activeProjectFilter === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === activeProjectFilter);

    modalBody.innerHTML = `
      <div class="filter-bar">
        ${categories
          .map(
            (cat) =>
              `<button class="pill-btn ${cat === activeProjectFilter ? "active" : ""}" data-cat="${esc(cat)}">${esc(cat)}</button>`
          )
          .join("")}
      </div>
      <div class="projects-grid">
        ${filtered
          .map(
            (p) => `
          <article class="project-card" style="--card-accent: ${esc(p.color)}">
            <div class="project-stripe"></div>
            <div class="project-head">
              <span class="project-emoji">${esc(p.emoji)}</span>
              <span class="metric-badge">${esc(p.metric)}</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <div class="arch-box"><strong>Architecture:</strong> ${esc(p.architecture)}</div>
            <div class="tag-row">
              ${p.tags.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("")}
            </div>
            <div class="project-links">
              ${p.github ? `<a class="action-link ${p.demo ? "" : "primary"}" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
              ${p.demo ? `<a class="action-link primary" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo ✨</a>` : ""}
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;

    modalBody.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectFilter = btn.dataset.cat;
        playTone(540, 0.05);
        renderProjects();
      });
    });
  }

  // 2. SKILLS
  function renderSkills() {
    const groups = Object.entries(data.skills);
    modalBody.innerHTML = `
      <div class="about-hero" style="background: linear-gradient(135deg, #ede9fe, #e0f2fe);">
        <p style="margin-bottom: 0;">
          <strong>Core AI/ML Toolkit:</strong> Hands-on across end-to-end ML pipelines in Python &amp; Scikit-learn, RAG systems with ChromaDB &amp; embeddings, and deployment via FastAPI, Streamlit &amp; Django.
        </p>
      </div>
      ${groups
        .map(
          ([groupName, items]) => `
        <div class="skills-group">
          <h3>${esc(groupName)}</h3>
          <div class="skill-chip-grid">
            ${items
              .map(
                (s) => `
              <span class="skill-chip">
                <span class="skill-chip-dot" style="background: ${esc(s.color)};"></span>
                <span>${esc(s.name)}</span>
              </span>
            `
              )
              .join("")}
          </div>
        </div>
      `
        )
        .join("")}
    `;
  }

  // 3. ABOUT ME & TIMELINE
  function renderAbout() {
    const p = data.profile;
    modalBody.innerHTML = `
      <div class="about-hero">
        <p>${esc(p.aboutStory)}</p>
        <div class="stats-grid">
          ${p.highlights
            .map(
              (h) => `
            <div class="stat-card">
              <strong>${esc(h.value)}</strong>
              <span>${esc(h.label)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div>
        <h3 style="font-family:'Space Grotesk',sans-serif; margin-bottom:10px;">Currently Exploring 🔭</h3>
        <div class="tag-row">
          ${p.currentlyExploring
            .map((topic) => `<span class="pill-btn" style="cursor:default;">⚡ ${esc(topic)}</span>`)
            .join("")}
        </div>
      </div>

      <div>
        <h3 style="font-family:'Space Grotesk',sans-serif; margin-bottom:10px;">Education &amp; Experience Timeline 🎓</h3>
        <div class="timeline-list">
          ${data.educationAndExperience
            .map(
              (item) => `
            <div class="timeline-card" style="--accent: ${esc(item.color)}">
              <div class="timeline-meta">
                <span class="timeline-period">${esc(item.period)}</span>
                <span class="timeline-badge">${esc(item.badge)}</span>
              </div>
              <h4 style="font-family:'Space Grotesk',sans-serif; margin-bottom:2px;">${esc(item.title)}</h4>
              <div style="font-size:0.84rem; font-weight:700; color:#4f46e5; margin-bottom:6px;">${esc(item.org)}</div>
              <p style="font-size:0.86rem; line-height:1.45; color:var(--ink-soft);">${esc(item.details)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  // 4. PLAYABLE AI MINI-LAB
  function renderAiLab() {
    modalBody.innerHTML = `
      <div class="filter-bar">
        <button class="pill-btn ${activeLabTab === "knn" ? "active" : ""}" data-lab="knn">
          🎨 2D Decision Boundary Lab (k-NN)
        </button>
        <button class="pill-btn ${activeLabTab === "ttt" ? "active" : ""}" data-lab="ttt">
          🤖 Minimax Tic-Tac-Toe AI
        </button>
      </div>
      <div id="labStage"></div>
    `;

    modalBody.querySelectorAll("[data-lab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLabTab = btn.dataset.lab;
        playTone(580, 0.05);
        renderAiLab();
      });
    });

    if (activeLabTab === "knn") mountKnnPlayground();
    else mountTicTacToeAi();
  }

  function mountKnnPlayground() {
    const stage = document.getElementById("labStage");
    let activeClass = 0; // 0: Coral, 1: Blue
    let kValue = 3;
    let points = [
      { x: 0.22, y: 0.28, c: 0 },
      { x: 0.3, y: 0.36, c: 0 },
      { x: 0.18, y: 0.48, c: 0 },
      { x: 0.72, y: 0.7, c: 1 },
      { x: 0.78, y: 0.56, c: 1 },
      { x: 0.62, y: 0.78, c: 1 }
    ];

    stage.innerHTML = `
      <div class="lab-panel">
        <p style="font-size:0.88rem; color:var(--ink-soft);">
          Click anywhere on the 2D feature space to drop training samples! Watch the <strong>k-Nearest Neighbors</strong> classifier repaint the live decision boundary.
        </p>
        <div class="knn-canvas-wrap">
          <canvas id="knnCanvas" width="360" height="270"></canvas>
          <div class="lab-info-box" style="flex:1; min-width:210px;">
            <div class="filter-bar">
              <button class="pill-btn active" id="class0Btn" style="background:#ffd6d6;">🔴 Class A (Coral)</button>
              <button class="pill-btn" id="class1Btn" style="background:#d0ebff;">🔵 Class B (Blue)</button>
            </div>
            <div class="field-group">
              <label for="kSlider">Neighbors K = <strong id="kValText">3</strong></label>
              <input id="kSlider" type="range" min="1" max="7" step="2" value="3" />
            </div>
            <div style="font-size:0.82rem; color:var(--ink-soft);">
              Total points: <strong id="ptCount">${points.length}</strong>
            </div>
            <button class="pop-btn secondary" id="clearKnnBtn">Reset Sample Points</button>
          </div>
        </div>
      </div>
    `;

    const canvas = document.getElementById("knnCanvas");
    const ctx = canvas.getContext("2d");

    function drawKnn() {
      const w = canvas.width;
      const h = canvas.height;
      const step = 6;

      for (let py = 0; py < h; py += step) {
        for (let px = 0; px < w; px += step) {
          const nx = px / w;
          const ny = py / h;
          const dists = points.map((pt) => ({
            d: (pt.x - nx) ** 2 + (pt.y - ny) ** 2,
            c: pt.c
          }));
          dists.sort((a, b) => a.d - b.d);
          const topK = dists.slice(0, Math.min(kValue, dists.length));
          const sum = topK.reduce((acc, item) => acc + (item.c === 1 ? 1 : -1), 0);
          ctx.fillStyle = sum > 0 ? "rgba(77, 150, 255, 0.26)" : "rgba(255, 107, 107, 0.26)";
          ctx.fillRect(px, py, step, step);
        }
      }

      for (const pt of points) {
        ctx.beginPath();
        ctx.arc(pt.x * w, pt.y * h, 7, 0, Math.PI * 2);
        ctx.fillStyle = pt.c === 0 ? "#FF6B6B" : "#4D96FF";
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#18181b";
        ctx.stroke();
      }
      document.getElementById("ptCount").textContent = points.length;
    }

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      points.push({ x, y, c: activeClass });
      playTone(activeClass === 0 ? 520 : 660, 0.05);
      drawKnn();
    });

    const c0 = document.getElementById("class0Btn");
    const c1 = document.getElementById("class1Btn");
    c0.addEventListener("click", () => {
      activeClass = 0;
      c0.classList.add("active");
      c1.classList.remove("active");
    });
    c1.addEventListener("click", () => {
      activeClass = 1;
      c1.classList.add("active");
      c0.classList.remove("active");
    });

    document.getElementById("kSlider").addEventListener("input", (e) => {
      kValue = Number(e.target.value);
      document.getElementById("kValText").textContent = kValue;
      drawKnn();
    });

    document.getElementById("clearKnnBtn").addEventListener("click", () => {
      points = [
        { x: 0.24, y: 0.3, c: 0 },
        { x: 0.74, y: 0.68, c: 1 }
      ];
      drawKnn();
    });

    drawKnn();
  }

  function mountTicTacToeAi() {
    const stage = document.getElementById("labStage");
    let board = Array(9).fill(null);
    let gameOver = false;
    let hardMode = true;
    let statesChecked = 0;
    let statusText = "Your turn! You are X (Coral).";

    const WINS = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    function getWinner(b) {
      for (const [a, c, d] of WINS) {
        if (b[a] && b[a] === b[c] && b[a] === b[d]) return { player: b[a], line: [a, c, d] };
      }
      if (b.every(Boolean)) return { player: "DRAW", line: [] };
      return null;
    }

    function minimax(b, depth, isMax) {
      statesChecked++;
      const res = getWinner(b);
      if (res) {
        if (res.player === "O") return 10 - depth;
        if (res.player === "X") return depth - 10;
        return 0;
      }
      let best = isMax ? -Infinity : Infinity;
      for (let i = 0; i < 9; i++) {
        if (!b[i]) {
          b[i] = isMax ? "O" : "X";
          const score = minimax(b, depth + 1, !isMax);
          b[i] = null;
          best = isMax ? Math.max(best, score) : Math.min(best, score);
        }
      }
      return best;
    }

    function aiMove() {
      statesChecked = 0;
      const empty = board.map((v, i) => (v ? -1 : i)).filter((i) => i !== -1);
      if (!empty.length) return;

      let chosen = empty[Math.floor(Math.random() * empty.length)];
      if (hardMode) {
        let bestScore = -Infinity;
        for (const idx of empty) {
          board[idx] = "O";
          const score = minimax(board, 0, false);
          board[idx] = null;
          if (score > bestScore) {
            bestScore = score;
            chosen = idx;
          }
        }
      }
      board[chosen] = "O";
    }

    function renderTTT() {
      const winInfo = getWinner(board);
      const winLine = winInfo ? winInfo.line : [];

      stage.innerHTML = `
        <div class="lab-panel">
          <div class="ttt-wrap">
            <div class="ttt-board">
              ${board
                .map((cell, idx) => {
                  const cls = cell ? cell.toLowerCase() : "";
                  const isWin = winLine.includes(idx) ? "win" : "";
                  return `<button class="ttt-cell ${cls} ${isWin}" data-cell="${idx}" ${cell || gameOver ? "disabled" : ""}>${cell || ""}</button>`;
                })
                .join("")}
            </div>
            <div class="lab-info-box">
              <strong style="font-family:'Space Grotesk',sans-serif; font-size:1.06rem;">${esc(statusText)}</strong>
              <div style="font-family:'JetBrains Mono',monospace; font-size:0.78rem; background:#fff; border:2px solid var(--ink); border-radius:10px; padding:8px 10px;">
                Search tree states evaluated: <strong>${statesChecked}</strong>
              </div>
              <div class="filter-bar">
                <button class="pill-btn ${hardMode ? "active" : ""}" id="modeHardBtn">🧠 Minimax Unbeatable</button>
                <button class="pill-btn ${!hardMode ? "active" : ""}" id="modeEasyBtn">🎲 Chill Random</button>
              </div>
              <button class="pop-btn" id="resetTttBtn">Play Again</button>
            </div>
          </div>
        </div>
      `;

      stage.querySelectorAll("[data-cell]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.cell);
          if (board[i] || gameOver) return;
          board[i] = "X";
          playTone(540, 0.05);

          let res = getWinner(board);
          if (!res) {
            aiMove();
            res = getWinner(board);
          }

          if (res) {
            gameOver = true;
            if (res.player === "X") {
              statusText = "🎉 You beat the AI!";
              spawnConfetti();
            } else if (res.player === "O") {
              statusText = "🤖 AI wins this round!";
            } else {
              statusText = "🤝 Perfect Draw!";
            }
          } else {
            statusText = "Your turn! Pick a square.";
          }
          renderTTT();
        });
      });

      document.getElementById("modeHardBtn").addEventListener("click", () => {
        hardMode = true;
        board = Array(9).fill(null);
        gameOver = false;
        statesChecked = 0;
        statusText = "Minimax Genius active. Your turn!";
        renderTTT();
      });

      document.getElementById("modeEasyBtn").addEventListener("click", () => {
        hardMode = false;
        board = Array(9).fill(null);
        gameOver = false;
        statesChecked = 0;
        statusText = "Chill Random mode active. Your turn!";
        renderTTT();
      });

      document.getElementById("resetTttBtn").addEventListener("click", () => {
        board = Array(9).fill(null);
        gameOver = false;
        statesChecked = 0;
        statusText = "Fresh board! You are X.";
        renderTTT();
      });
    }

    renderTTT();
  }

  // 5. ACHIEVEMENTS & CERTIFICATIONS
  function renderAchievements() {
    modalBody.innerHTML = `
      <div class="projects-grid">
        ${data.achievements
          .map(
            (a) => `
          <article class="project-card" style="--card-accent: ${esc(a.color)}">
            <div class="project-stripe"></div>
            <div class="project-head">
              <span class="project-emoji">${esc(a.icon)}</span>
              <span class="metric-badge">${esc(a.year)}</span>
            </div>
            <h3>${esc(a.title)}</h3>
            <div style="font-size:0.82rem; font-weight:700; color:#4f46e5;">${esc(a.issuer)}</div>
            <p>${esc(a.note)}</p>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  // 6. CONTACT & RESUME
  function renderContact() {
    const p = data.profile;
    const socialEntries = [
      { key: "github", label: "GitHub ↗" },
      { key: "linkedin", label: "LinkedIn ↗" },
      { key: "kaggle", label: "Kaggle ↗" },
      { key: "huggingface", label: "HuggingFace ↗" }
    ].filter((item) => p.socials && p.socials[item.key]);

    modalBody.innerHTML = `
      <div class="contact-grid">
        <div class="contact-card">
          <h3 style="font-family:'Space Grotesk',sans-serif;">Let's Build Intelligent Products 🚀</h3>
          <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.5;">
            📍 ${esc(p.location)}<br/>
            ✅ ${esc(p.availability)}
          </p>
          <div style="background:#fff; border:2px solid var(--ink); border-radius:12px; padding:10px 12px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <code style="font-family:'JetBrains Mono',monospace; font-size:0.78rem; overflow:hidden; text-overflow:ellipsis;">${esc(p.email)}</code>
            <button class="pop-btn" id="copyEmailBtn" style="padding:6px 10px; font-size:0.76rem;">Copy</button>
          </div>
          <div class="social-grid">
            ${socialEntries
              .map(
                (s) =>
                  `<a class="action-link" href="${esc(p.socials[s.key])}" target="_blank" rel="noopener">${esc(s.label)}</a>`
              )
              .join("")}
          </div>
          <button class="pop-btn green" id="printResumeBtn">📄 Preview / Print Quick Resume</button>
        </div>

        <form class="form-card" id="contactForm">
          <h3 style="font-family:'Space Grotesk',sans-serif;">Send a Studio Ping ✉️</h3>
          <div class="field-group">
            <label for="cName">Your Name</label>
            <input id="cName" type="text" placeholder="Recruiter / Founder Name" required />
          </div>
          <div class="field-group">
            <label for="cEmail">Your Email</label>
            <input id="cEmail" type="email" placeholder="you@company.com" required />
          </div>
          <div class="field-group">
            <label for="cMsg">Message</label>
            <textarea id="cMsg" rows="3" placeholder="Hi! Loved your RAG project — let's chat about an AI/ML role..." required></textarea>
          </div>
          <button class="pop-btn blue" type="submit">Send Message via Mail App ↗</button>
        </form>
      </div>
    `;

    document.getElementById("copyEmailBtn").addEventListener("click", async (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      try {
        await navigator.clipboard.writeText(p.email);
      } catch {
        // Fallback ignored if clipboard blocked
      }
      spawnConfetti(rect.left + rect.width / 2, rect.top, 22);
      playOpenChime();
      showToast(`Copied ${p.email}!`);
    });

    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const sender = document.getElementById("cName").value.trim();
      const fromEmail = document.getElementById("cEmail").value.trim();
      const msg = document.getElementById("cMsg").value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${sender}`);
      const body = encodeURIComponent(`From: ${sender} (${fromEmail})\n\n${msg}`);
      showToast("Opening your email client...");
      spawnConfetti();
      window.location.href = `mailto:${p.email}?subject=${subject}&body=${body}`;
    });

    document.getElementById("printResumeBtn").addEventListener("click", openPrintableResume);
  }

  function openPrintableResume() {
    const p = data.profile;
    const win = window.open("", "_blank", "width=820,height=900");
    if (!win) {
      showToast("Allow pop-ups to preview printable resume.");
      return;
    }
    const skillSummary = Object.entries(data.skills)
      .map(([k, list]) => `<p><strong>${esc(k)}:</strong> ${list.map((s) => esc(s.name)).join(", ")}</p>`)
      .join("");
    const projSummary = data.projects
      .map(
        (pr) => `<li><strong>${esc(pr.title)}</strong> (${esc(pr.metric)}): ${esc(pr.summary)} <em>[${pr.tags.map(esc).join(", ")}]</em></li>`
      )
      .join("");
    const eduSummary = data.educationAndExperience
      .map(
        (ed) => `<li><strong>${esc(ed.title)}</strong> — ${esc(ed.org)} (${esc(ed.period)}, ${esc(ed.badge)})<br/>${esc(ed.details)}</li>`
      )
      .join("");

    win.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${esc(p.name)} — Resume</title>
        <style>
          body { font-family: system-ui, sans-serif; max-width: 760px; margin: 32px auto; color: #18181b; line-height: 1.48; padding: 0 20px; }
          h1 { margin: 0 0 4px; }
          .meta { color: #52525b; font-size: 14px; margin-bottom: 18px; }
          h2 { border-bottom: 2px solid #18181b; padding-bottom: 4px; margin-top: 20px; font-size: 16px; text-transform: uppercase; }
          ul { padding-left: 18px; }
          li { margin-bottom: 8px; }
          @media print { .no-print { display: none; } }
        </style>
      </head>
      <body>
        <button class="no-print" onclick="window.print()" style="padding:8px 14px; margin-bottom:16px; cursor:pointer;">🖨️ Print / Save as PDF</button>
        <h1>${esc(p.name)}</h1>
        <div class="meta">${esc(p.role)} · ${esc(p.location)} · ${esc(p.email)}</div>
        <p>${esc(p.aboutStory)}</p>
        <h2>Education &amp; Experience</h2>
        <ul>${eduSummary}</ul>
        <h2>Selected AI/ML Projects</h2>
        <ul>${projSummary}</ul>
        <h2>Technical Skills</h2>
        ${skillSummary}
      </body>
      </html>
    `);
    win.document.close();
  }

  // ================= LIVE PROFILE CUSTOMIZER =================
  function openCustomizer() {
    const p = data.profile;
    customizerBody.innerHTML = `
      <p style="font-size:0.88rem; color:var(--ink-soft);">
        Edit your info below to personalize this studio live! Changes save in your browser, and you can download an updated <code>profile-data.js</code> file to keep permanently.
      </p>
      <form id="customizerForm" style="display:grid; gap:12px;">
        <div class="contact-grid">
          <div class="field-group">
            <label for="fName">Your Full Name</label>
            <input id="fName" type="text" value="${esc(p.name)}" required />
          </div>
          <div class="field-group">
            <label for="fRole">Role Title</label>
            <input id="fRole" type="text" value="${esc(p.role)}" required />
          </div>
          <div class="field-group">
            <label for="fAvail">Availability Badge</label>
            <input id="fAvail" type="text" value="${esc(p.availability)}" />
          </div>
          <div class="field-group">
            <label for="fLoc">Location</label>
            <input id="fLoc" type="text" value="${esc(p.location)}" />
          </div>
          <div class="field-group">
            <label for="fEmail">Email</label>
            <input id="fEmail" type="email" value="${esc(p.email)}" />
          </div>
          <div class="field-group">
            <label for="fGithub">GitHub URL</label>
            <input id="fGithub" type="url" value="${esc(p.socials.github)}" />
          </div>
          <div class="field-group">
            <label for="fLinkedin">LinkedIn URL</label>
            <input id="fLinkedin" type="url" value="${esc(p.socials.linkedin)}" />
          </div>
          <div class="field-group">
            <label for="fKaggle">Kaggle URL</label>
            <input id="fKaggle" type="url" value="${esc(p.socials.kaggle)}" />
          </div>
        </div>
        <div class="field-group">
          <label for="fTagline">Hero Tagline</label>
          <input id="fTagline" type="text" value="${esc(p.tagline)}" />
        </div>
        <div class="field-group">
          <label for="fStory">About Me Story</label>
          <textarea id="fStory" rows="3">${esc(p.aboutStory)}</textarea>
        </div>
        <div class="filter-bar">
          <button class="pop-btn" type="submit">💾 Save &amp; Apply Live</button>
          <button class="pop-btn blue" type="button" id="downloadDataBtn">⬇️ Download profile-data.js</button>
          <button class="pop-btn secondary" type="button" id="resetDataBtn">↺ Reset to Default</button>
        </div>
      </form>
    `;

    document.getElementById("customizerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      applyCustomizerInputs();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      syncHeaderProfile();
      customizerBackdrop.hidden = true;
      spawnConfetti();
      playOpenChime();
      showToast("Studio personalized!");
    });

    document.getElementById("downloadDataBtn").addEventListener("click", () => {
      applyCustomizerInputs();
      const fileContent = `window.PORTFOLIO_DATA = ${JSON.stringify(data, null, 2)};\n`;
      const blob = new Blob([fileContent], { type: "application/javascript" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "profile-data.js";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Downloaded profile-data.js!");
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      data = clone(window.PORTFOLIO_DATA);
      syncHeaderProfile();
      openCustomizer();
      showToast("Reset to default template.");
    });

    customizerBackdrop.hidden = false;
  }

  function applyCustomizerInputs() {
    data.profile.name = document.getElementById("fName").value.trim() || data.profile.name;
    data.profile.role = document.getElementById("fRole").value.trim() || data.profile.role;
    data.profile.availability = document.getElementById("fAvail").value.trim();
    data.profile.location = document.getElementById("fLoc").value.trim();
    data.profile.email = document.getElementById("fEmail").value.trim();
    data.profile.tagline = document.getElementById("fTagline").value.trim();
    data.profile.aboutStory = document.getElementById("fStory").value.trim();
    data.profile.socials.github = document.getElementById("fGithub").value.trim();
    data.profile.socials.linkedin = document.getElementById("fLinkedin").value.trim();
    data.profile.socials.kaggle = document.getElementById("fKaggle").value.trim();
  }

  document.getElementById("customizeBtn").addEventListener("click", openCustomizer);
  document.getElementById("closeCustomizerBtn").addEventListener("click", () => {
    customizerBackdrop.hidden = true;
  });
  customizerBackdrop.addEventListener("click", (e) => {
    if (e.target === customizerBackdrop) customizerBackdrop.hidden = true;
  });

  // ================= INIT =================
  syncHeaderProfile();
})();
