// Toggle between Warm Stone (Light) and Deep Forest Slate (Dark) Organic Minimalism
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("forest-slate");
  themeToggle.textContent = body.classList.contains("forest-slate")
    ? "🪨 Warm Stone"
    : "🌿 Forest Slate";
});

// Subtle interactive shift of the organic gradient layer based on cursor movement
document.addEventListener("mousemove", (e) => {
  const xPercent = Math.round((e.clientX / window.innerWidth) * 100);
  const yPercent = Math.round((e.clientY / window.innerHeight) * 100);
  body.style.backgroundPosition = `0 0, 0 0, ${xPercent}% ${yPercent}%`;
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
