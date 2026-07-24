// ═══════════════════════════════════════════════════════════════════════════
// PIXEL ENTRY ANIMATION — multi-depth tiles scatter in as page loads
// Three layers run independently: back (big, blurred, slow), mid (normal),
// front (small, crisp, fast) — so the dissolve has real depth instead of
// one flat grid arriving in lockstep.
// ═══════════════════════════════════════════════════════════════════════════
(function () {
  const overlay = document.getElementById("pixel-entry-overlay");
  if (!overlay) return;

  // [layer class, cols, rows, move-duration, fade-duration, max stagger ms]
  const LAYER_CONFIGS = [
    { cls: "ep-layer-back",  cols: 8,  rows: 6,  move: 0.65, fade: 0.5, stagger: 520 },
    { cls: "ep-layer-mid",   cols: 16, rows: 11, move: 0.50, fade: 0.4, stagger: 420 },
    { cls: "ep-layer-front", cols: 28, rows: 18, move: 0.35, fade: 0.3, stagger: 340 },
  ];

  const allTileGroups = [];

  LAYER_CONFIGS.forEach(cfg => {
    const layer = document.createElement("div");
    layer.className = "ep-layer " + cfg.cls;
    overlay.appendChild(layer);

    const tiles = [];
    const cw = 100 / cfg.cols, ch = 100 / cfg.rows;

    for (let r = 0; r < cfg.rows; r++) {
      for (let c = 0; c < cfg.cols; c++) {
        const t = document.createElement("div");
        t.className = "ep-tile";
        t.style.left   = (c * cw) + "%";
        t.style.top    = (r * ch) + "%";
        t.style.width  = cw + "%";
        t.style.height = ch + "%";
        t.style.setProperty("--rot", ((Math.random() - 0.5) * 90) + "deg");
        t.style.setProperty("--ep-move", cfg.move + "s");
        t.style.setProperty("--ep-fade", cfg.fade + "s");
        layer.appendChild(t);
        tiles.push({ el: t, col: c, row: r });
      }
    }

    allTileGroups.push({ tiles, cfg });
  });

  let maxTotalDelay = 0;

  requestAnimationFrame(() => {
    allTileGroups.forEach(({ tiles, cfg }) => {
      const cx = cfg.cols / 2, cy = cfg.rows / 2;
      const maxDist = Math.sqrt(cx * cx + cy * cy);

      tiles.forEach(({ el, col, row }) => {
        const dist = Math.sqrt((col - cx) ** 2 + (row - cy) ** 2);
        const delay = (1 - dist / maxDist) * cfg.stagger + Math.random() * 60;
        maxTotalDelay = Math.max(maxTotalDelay, delay);
        setTimeout(() => el.classList.add("arrive"), delay);
      });
    });

    // After all layers' tiles arrive, dissolve overlay out
    setTimeout(() => {
      overlay.style.transition = "opacity 0.5s ease";
      overlay.style.opacity = "0";
      setTimeout(() => overlay.remove(), 500);
    }, maxTotalDelay + 250);
  });
})();

// ═══════════════════════════════════════════════════════════════════════════
// FLOATING PARTICLES
// ═══════════════════════════════════════════════════════════════════════════
(function () {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const PARTICLE_COUNT = 55;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.5 + 0.4,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25 - 0.08,
    alpha: Math.random() * 0.5 + 0.1,
    hue: Math.random() > 0.6 ? 200 : 220,  // neon-blue or regular blue
  }));

  // Small square "pixel" particles mixed in
  const pixelParticles = Array.from({ length: 18 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.floor(Math.random() * 3 + 1) * 2,
    vx: (Math.random() - 0.5) * 0.15,
    vy: (Math.random() - 0.5) * 0.15 - 0.05,
    alpha: Math.random() * 0.3 + 0.05,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const W = canvas.width, H = canvas.height;

    // Round glow particles
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -5) p.x = W + 5;
      if (p.x > W + 5) p.x = -5;
      if (p.y < -5) p.y = H + 5;
      if (p.y > H + 5) p.y = -5;

      ctx.beginPath();
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
      g.addColorStop(0, `hsla(${p.hue}, 90%, 70%, ${p.alpha})`);
      g.addColorStop(1, `hsla(${p.hue}, 90%, 70%, 0)`);
      ctx.fillStyle = g;
      ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
      ctx.fill();
    });

    // Pixel square particles
    pixelParticles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;

      ctx.fillStyle = `rgba(95, 212, 255, ${p.alpha})`;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    });

    requestAnimationFrame(draw);
  }

  draw();
})();

// ═══════════════════════════════════════════════════════════════════════════
// PARALLAX — mouse and scroll
// ═══════════════════════════════════════════════════════════════════════════
(function () {
  const layers = [
    { el: document.querySelector(".bg-layer-1"), factor: 0.008 },
    { el: document.querySelector(".bg-layer-2"), factor: 0.018 },
    { el: document.querySelector(".bg-layer-3"), factor: 0.028 },
  ];

  let mx = 0, my = 0;
  let cx = 0, cy = 0;

  document.addEventListener("mousemove", e => {
    mx = (e.clientX / window.innerWidth  - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  let scrollY = 0;
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  function tick() {
    cx += (mx - cx) * 0.04;
    cy += (my - cy) * 0.04;

    layers.forEach(({ el, factor }) => {
      if (!el) return;
      const tx = cx * factor * 60;
      const ty = cy * factor * 60 + scrollY * factor * 0.4;
      el.style.transform = `translate(${tx}px, ${ty}px)`;
    });

    requestAnimationFrame(tick);
  }

  tick();
})();

// ═══════════════════════════════════════════════════════════════════════════
// DRAGGABLE TICKER (fidget-spinner style)
// ═══════════════════════════════════════════════════════════════════════════
(function () {
  const wrap   = document.getElementById("tickerWrap");
  const ticker = document.getElementById("ticker");
  if (!ticker || !wrap) return;

  ticker.innerHTML += ticker.innerHTML;

  const autoSpeed = 0.4;
  let pos = 0, velocity = 0;
  let isDragging = false, dragMoved = false;
  let startX = 0, startPos = 0, lastX = 0, lastTime = 0;
  let idleTimer = null;
  const IDLE_DELAY = 900;
  let autoScrollActive = true;

  const halfWidth = () => ticker.scrollWidth / 2;

  function wrapPos() {
    const hw = halfWidth();
    if (hw <= 0) return;
    let wrapped = pos % hw;
    if (wrapped > 0) wrapped -= hw;
    pos = wrapped;
  }

  function render() { ticker.style.transform = "translate3d(" + pos + "px, 0, 0)"; }

  function wakeFromAuto() {
    autoScrollActive = false;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { autoScrollActive = true; }, IDLE_DELAY);
  }

  function getX(e) { return e.touches ? e.touches[0].clientX : e.clientX; }

  function onPointerDown(e) {
    isDragging = true; dragMoved = false; velocity = 0;
    wrap.classList.add("dragging");
    startX = lastX = getX(e); startPos = pos;
    lastTime = performance.now(); wakeFromAuto();
  }

  const FRICTION = 0.96, MAX_VELOCITY = 60, STOP_THRESHOLD = 0.03;

  function onPointerMove(e) {
    if (!isDragging) return;
    const x = getX(e);
    if (Math.abs(x - startX) > 2) dragMoved = true;
    pos = startPos + (x - startX);
    const now = performance.now(), dt = now - lastTime;
    if (dt > 0) {
      let v = ((x - lastX) / dt) * 16.7;
      v = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, v));
      velocity = v;
    }
    lastX = x; lastTime = now;
    wrapPos(); render();
    if (dragMoved) e.preventDefault();
  }

  function onPointerUp() {
    if (!isDragging) return;
    isDragging = false; wrap.classList.remove("dragging"); wakeFromAuto();
  }

  wrap.addEventListener("mousedown", onPointerDown);
  window.addEventListener("mousemove", onPointerMove);
  window.addEventListener("mouseup", onPointerUp);
  wrap.addEventListener("touchstart", onPointerDown, { passive: true });
  window.addEventListener("touchmove", onPointerMove, { passive: false });
  window.addEventListener("touchend", onPointerUp);
  wrap.addEventListener("click", e => { if (dragMoved) { e.preventDefault(); e.stopPropagation(); } });

  function tick() {
    if (!isDragging) {
      if (Math.abs(velocity) > STOP_THRESHOLD) {
        pos += velocity; velocity *= FRICTION; wrapPos(); render();
      } else {
        velocity = 0;
        if (autoScrollActive) { pos -= autoSpeed; wrapPos(); render(); }
      }
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();

// ═══════════════════════════════════════════════════════════════════════════
// BOOT-IN + HERO REVEALS
// ═══════════════════════════════════════════════════════════════════════════
document.body.classList.remove("boot-hidden");
document.body.classList.add("boot-visible");

setTimeout(() => {
  document.querySelector(".reveal-card")?.classList.add("revealed");
  document.querySelector(".reveal-text")?.classList.add("revealed");
}, 700); // slightly delayed to let pixel entry finish

// ═══════════════════════════════════════════════════════════════════════════
// INTERSECTION OBSERVER — scroll reveals
// ═══════════════════════════════════════════════════════════════════════════
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

revealEls.forEach(el => revealObserver.observe(el));

// Skill bar animation
const barFills = document.querySelectorAll(".bar-fill");
const barObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

barFills.forEach(bar => barObserver.observe(bar));

// Active nav highlight
const sections  = document.querySelectorAll("section[id]");
const navLinks  = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          link.style.color = link.getAttribute("href") === `#${id}` ? "var(--neon)" : "";
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => navObserver.observe(s));

// Add reveal class to animated items
document.querySelectorAll(".tl-item, .skill-category, .achieve-item").forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

// ═══════════════════════════════════════════════════════════════════════════
// CURSOR PIXEL TRAIL
// ═══════════════════════════════════════════════════════════════════════════
(function () {
  const trail = [];
  const MAX_TRAIL = 8;

  function createDot() {
    const d = document.createElement("div");
    d.style.cssText = [
      "position:fixed", "pointer-events:none", "z-index:7999",
      "width:4px", "height:4px",
      "background:rgba(95,212,255,0.7)",
      "border-radius:0",
      "transition:opacity 0.4s ease, transform 0.4s ease",
      "will-change:transform,opacity",
    ].join(";");
    document.body.appendChild(d);
    return d;
  }

  for (let i = 0; i < MAX_TRAIL; i++) {
    trail.push({ el: createDot(), x: -100, y: -100, alpha: 1 - i / MAX_TRAIL });
  }

  let mouseX = -100, mouseY = -100;
  document.addEventListener("mousemove", e => { mouseX = e.clientX; mouseY = e.clientY; });

  let positions = Array(MAX_TRAIL).fill({ x: -100, y: -100 });
  let head = 0;

  function tickTrail() {
    positions[head] = { x: mouseX, y: mouseY };
    head = (head + 1) % MAX_TRAIL;

    trail.forEach((t, i) => {
      const idx = (head + MAX_TRAIL - 1 - i) % MAX_TRAIL;
      const { x, y } = positions[idx];
      const frac = 1 - i / MAX_TRAIL;
      const s = frac * 4;
      t.el.style.left = (x - s / 2) + "px";
      t.el.style.top  = (y - s / 2) + "px";
      t.el.style.width  = s + "px";
      t.el.style.height = s + "px";
      t.el.style.opacity = frac * 0.6;
    });

    requestAnimationFrame(tickTrail);
  }

  tickTrail();
})();
