// Portfolio interactivity — verified data only

const PROJECT_DETAILS = {
  whatsapp: {
    category: "01 · PYTHON & AUTOMATION",
    title: "Solvr Tech — WhatsApp Business Lead Automation Bot",
    summary:
      "An automated WhatsApp Business intake assistant that greets prospective clients, gathers website project requirements across English, Hindi, or Hinglish, asks for confirmation, and syncs structured lead records into Google Sheets and SQLite.",
    highlights: [
      "Built a FastAPI webhook server (GET/POST /webhook, POST /test-chat, GET /leads, GET /health) with X-Hub-Signature-256 verification.",
      "Created a custom Google Apps Script webhook (doPost) with frozen bold headers and optional shared-secret auth to append 20 standardised fields per lead.",
      "Designed a relational SQLite database (sessions, processed_messages, messages, leads) handling webhook deduplication, JSON storage, and ad-hoc retrieval.",
      "Included optional SMTP HTML/plain-text email notifications, local JSON lead backups, a terminal chat simulator (simulate.py), and Docker/Render deployment configs."
    ],
    chips: [
      "Python",
      "FastAPI",
      "SQL (SQLite)",
      "Google Sheets",
      "Google Apps Script (JavaScript)",
      "Gemini Interactions API",
      "Meta WhatsApp Cloud API",
      "Docker"
    ],
    files: [
      "app.py",
      "bot.py",
      "store.py",
      "notifier.py",
      "google_sheets_script.gs",
      "simulate.py",
      "requirements.txt",
      "Dockerfile",
      "render.yaml",
      "DEPLOY.md"
    ],
    url: "https://github.com/Vikashk19/WhatsApp-automation"
  },
  superstore: {
    category: "02 · BUSINESS INTELLIGENCE",
    title: "Global Superstore Analysis",
    summary:
      "A Microsoft Power BI business intelligence project analysing multinational retail performance across North America, EMEA, and APAC for office supplies, furniture, and technology.",
    highlights: [
      "Built an interactive Power BI dashboard (.pbix) tracking sales, profit, and customer trends across regions, product categories, and time periods.",
      "Analysed raw multinational retail records (.xls) to identify drivers behind top-line growth and bottom-line profitability.",
      "Summarised key findings and strategic takeaways in an executive overview presentation deck (.pptx)."
    ],
    chips: ["Microsoft Power BI", "Excel (.xls)", "PowerPoint (.pptx)", "KPI Reporting", "Regional Analysis"],
    files: [
      "Global Superstore analysis.pbix",
      "Global Superstore (Raw data).xls",
      "Overview Global Superstor.pptx",
      "README.md"
    ],
    url: "https://github.com/Vikashk19/Global-Superstore-analysis"
  },
  dhl: {
    category: "03 · EXPLORATORY DATA ANALYSIS",
    title: "DHL U.S. Facility Network Analysis",
    summary:
      "A Jupyter Notebook exploratory analysis examining DHL's U.S. network of 24,000+ facilities—covering Depots, Stations, and last-mile Pickup Points—to evaluate network coverage and operational patterns.",
    highlights: [
      "Audited missing values and summarised facility counts by MATCH_STATUS, state, MSA, and cross-tabulated LOCATION_TY within PLACEMENT.",
      "Merged external U.S. state population data to calculate facilities per million residents (fac_per_million) for fair regional comparison.",
      "Computed inactive-facility rates per state, parsed LAST_PICKUP dates for monthly and weekday volume trends, and segmented 30/60/90-day dormancy."
    ],
    chips: ["Python", "Jupyter Notebook", "pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"],
    files: ["DHL_analysis.ipynb", "DHL_Facilities data.csv", "README.md"],
    url: "https://github.com/Vikashk19/DHL-faculty-Analysis-"
  },
  streaming: {
    category: "04 · SPREADSHEET ANALYTICS",
    title: "Streaming Service Analysis",
    summary:
      "A spreadsheet-driven study analysing user engagement and platform performance from streaming-service CSV data, delivered alongside a structured insights presentation.",
    highlights: [
      "Analysed user engagement and platform functionality metrics inside Microsoft Excel (.xlsx) from raw CSV source data.",
      "Organised findings, trends, and visual summaries into a concise PowerPoint presentation (.pptx) for stakeholder review."
    ],
    chips: ["Microsoft Excel (.xlsx)", "CSV Data Analysis", "PowerPoint (.pptx)", "Engagement Metrics"],
    files: [
      "Streaming service analysis.xlsx",
      "streaming_service_data.csv",
      "Streaming service presentation.pptx",
      "README.md"
    ],
    url: "https://github.com/Vikashk19/Streaming-Service-analysis"
  }
};

// Theme toggle with localStorage persistence
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("vk_theme");
if (savedTheme === "dark" || savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("vk_theme", next);
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle.addEventListener("click", () => {
  const isHidden = mobileNav.hasAttribute("hidden");
  if (isHidden) {
    mobileNav.removeAttribute("hidden");
    menuToggle.setAttribute("aria-expanded", "true");
  } else {
    mobileNav.setAttribute("hidden", "");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.setAttribute("hidden", "");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectsGrid = document.querySelector(".projects-grid");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    projectsGrid.classList.toggle("is-filtered", filter !== "all");

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
      card.classList.remove("is-entering");
    });

    // Stagger visible cards smoothly on filter switch
    let visibleIndex = 0;
    projectCards.forEach((card) => {
      if (!card.classList.contains("is-hidden")) {
        void card.offsetWidth; // restart keyframe animation
        card.style.setProperty("--enter-delay", `${visibleIndex * 80}ms`);
        card.classList.add("is-entering", "is-visible");
        visibleIndex++;
      }
    });
  });
});

// Case study modal
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalDoneBtn = document.getElementById("modalDoneBtn");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalHighlights = document.getElementById("modalHighlights");
const modalChips = document.getElementById("modalChips");
const modalFiles = document.getElementById("modalFiles");
const modalRepoLink = document.getElementById("modalRepoLink");

function openModal(key) {
  const data = PROJECT_DETAILS[key];
  if (!data) return;

  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;
  modalSummary.textContent = data.summary;

  modalHighlights.innerHTML = "";
  data.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalHighlights.appendChild(li);
  });

  modalChips.innerHTML = "";
  data.chips.forEach((chip) => {
    const span = document.createElement("span");
    span.className = "chip";
    span.textContent = chip;
    modalChips.appendChild(span);
  });

  modalFiles.innerHTML = "";
  data.files.forEach((file) => {
    const span = document.createElement("span");
    span.className = "file-pill";
    span.textContent = file;
    modalFiles.appendChild(span);
  });

  modalRepoLink.href = data.url;
  modal.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.setAttribute("hidden", "");
  document.body.style.overflow = "";
}

document.querySelectorAll(".open-modal").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.project));
});

modalClose.addEventListener("click", closeModal);
modalDoneBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hasAttribute("hidden")) closeModal();
});

// Copy email with toast feedback
const copyEmailBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.removeAttribute("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.setAttribute("hidden", ""), 2200);
}

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast("Email copied to clipboard");
  } catch {
    showToast(email);
  }
});

// Staggered Reveal Choreography (load + scroll)
(function initStaggeredReveal() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Assign staggered delays to child elements inside hero & key cards
  const heroCopy = document.querySelector(".hero-copy");
  if (heroCopy) {
    Array.from(heroCopy.children).forEach((child, i) => {
      child.classList.add("stagger-item");
      child.style.setProperty("--item-delay", `${i * 85}ms`);
    });
  }

  document.querySelectorAll(".hero-card .metric-tile").forEach((tile, i) => {
    tile.classList.add("stagger-item");
    tile.style.setProperty("--item-delay", `${240 + i * 70}ms`);
  });

  document.querySelectorAll(".featured-aside .aside-stat").forEach((stat, i) => {
    stat.classList.add("stagger-item");
    stat.style.setProperty("--item-delay", `${160 + i * 85}ms`);
  });

  document.querySelectorAll(".contact-actions > *").forEach((row, i) => {
    row.classList.add("stagger-item");
    row.style.setProperty("--item-delay", `${120 + i * 80}ms`);
  });

  // Assign group-level stagger across sibling .reveal elements inside each container
  const staggerGroups = [
    ".hero-grid",
    ".projects-grid",
    ".skills-grid",
    ".timeline",
    ".credentials-col"
  ];
  staggerGroups.forEach((selector) => {
    document.querySelectorAll(`${selector} > .reveal`).forEach((el, i) => {
      el.style.setProperty("--reveal-delay", `${i * 90}ms`);
    });
  });

  const revealEls = document.querySelectorAll(".reveal");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  // Trigger hero immediately on next paint so above-the-fold never waits
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll(".hero .reveal").forEach((el, i) => {
        el.style.setProperty("--reveal-delay", `${i * 110}ms`);
        el.classList.add("is-visible");
      });
    });
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => {
    if (!el.closest(".hero")) io.observe(el);
  });
})();

// Keep year fresh
document.getElementById("year").textContent = new Date().getFullYear();

/* =========================================================
   Native WebGL Hero — Interactive Data Contour Mesh
   Single accent (#1a7360) + pure neutrals, zero dependencies
   ========================================================= */
(function initWebGLHero() {
  const hero = document.getElementById("hero");
  const canvas = document.getElementById("heroWebGL");
  if (!hero || !canvas) return;

  const gl =
    canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" }) ||
    canvas.getContext("experimental-webgl", { alpha: true, antialias: true });
  if (!gl) return; // Graceful fallback to clean solid neutral canvas

  const vsSource = `
    attribute vec2 aPos;
    uniform float uTime;
    uniform float uScroll;
    uniform vec2 uPointer;
    uniform float uAspect;
    varying float vHeight;
    varying float vEdge;
    varying float vDist;

    void main() {
      vec2 p = aPos;

      // Subtle layered topographic wave modulated by scroll progress
      float wave =
        sin(p.x * 2.8 + uTime * 0.55 + uScroll * 2.2) * 0.10 +
        cos(p.y * 3.1 - uTime * 0.42 + uScroll * 1.4) * 0.08 +
        sin((p.x * 1.6 - p.y * 1.9) + uTime * 0.35 - uScroll * 1.1) * 0.06;

      // Smooth pointer ripple elevation
      vec2 diff = p - uPointer;
      float d = length(vec2(diff.x * uAspect * 0.65, diff.y));
      float ripple = exp(-d * d * 4.5) * 0.24 * cos(d * 8.0 - uTime * 2.2);

      float h = wave + ripple;
      vHeight = clamp((h + 0.24) / 0.52, 0.0, 1.0);
      vDist = d;

      // Gentle perspective tilt spanning cleanly across the full hero width
      float tiltY = p.y * (0.78 - uScroll * 0.14) + h * 1.05 - 0.06 - uScroll * 0.16;
      float perspective = 1.0 / (1.42 - p.y * 0.45);
      vec2 screen = vec2(p.x * 1.42 * perspective, tiltY * perspective * 1.18);

      // Soft horizontal & vertical edge fade
      float edgeX = 1.0 - smoothstep(0.76, 1.06, abs(aPos.x));
      float edgeY = 1.0 - smoothstep(0.68, 1.04, abs(aPos.y));
      vEdge = edgeX * edgeY;

      gl_Position = vec4(screen, 0.0, 1.0);
      gl_PointSize = (3.0 + vHeight * 3.8) * (1.0 - smoothstep(0.0, 1.25, d) * 0.2);
    }
  `;

  const fsLineSource = `
    precision mediump float;
    uniform vec3 uAccent;
    uniform vec3 uNeutral;
    uniform float uIsDark;
    varying float vHeight;
    varying float vEdge;
    varying float vDist;

    void main() {
      float accentMix = smoothstep(0.28, 0.9, vHeight) * 0.9 + exp(-vDist * vDist * 4.5) * 0.6;
      vec3 col = mix(uNeutral, uAccent, clamp(accentMix, 0.0, 1.0));
      float baseAlpha = uIsDark > 0.5 ? 0.34 : 0.24;
      float alpha = (baseAlpha + vHeight * 0.28) * vEdge;
      gl_FragColor = vec4(col, alpha);
    }
  `;

  const fsPointSource = `
    precision mediump float;
    uniform vec3 uAccent;
    uniform vec3 uNeutral;
    uniform float uIsDark;
    varying float vHeight;
    varying float vEdge;
    varying float vDist;

    void main() {
      vec2 c = gl_PointCoord - vec2(0.5);
      float r = length(c);
      if (r > 0.5) discard;
      float soft = smoothstep(0.5, 0.08, r);
      float accentMix = smoothstep(0.28, 0.85, vHeight) + exp(-vDist * vDist * 6.0) * 0.6;
      vec3 col = mix(uNeutral, uAccent, clamp(accentMix, 0.0, 1.0));
      float baseAlpha = uIsDark > 0.5 ? 0.68 : 0.58;
      gl_FragColor = vec4(col, soft * (baseAlpha + vHeight * 0.32) * vEdge);
    }
  `;

  function compile(type, src) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
    return shader;
  }

  function createProgram(vsSrc, fsSrc) {
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    return prog;
  }

  const lineProg = createProgram(vsSource, fsLineSource);
  const pointProg = createProgram(vsSource, fsPointSource);
  if (!lineProg || !pointProg) return;

  // Build vertex grid (52 x 26 nodes)
  const cols = 52;
  const rows = 26;
  const verts = [];
  const lineIndices = [];

  for (let r = 0; r < rows; r++) {
    const y = (r / (rows - 1)) * 2.0 - 1.0;
    for (let c = 0; c < cols; c++) {
      const x = (c / (cols - 1)) * 2.1 - 1.05;
      verts.push(x, y);
      const idx = r * cols + c;
      if (c < cols - 1) lineIndices.push(idx, idx + 1);
      if (r < rows - 1) lineIndices.push(idx, idx + cols);
    }
  }

  const posBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);

  const indexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(lineIndices), gl.STATIC_DRAW);

  const accentColor = [26 / 255, 115 / 255, 96 / 255]; // #1a7360 single accent

  function getUniforms(prog) {
    return {
      aPos: gl.getAttribLocation(prog, "aPos"),
      uTime: gl.getUniformLocation(prog, "uTime"),
      uScroll: gl.getUniformLocation(prog, "uScroll"),
      uPointer: gl.getUniformLocation(prog, "uPointer"),
      uAspect: gl.getUniformLocation(prog, "uAspect"),
      uAccent: gl.getUniformLocation(prog, "uAccent"),
      uNeutral: gl.getUniformLocation(prog, "uNeutral"),
      uIsDark: gl.getUniformLocation(prog, "uIsDark")
    };
  }

  const lineU = getUniforms(lineProg);
  const pointU = getUniforms(pointProg);

  let width = 1;
  let height = 1;
  let pointerX = 0.25;
  let pointerY = 0.05;
  let targetX = 0.25;
  let targetY = 0.05;
  let isVisible = true;
  let rafId = null;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = hero.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  resize();
  window.addEventListener("resize", resize);

  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width) * 2.0 - 1.0;
    targetY = -(((e.clientY - rect.top) / rect.height) * 2.0 - 1.0);
  });

  hero.addEventListener("pointerleave", () => {
    targetX = 0.25;
    targetY = 0.05;
  });

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  function renderFrame(timeSec) {
    pointerX += (targetX - pointerX) * 0.05;
    pointerY += (targetY - pointerY) * 0.05;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const neutralColor = isDark ? [0.63, 0.65, 0.69] : [0.32, 0.35, 0.38];
    const aspect = width / height;
    const heroScroll = Math.min(1, Math.max(0, window.scrollY / Math.max(1, height)));

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);

    // Pass 1: Connected hairline contour mesh
    gl.useProgram(lineProg);
    gl.enableVertexAttribArray(lineU.aPos);
    gl.vertexAttribPointer(lineU.aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1f(lineU.uTime, timeSec);
    gl.uniform1f(lineU.uScroll, heroScroll);
    gl.uniform2f(lineU.uPointer, pointerX, pointerY);
    gl.uniform1f(lineU.uAspect, aspect);
    gl.uniform3fv(lineU.uAccent, accentColor);
    gl.uniform3fv(lineU.uNeutral, neutralColor);
    gl.uniform1f(lineU.uIsDark, isDark ? 1.0 : 0.0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.drawElements(gl.LINES, lineIndices.length, gl.UNSIGNED_SHORT, 0);

    // Pass 2: Subtle glowing data vertices
    gl.useProgram(pointProg);
    gl.enableVertexAttribArray(pointU.aPos);
    gl.vertexAttribPointer(pointU.aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1f(pointU.uTime, timeSec);
    gl.uniform1f(pointU.uScroll, heroScroll);
    gl.uniform2f(pointU.uPointer, pointerX, pointerY);
    gl.uniform1f(pointU.uAspect, aspect);
    gl.uniform3fv(pointU.uAccent, accentColor);
    gl.uniform3fv(pointU.uNeutral, neutralColor);
    gl.uniform1f(pointU.uIsDark, isDark ? 1.0 : 0.0);
    gl.drawArrays(gl.POINTS, 0, cols * rows);
  }

  const start = performance.now();
  function tick(now) {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }
    renderFrame((now - start) * 0.001);
    rafId = requestAnimationFrame(tick);
  }

  if (prefersReducedMotion) {
    renderFrame(1.4);
  } else {
    rafId = requestAnimationFrame(tick);
  }

  // Re-render smoothly when theme changes while reduced-motion is on
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      if (prefersReducedMotion) renderFrame(1.4);
    });
  }

  // Pause WebGL loop when hero scrolls out of view or tab is hidden
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const heroIO = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId && !document.hidden) {
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    heroIO.observe(hero);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isVisible && !rafId && !prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }
  });
})();

/* =========================================================
   Scroll-Linked Motion — GPU-composited transform & opacity
   Progress rail, hero parallax, timeline fill, card glide
   ========================================================= */
(function initScrollLinkedMotion() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scrollProgress");
  const hero = document.getElementById("hero");
  const heroCopy = document.querySelector(".hero-copy");
  const heroCard = document.querySelector(".hero-card");
  const heroCanvas = document.getElementById("heroWebGL");
  const featuredAside = document.querySelector(".featured-aside");
  const timeline = document.querySelector(".timeline");

  if (prefersReduced) {
    window.addEventListener(
      "scroll",
      () => {
        if (navbar) navbar.classList.toggle("is-scrolled", window.scrollY > 24);
      },
      { passive: true }
    );
    return;
  }

  let ticking = false;

  function update() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const vh = window.innerHeight || 1;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const pageProgress = Math.min(1, Math.max(0, scrollY / maxScroll));

    // 1. Navbar subtle elevation & reading progress bar
    if (navbar) navbar.classList.toggle("is-scrolled", scrollY > 24);
    if (progressBar) progressBar.style.transform = `scaleX(${pageProgress.toFixed(4)})`;

    // 2. Hero layered parallax & gentle depth fade (desktop/tablet widths)
    if (hero) {
      const heroH = Math.max(1, hero.offsetHeight);
      if (scrollY <= heroH + 120) {
        const hp = Math.min(1, Math.max(0, scrollY / heroH));
        const copyShift = window.innerWidth > 720 ? -scrollY * 0.14 : -scrollY * 0.06;
        const cardShift = window.innerWidth > 720 ? -scrollY * 0.24 : -scrollY * 0.09;
        const canvasShift = scrollY * 0.2;

        if (heroCopy && heroCopy.classList.contains("is-visible")) {
          heroCopy.style.transform = `translate3d(0, ${copyShift.toFixed(1)}px, 0)`;
          heroCopy.style.opacity = `${Math.max(0.25, 1 - hp * 0.65).toFixed(3)}`;
        }
        if (heroCard && heroCard.classList.contains("is-visible")) {
          heroCard.style.transform = `translate3d(0, ${cardShift.toFixed(1)}px, 0)`;
        }
        if (heroCanvas) {
          heroCanvas.style.transform = `translate3d(0, ${canvasShift.toFixed(1)}px, 0)`;
        }
      }
    }

    // 3. Flagship KPI sidebar gentle opposing glide relative to viewport center
    if (featuredAside && window.innerWidth > 960) {
      const rect = featuredAside.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh; // -1..1
      const glide = Math.max(-18, Math.min(18, centerOffset * 28));
      featuredAside.style.transform = `translate3d(0, ${glide.toFixed(1)}px, 0)`;
    } else if (featuredAside) {
      featuredAside.style.transform = "";
    }

    // 4. Experience timeline live scroll-linked accent fill
    if (timeline) {
      const rect = timeline.getBoundingClientRect();
      const start = vh * 0.78;
      const filled = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, rect.height * 0.9)));
      timeline.style.setProperty("--tl-progress", filled.toFixed(4));
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
})();

/* =========================================================
   Micro-Interactions — Tactile, accessible, zero-dependency
   ========================================================= */
(function initMicroInteractions() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Theme toggle spin feedback
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      themeBtn.classList.remove("is-switching");
      void themeBtn.offsetWidth;
      themeBtn.classList.add("is-switching");
      setTimeout(() => themeBtn.classList.remove("is-switching"), 380);
    });
  }

  // 2. Copy email button temporary "Copied ✓" state
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    let resetTimer;
    copyBtn.addEventListener("click", () => {
      copyBtn.textContent = "Copied ✓";
      copyBtn.classList.add("is-copied");
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("is-copied");
      }, 1800);
    });
  }

  // 3. Active navbar link spy (scrolls highlight smoothly between sections)
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  if (prefersReduced) return;

  // 4. Subtle pointer-tracked card spotlight (--mx / --my)
  const isTouch = window.matchMedia && window.matchMedia("(hover: none)").matches;
  if (!isTouch) {
    document.querySelectorAll(".project-card, .skill-group, .cred-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    });

    // 5. Gentle magnetic pull on primary CTAs (max ±4px)
    document.querySelectorAll(".hero-cta .btn-primary, .contact-buttons .btn-primary").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${Math.max(-5, Math.min(5, x)).toFixed(1)}px, ${Math.max(-4, Math.min(4, y)).toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // 6. Crisp count-up on verified numeric hero stats (exact final values preserved)
  function animateCount(el, target, suffix, formatComma, duration = 900) {
    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out
      const val = Math.round(eased * target);
      el.textContent = (formatComma ? val.toLocaleString("en-US") : String(val)) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const leadNum = document.querySelector(".lead-num");
  if (leadNum) animateCount(leadNum, 24000, "+", true, 1050);

  const metricNums = document.querySelectorAll(".hero-card .metric-num");
  metricNums.forEach((el) => {
    const txt = el.textContent.trim();
    if (txt === "20") animateCount(el, 20, "", false, 750);
    else if (txt === "4") animateCount(el, 4, "", false, 650);
  });
})();
