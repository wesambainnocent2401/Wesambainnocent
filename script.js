/* =========================================
   WESAMBA INNOCENT - PORTFOLIO
   Main JavaScript file
========================================= */


/* 1. Mobile navigation */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}


/* 2. English and Kiswahili language switch */

const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

function updatePlaceholders(language) {
    document.querySelectorAll("[data-en-placeholder]").forEach(element => {
        const placeholder = language === "sw"
            ? element.dataset.swPlaceholder
            : element.dataset.enPlaceholder;

        if (placeholder) {
            element.placeholder = placeholder;
        }
    });
}

function changeLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;

    const translatedElements = document.querySelectorAll(
        "[data-en][data-sw]"
    );

    translatedElements.forEach(element => {
        const translation = element.dataset[language];

        if (translation) {
            element.textContent = translation;
        }
    });

    if (languageToggle) {
        languageToggle.textContent =
            language === "en" ? "SW" : "EN";
    }

    updatePlaceholders(language);

    localStorage.setItem("portfolio-language", language);
}

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        const newLanguage =
            currentLanguage === "en" ? "sw" : "en";

        changeLanguage(newLanguage);
    });
}

const savedLanguage = localStorage.getItem("portfolio-language");

if (savedLanguage === "en" || savedLanguage === "sw") {
    changeLanguage(savedLanguage);
} else {
    updatePlaceholders(currentLanguage);
}


/* 3. Dark and light mode */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

function updateThemeIcon() {
    if (!themeToggle) return;

    const isLightMode =
        document.body.classList.contains("light-mode");

    themeToggle.textContent = isLightMode ? "☾" : "☀";
}

updateThemeIcon();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const isLightMode =
            document.body.classList.contains("light-mode");

        localStorage.setItem(
            "portfolio-theme",
            isLightMode ? "light" : "dark"
        );

        updateThemeIcon();
    });
}


/* 4. Sticky navigation and back-to-top button */

const header = document.getElementById("header");
const backToTop = document.getElementById("backToTop");

function handleScroll() {
    const scrollPosition = window.scrollY;

    if (header) {
        header.classList.toggle(
            "scrolled",
            scrollPosition > 50
        );
    }

    if (backToTop) {
        backToTop.classList.toggle(
            "show",
            scrollPosition > 400
        );
    }
}

window.addEventListener("scroll", handleScroll);

handleScroll();

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* 5. Scroll entrance animations */

const sectionsToReveal = document.querySelectorAll(
    ".section-heading, .about-content, .focus-card, " +
    ".skill-card, .project-showcase, .certification-card, " +
    ".journey-card, .terminal-window, .stat-card, " +
    ".contact-content, .social-grid, .support-card"
);

sectionsToReveal.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    sectionsToReveal.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    sectionsToReveal.forEach(element => {
        element.classList.add("visible");
    });
}


/* 6. Animated statistics */

const statNumbers = document.querySelectorAll("[data-count]");

if ("IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const counter = entry.target;
                const target = Number(counter.dataset.count);

                if (!Number.isFinite(target)) return;

                const duration = 1200;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    const currentValue = Math.floor(
                        progress * target
                    );

                    counter.textContent = currentValue;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            });
        },
        {
            threshold: 0.5
        }
    );

    statNumbers.forEach(counter => {
        statsObserver.observe(counter);
    });
} else {
    statNumbers.forEach(counter => {
        counter.textContent = counter.dataset.count;
    });
}


/* 7. Interactive portfolio terminal */

const terminalForm = document.getElementById("terminalForm");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");

const terminalCommands = {
    help: [
        "Available commands:",
        "about     - Learn about Wesamba.",
        "skills    - View learning areas.",
        "projects  - Explore featured projects.",
        "contact   - View contact information.",
        "clear     - Clear the terminal."
    ],

    about: [
        "Name: Wesamba Innocent",
        "Role: Aspiring Cybersecurity Professional",
        "Education: BSc Computer Science",
        "University: Kibabii University, Kenya",
        "Main interest: Cybersecurity."
    ],

    skills: [
        "Programming: Python, JavaScript, Java, C.",
        "Web: HTML and CSS.",
        "Systems: Linux fundamentals.",
        "Networking: Computer networking.",
        "AI: Exploring AI-assisted development.",
        "Status: Currently learning and practising."
    ],

    projects: [
        "Featured project: VulnScan",
        "Description: Website security scanner.",
        "Live demo: https://vulnscan-pryg.onrender.com",
        "Source: github.com/wesambainnocent2401/vulnscan"
    ],

    contact: [
        "Email: com0063g26@student.kibu.co.ke",
        "GitHub: github.com/wesambainnocent2401",
        "Use the contact section to get in touch."
    ]
};

function printTerminalMessage(message, className = "") {
    if (!terminalOutput) return;

    const paragraph = document.createElement("p");

    paragraph.textContent = message;

    if (className) {
        paragraph.className = className;
    }

    terminalOutput.appendChild(paragraph);

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

if (terminalForm && terminalInput && terminalOutput) {
    terminalForm.addEventListener("submit", event => {
        event.preventDefault();

        const command = terminalInput.value
            .trim()
            .toLowerCase();

        if (!command) return;

        printTerminalMessage(
            "visitor@portfolio:~$ " + command
        );

        if (command === "clear") {
            terminalOutput.replaceChildren();
            terminalInput.value = "";
            return;
        }

        if (terminalCommands[command]) {
            terminalCommands[command].forEach(message => {
                printTerminalMessage(message);
            });
        } else {
            printTerminalMessage(
                "Command not found. Type 'help' for available commands."
            );
        }

        terminalInput.value = "";
    });
}


/* 8. Profile picture overlay */

const profileImage = document.getElementById("profileImage");

if (profileImage) {
    const overlay = document.createElement("div");

    overlay.className = "profile-overlay";

    overlay.innerHTML = `
        <div class="profile-modal">
            <button class="profile-close"
                type="button"
                aria-label="Close profile image">
                &times;
            </button>

            <img src="${profileImage.getAttribute("src")}"
                alt="Wesamba Innocent">

            <h2>Wesamba Innocent</h2>

            <p>Aspiring Cybersecurity Professional</p>

            <p>Think Like an Attacker.
            Defend Like a Professional.</p>
        </div>
    `;

    document.body.appendChild(overlay);

    const closeButton = overlay.querySelector(".profile-close");

    profileImage.addEventListener("click", () => {
        overlay.classList.add("show");
    });

    closeButton.addEventListener("click", () => {
        overlay.classList.remove("show");
    });

    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            overlay.classList.remove("show");
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            overlay.classList.remove("show");
        }
    });
}


/* 9. VulnScan screenshot lightbox */

const galleryImages = document.querySelectorAll(
    ".vulnscan-gallery img"
);

const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

let previousFocusedElement = null;

function openLightbox(image) {
    if (!imageLightbox || !lightboxImage || !lightboxCaption) {
        return;
    }

    previousFocusedElement = image;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightboxCaption.textContent = image.alt;

    imageLightbox.classList.add("show");
    imageLightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    if (lightboxClose) {
        lightboxClose.focus();
    }
}

function closeLightbox() {
    if (!imageLightbox) return;

    imageLightbox.classList.remove("show");
    imageLightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previousFocusedElement) {
        previousFocusedElement.focus();
        previousFocusedElement = null;
    }
}

galleryImages.forEach(image => {
    image.addEventListener("click", () => {
        openLightbox(image);
    });

    image.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(image);
        }
    });
});

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (imageLightbox) {
    imageLightbox.addEventListener("click", event => {
        if (event.target === imageLightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        imageLightbox &&
        imageLightbox.classList.contains("show")
    ) {
        closeLightbox();
    }
});


/* 10. Contact form - Formspree integration */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkjbvegn";

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", async event => {
        event.preventDefault();

        if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
            formMessage.textContent =
                "Contact form setup is pending. Please email me directly for now.";
            return;
        }

        const submitButton =
            contactForm.querySelector('button[type="submit"]');

        if (!submitButton) return;

        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formMessage.textContent = "";

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Message could not be sent.");
            }

            formMessage.textContent =
                "Your message has been sent successfully.";

            contactForm.reset();

            updatePlaceholders(currentLanguage);

        } catch (error) {
            formMessage.textContent =
                "Something went wrong. Please try again or email me directly.";

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}


/* 11. Buy Me a Coffee link */

const coffeeLink = document.getElementById("coffeeLink");

const COFFEE_PROFILE_URL = "";

if (coffeeLink) {
    if (COFFEE_PROFILE_URL) {
        coffeeLink.href = COFFEE_PROFILE_URL;
        coffeeLink.target = "_blank";
        coffeeLink.rel = "noopener noreferrer";
    } else {
        coffeeLink.addEventListener("click", event => {
            event.preventDefault();

            alert(
                "My support page is coming soon. Thank you for your interest!"
            );
        });
    }
}


/* 12. Console welcome message */

console.log(
    "%cWesamba Innocent | Cybersecurity Portfolio",
    "color: #20c878; font-size: 16px; font-weight: bold;"
);

console.log(
    "Keep Learning. Keep Building. Keep Securing."
);
