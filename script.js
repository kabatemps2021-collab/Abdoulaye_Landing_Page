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
  const items = filter === 'all'
    ? labsData
    : labsData.filter((item) => item.category === filter);

  if (!items.length) {
    labsGrid.innerHTML = '<p class="lab-empty">Aucun lab dans cette catégorie pour le moment.</p>';
    return;
  }

  labsGrid.innerHTML = items.map((lab) => {
    const hasVideo = Boolean(lab.youtubeId && lab.youtubeId.trim());
    const thumbHtml = hasVideo
      ? `<img src="https://img.youtube.com/vi/${lab.youtubeId}/hqdefault.jpg" alt="${lab.title}" loading="lazy" />`
      : `<div class="lab-placeholder">Aperçu vidéo bientôt disponible</div>`;

    const notesLink = lab.notesUrl
      ? `<a class="lab-notes" href="${lab.notesUrl}" target="_blank" rel="noopener noreferrer">Notes / Commandes</a>`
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
      const title = thumb.dataset.title || 'Vidéo de lab';
      thumb.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen title="${title}"></iframe>`;
    });
  });
}

const labFilterButtons = document.querySelectorAll('.lab-filters .filter-btn');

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
      labsGrid.innerHTML = '<p class="lab-empty">Impossible de charger labs.json pour le moment.</p>';
    }
  });
