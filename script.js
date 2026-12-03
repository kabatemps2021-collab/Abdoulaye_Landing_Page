// Toggle between Obsidian Gold and Royal Noir executive themes
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("royal-noir");
  themeToggle.textContent = body.classList.contains("royal-noir")
    ? "✨ Obsidian Gold"
    : "👑 Royal Noir";
});

// Subtle interactive shift of the dark background gradient based on mouse movement
document.addEventListener("mousemove", (e) => {
  const xPercent = Math.round((e.clientX / window.innerWidth) * 100);
  const yPercent = Math.round((e.clientY / window.innerHeight) * 100);
  body.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
});

// Contact Form Submission Feedback
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();

  formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
  contactForm.reset();
});
