// 1. Dynamic Theme Switcher with LocalStorage Persistence
const themeButtons = document.querySelectorAll(".theme-btn");
const rootElement = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
setTheme(savedTheme);

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedTheme = btn.getAttribute("data-set-theme");
    setTheme(selectedTheme);
  });
});

function setTheme(theme) {
  rootElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);

  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-set-theme") === theme);
  });
}

// 2. Dynamic Typewriter Effect for IT Specialties
const roles = [
  "Systems & Network Administration",
  "AI-Enabled Healthcare IT Support",
  "Google AI Essentials",
  "Hardware & OS Troubleshooting"
];

const typedElement = document.getElementById("typed-role");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typedElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 40 : 80;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1800; // Pause when full phrase is typed
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// 3. Scroll Reveal Animation
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));
// 4. Filtrage interactif des certifications et compétences
const certFilterButtons = document.querySelectorAll(".filter-btn");
const filterItems = document.querySelectorAll(".filter-item");

certFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Mise à jour du bouton actif
    certFilterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filterValue = button.getAttribute("data-filter");

    filterItems.forEach((item) => {
      const categories = item.getAttribute("data-category").split(" ");
      const matches = filterValue === "all" || categories.includes(filterValue);

      if (matches) {
        item.classList.remove("hidden", "fade-in");
        void item.offsetWidth; // Relance proprement l'animation CSS
        item.classList.add("fade-in", "visible");
      } else {
        item.classList.add("hidden");
        item.classList.remove("fade-in");
      }
    });
  });
});
const labsGrid = document.getElementById('labs-grid');
const labFilterButtons = document.querySelectorAll('.lab-filters .filter-btn');
let labsData = [];

function renderLabs(filter = 'all') {
  if (!labsGrid) return;
  const items = filter === 'all' ? labsData : labsData.filter((item) => item.category === filter);

  if (!items.length) {
    labsGrid.innerHTML = '<p class="lab-empty">No labs in this category yet.</p>';
    return;
  }

  labsGrid.innerHTML = items.map((lab) => {
    const hasVideo = Boolean(lab.youtubeId && lab.youtubeId.trim());
    const thumbHtml = hasVideo
      ? `<img src="https://img.youtube.com/vi/${lab.youtubeId}/hqdefault.jpg" alt="${lab.title}" loading="lazy" />`
      : `<div class="lab-placeholder">Video walkthrough coming soon</div>`;
    const notesLink = lab.notesUrl
      ? `<a class="lab-notes" href="${lab.notesUrl}" target="_blank" rel="noopener noreferrer">Notes / Commands</a>`
      : '';

    return `
      <article class="lab-card">
        <div class="lab-thumb" data-video-id="${lab.youtubeId || ''}" data-title="${lab.title}">
          ${thumbHtml}
          <span class="lab-badge">${lab.status || 'Lab'}</span>
        </div>
        <div class="lab-body">
          <h3>${lab.title}</h3>
          <p>${lab.summary}</p>
          <div class="lab-footer">
            <span class="lab-meta">${lab.stack || ''}</span>
            ${notesLink}
          </div>
        </div>
      </article>
    `;
  }).join('');

  labsGrid.querySelectorAll('.lab-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const id = thumb.dataset.videoId;
      if (!id) return;
      const title = thumb.dataset.title || 'Lab video';
      thumb.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen title="${title}"></iframe>`;
    });
  });
}

labFilterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    labFilterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderLabs(btn.dataset.filter);
  });
});

fetch('labs.json', { cache: 'no-store' })
  .then((res) => {
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  })
  .then((data) => {
    labsData = Array.isArray(data) ? data : [];
    renderLabs('all');
  })
  .catch(() => {
    if (labsGrid) {
      labsGrid.innerHTML = '<p class="lab-empty">Unable to load labs.json right now.</p>';
    }
  });
/* Dynamic constellation technology background (#tech-bg) anchored to photo-profil.jpg */
(() => {
  const canvas = document.getElementById("tech-bg");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  let nodes = [];
  let pulses = [];
  let pointer = { x: null, y: null, active: false };

  const getPalette = () => {
    const theme = document.documentElement.dataset.theme;
    if (theme === "light") {
      return { glow: "37, 99, 235", node: "30, 64, 175", line: "59, 130, 246" };
    }
    if (theme === "blue") {
      return { glow: "34, 211, 238", node: "125, 211, 252", line: "56, 189, 248" };
    }
    return { glow: "234, 179, 8", node: "125, 211, 252", line: "56, 189, 248" };
  };

  const getFocusPoint = () => {
    const portrait = document.querySelector('img[src*="photo-profil"]');
    if (portrait) {
      const rect = portrait.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return {
          fx: rect.left + rect.width * 0.5,
          fy: rect.top + rect.height * 0.45
        };
      }
    }
    if (width <= 900) return { fx: width * 0.5, fy: height * 0.42 };
    return { fx: width * 0.76, fy: height * 0.36 };
  };

  const portraitWeight = (x, y, fx, fy) => {
    const radius = Math.max(260, Math.min(width, height) * 0.44);
    const dist = Math.hypot(x - fx, y - fy);
    const proximity = Math.max(0, 1 - dist / radius);
    const bottomBand = y > height * 0.78 ? (y - height * 0.78) / (height * 0.22) : 0;
    return Math.min(1, proximity * 1.15 + bottomBand * 0.3);
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { fx, fy } = getFocusPoint();
    const count = Math.min(96, Math.max(46, Math.floor((width * height) / 20500)));
    nodes = Array.from({ length: count }, (_, idx) => {
      const biasPortrait = Math.random() < 0.42;
      const angle = Math.random() * Math.PI * 2;
      const spread = Math.random() * Math.min(width, height) * 0.34;
      const x = biasPortrait ? Math.min(width, Math.max(0, fx + Math.cos(angle) * spread)) : Math.random() * width;
      const y = biasPortrait ? Math.min(height, Math.max(0, fy + Math.sin(angle) * spread)) : Math.random() * height;
      return {
        x,
        y,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: Math.random() * 1.6 + 0.7,
        phase: idx * 0.7
      };
    });
    pulses = [];
  };

  const spawnPulse = (edges) => {
    if (!edges.length || pulses.length >= 18) return;
    const edge = edges[Math.floor(Math.random() * edges.length)];
    pulses.push({
      a: edge.a,
      b: edge.b,
      t: 0,
      speed: 0.014 + Math.random() * 0.016
    });
  };

  const step = (time) => {
    ctx.clearRect(0, 0, width, height);
    const pal = getPalette();
    const { fx, fy } = getFocusPoint();

    const grad = ctx.createRadialGradient(fx, fy, 18, fx, fy, Math.max(width, height) * 0.44);
    grad.addColorStop(0, `rgba(${pal.glow}, 0.25)`);
    grad.addColorStop(0.45, `rgba(${pal.line}, 0.09)`);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const maxDist = Math.min(175, Math.max(120, width * 0.115));
    const activeEdges = [];

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (pointer.active && pointer.x !== null) {
        const dx = pointer.x - a.x;
        const dy = pointer.y - a.y;
        const d = Math.hypot(dx, dy);
        if (d > 1 && d < 170) {
          const force = (1 - d / 170) * 0.018;
          a.vx += (dx / d) * force;
          a.vy += (dy / d) * force;
        }
      }

      a.vx *= 0.992;
      a.vy *= 0.992;
      if (Math.hypot(a.vx, a.vy) < 0.08) {
        a.vx += (Math.random() - 0.5) * 0.06;
        a.vy += (Math.random() - 0.5) * 0.06;
      }

      if (a.x < -20) a.x = width + 20;
      if (a.x > width + 20) a.x = -20;
      if (a.y < -20) a.y = height + 20;
      if (a.y > height + 20) a.y = -20;

      const wA = portraitWeight(a.x, a.y, fx, fy);

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxDist) {
          const wB = portraitWeight(b.x, b.y, fx, fy);
          const focus = Math.max(wA, wB);
          const wave = 0.78 + 0.22 * Math.sin(time * 0.002 + a.phase);
          const alpha = (1 - dist / maxDist) * (0.04 + focus * 0.24) * wave;

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${pal.line}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = focus > 0.55 ? 1.05 : 0.65;
          ctx.stroke();

          if (focus > 0.25 && Math.random() < 0.012) {
            activeEdges.push({ a, b });
          }
        }
      }

      const pulseR = 0.85 + 0.22 * Math.sin(time * 0.003 + a.phase);
      const nodeAlpha = 0.12 + wA * 0.58;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r * (0.85 + wA * 0.55) * pulseR, 0, Math.PI * 2);
      ctx.fillStyle = wA > 0.65
        ? `rgba(${pal.glow}, ${nodeAlpha.toFixed(3)})`
        : `rgba(${pal.node}, ${(nodeAlpha * 0.65).toFixed(3)})`;
      ctx.fill();
    }

    if (Math.random() < 0.28) spawnPulse(activeEdges);

    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.t += p.speed;
      if (p.t >= 1) {
        pulses.splice(i, 1);
        continue;
      }
      const x = p.a.x + (p.b.x - p.a.x) * p.t;
      const y = p.a.y + (p.b.y - p.a.y) * p.t;
      const alpha = Math.sin(p.t * Math.PI) * 0.85;

      ctx.beginPath();
      ctx.arc(x, y, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${pal.glow}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    requestAnimationFrame(step);
  };

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  }, { passive: true });

  resize();
  window.addEventListener("resize", resize, { passive: true });
  requestAnimationFrame(step);
})();
