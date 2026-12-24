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
/* Theme-aware technology background nodes (#tech-bg) */
(() => {
  const canvas = document.getElementById("tech-bg");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  let nodes = [];

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(34, Math.max(14, Math.floor((width * height) / 52000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.4 + 0.8
    }));
  };

  const getAccentRgb = () => {
    const theme = document.documentElement.dataset.theme;
    if (theme === "blue") return "56, 189, 248";   // matches --accent: #38bdf8
    if (theme === "light") return "37, 99, 235";  // matches --accent: #2563eb
    return "234, 179, 8";                         // matches --accent: #eab308 (dark)
  };

  const step = () => {
    ctx.clearRect(0, 0, width, height);
    const rgb = getAccentRgb();

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, 0.26)`;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * 0.11;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(step);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  requestAnimationFrame(step);
})();
