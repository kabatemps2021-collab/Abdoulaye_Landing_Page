// Toggle between Ocean Blue and Deep Midnight Blue dynamic gradients
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("deep-blue");
  themeToggle.textContent = body.classList.contains("deep-blue")
    ? "☀️ Ocean Blue"
    : "🌊 Deep Blue";
});

// Subtle interactive shift of the blue background angle based on mouse movement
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
