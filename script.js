const box = document.getElementById("loadingBox");
const loader = document.getElementById("loader");
const percentEl = document.getElementById("loadingPercent");

const totalBlocks = 20;

// Build pixel blocks
for (let i = 0; i < totalBlocks; i++) {
  const div = document.createElement("div");
  div.className = "pixel";
  box.appendChild(div);
}

const blocks = document.querySelectorAll(".pixel");
const bootLines = [
  document.getElementById("bl1"),
  document.getElementById("bl2"),
  document.getElementById("bl3"),
  document.getElementById("bl4"),
];

const lineThresholds = [4, 9, 15, 20];
let current = 0;
let lineIndex = 0;

const interval = setInterval(() => {
  if (current < totalBlocks) {
    blocks[current].classList.add("active");
    current++;

    const pct = Math.round((current / totalBlocks) * 100);
    percentEl.textContent = pct + "%";

    if (lineIndex < lineThresholds.length && current === lineThresholds[lineIndex]) {
      const line = bootLines[lineIndex];
      if (line) {
        line.classList.add("visible");
        if (lineIndex > 0 && bootLines[lineIndex - 1]) {
          bootLines[lineIndex - 1].classList.add("done");
        }
      }
      lineIndex++;
    }
  } else {
    clearInterval(interval);

    if (bootLines[bootLines.length - 1]) {
      bootLines[bootLines.length - 1].classList.add("done");
    }

    setTimeout(() => {
      // ── MULTI-DEPTH PIXEL DISSOLVE TRANSITION ───────────────────────────────
      // Three independent layers scatter away with different tile sizes,
      // blur, and timing — back layer (big/blurred) lags behind, front layer
      // (small/crisp) leads — so the wipe reads as having real depth instead
      // of one flat grid scattering in lockstep.
      const overlay = document.createElement("div");
      overlay.id = "pixel-transition";
      overlay.style.cssText = "position:fixed;inset:0;z-index:9999;pointer-events:none;";
      document.body.appendChild(overlay);

      // [cols, rows, blur px, move duration s, max stagger ms, base delay ms]
      const LAYERS = [
        { cols: 8,  rows: 6,  blur: 3,   move: 0.55, stagger: 260, base: 0   },
        { cols: 16, rows: 11, blur: 1,   move: 0.45, stagger: 280, base: 40  },
        { cols: 28, rows: 18, blur: 0,   move: 0.35, stagger: 300, base: 90  },
      ];

      let maxFinish = 0;
      const allTiles = [];

      LAYERS.forEach(cfg => {
        const layer = document.createElement("div");
        layer.style.cssText = "position:absolute;inset:0;" + (cfg.blur ? `filter:blur(${cfg.blur}px);` : "");
        overlay.appendChild(layer);

        const cw = 100 / cfg.cols, ch = 100 / cfg.rows;
        const cx = cfg.cols / 2, cy = cfg.rows / 2;
        const maxDist = Math.sqrt(cx * cx + cy * cy);

        for (let r = 0; r < cfg.rows; r++) {
          for (let c = 0; c < cfg.cols; c++) {
            const t = document.createElement("div");
            t.style.cssText = [
              "position:absolute",
              `left:${c * cw}%`, `top:${r * ch}%`,
              `width:${cw}%`, `height:${ch}%`,
              "background:#050d1a",
              `transition:transform ${cfg.move}s cubic-bezier(0.55,0,1,0.45),opacity ${cfg.move}s ease`,
              "will-change:transform,opacity",
            ].join(";");
            layer.appendChild(t);

            const dx = c - cx, dy = r - cy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const delay = cfg.base + (dist / maxDist) * cfg.stagger; // outer first
            const invertedDelay = cfg.base + cfg.stagger - (dist / maxDist) * cfg.stagger; // center last

            allTiles.push({ el: t, dx, dy, delay: invertedDelay });
            maxFinish = Math.max(maxFinish, invertedDelay + cfg.move * 1000);
          }
        }
      });

      // Redirect to landing.html just before tiles finish animating
      setTimeout(() => {
        window.location.href = "landing.html";
      }, maxFinish - 80);

      // Start scattering tiles after a tiny paint frame
      requestAnimationFrame(() => {
        allTiles.forEach(({ el, dx, dy, delay }) => {
          const angle = Math.atan2(dy, dx);
          const magnitude = 160 + Math.random() * 80;
          const tx = Math.cos(angle) * magnitude;
          const ty = Math.sin(angle) * magnitude;
          const rot = (Math.random() - 0.5) * 90;

          el.style.transitionDelay = delay + "ms";
          el.style.transform = `translate(${tx}px,${ty}px) rotate(${rot}deg) scale(0.2)`;
          el.style.opacity = "0";
        });
      });
      // ─────────────────────────────────────────────────────────────────────
    }, 400);
  }
}, 150);
