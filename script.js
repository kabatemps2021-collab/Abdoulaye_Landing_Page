/* =========================================
   MIDNIGHT BLUE — IT PROFESSIONAL PORTFOLIO
   Main JavaScript
========================================= */


/* 1. MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


/* 2. CLOSE MENU AFTER CLICKING A LINK */

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* 3. DYNAMIC FOOTER YEAR */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* 4. CONTACT FORM */

const contactForm = document.getElementById("contactForm");

const formNote = document.getElementById("formNote");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // Retrieve form information
    const formData = new FormData(contactForm);

    const name = formData.get("name").trim();

    const email = formData.get("email").trim();

    const message = formData.get("message").trim();


    // IMPORTANT:
    // Replace this address with your real email address.

    const recipient = "hello@example.com";


    // Prepare email subject
    const subject = encodeURIComponent(
        `Portfolio inquiry from ${name}`
    );


    // Prepare email content
    const body = encodeURIComponent(

        `Hello Alex,

${message}

Best regards,
${name}
${email}`

    );


    // Display feedback
    formNote.textContent = "Opening your email app...";


    // Open the visitor's default email application
    window.location.href =
        `mailto:${recipient}?subject=${subject}&body=${body}`;

});
