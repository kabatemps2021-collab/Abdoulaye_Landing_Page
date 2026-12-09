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
  "Cloud Infrastructure & Security",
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
