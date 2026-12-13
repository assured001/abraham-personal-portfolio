
// Initialize EmailJS
console.log("EmailJS loaded:", typeof emailjs);

    emailjs.init({
    publicKey: "_QFW-J1Vb8Hvl7KwZ"
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close mobile menu after clicking a link
    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("visitorName").value.trim();
        const email = document.getElementById("visitorEmail").value.trim();
        const message = document.getElementById("visitorMessage").value.trim();
        const response = document.getElementById("formResponse");
        const submitButton = contactForm.querySelector('button[type="submit"]');

        if (!name || !email || !message) {
            response.textContent = "Please complete all fields.";
            return;
        }

        response.textContent = "Sending your message...";
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            await emailjs.send(
                "service_68tin9j",
                "template_hkl5aa1",
                {
                    name: name,
                    email: email,
                    message: message
                }
            );

            response.textContent =
                "Thank you, " + name + "! Your message was sent successfully.";

            contactForm.reset();

        } catch (error) {
           console.error("EmailJS error status:", error.status);
           console.error("EmailJS error message:", error.text);

            response.textContent =
                "Sorry, your message could not be sent. Please try again.";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        }
    });
}

// Scroll reveal animation
const revealElements = document.querySelectorAll(
    ".section, .project-card, .skill"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});

// DARK / LIGHT THEME SWITCH
const themeToggle = document.getElementById("themeToggle");

// Load the saved theme, or use dark mode by default
let savedTheme = localStorage.getItem("theme") || "dark";

document.documentElement.setAttribute("data-theme", savedTheme);

// Set the correct button icon
themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";

// Switch themes when the button is clicked
themeToggle.addEventListener("click", function () {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    themeToggle.textContent = newTheme === "dark" ? "☀️" : "🌙";
});
