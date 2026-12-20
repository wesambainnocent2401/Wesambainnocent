// Wesamba Innocent - portfolio script


// localStorage can throw in private browsing, so keep every call guarded
function getSaved(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

function setSaved(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        // nothing to do, the site just won't remember the choice
    }
}


// Text that is set from JavaScript rather than from data-en / data-sw
const ui = {
    en: {
        openMenu: "Open navigation menu",
        closeMenu: "Close navigation menu",
        switchLanguage: "Switch to Kiswahili",
        toLight: "Switch to light mode",
        toDark: "Switch to dark mode",
        sending: "Sending...",
        sent: "Your message has been sent.",
        failed: "Something went wrong. Please try again or email me directly.",
        notReady: "The contact form isn't set up yet. Please email me directly.",
        notFound: "Command not found. Type 'help' to see the commands."
    },
    sw: {
        openMenu: "Fungua menyu",
        closeMenu: "Funga menyu",
        switchLanguage: "Badilisha kwenda Kiingereza",
        toLight: "Badilisha kwenda hali ya mwangaza",
        toDark: "Badilisha kwenda hali ya giza",
        sending: "Inatuma...",
        sent: "Ujumbe wako umetumwa.",
        failed: "Kuna tatizo. Tafadhali jaribu tena au nitumie barua pepe moja kwa moja.",
        notReady: "Fomu ya mawasiliano bado haijawekwa. Tafadhali nitumie barua pepe moja kwa moja.",
        notFound: "Amri haijapatikana. Andika 'help' kuona amri zote."
    }
};

let currentLanguage = "en";


// Mobile menu

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const wideScreen = window.matchMedia("(min-width: 1101px)");

function setMenu(open) {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
        "aria-label",
        open ? ui[currentLanguage].closeMenu : ui[currentLanguage].openMenu
    );
    menuToggle.textContent = open ? "✕" : "☰";
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        setMenu(!navLinks.classList.contains("active"));
    });

    // close after tapping a link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => setMenu(false));
    });

    // close when tapping anywhere outside the header
    document.addEventListener("click", event => {
        if (
            navLinks.classList.contains("active") &&
            !event.target.closest("#header")
        ) {
            setMenu(false);
        }
    });

    // reset if the window grows past the hamburger breakpoint
    wideScreen.addEventListener("change", event => {
        if (event.matches) setMenu(false);
    });
}


// Language switch (English / Kiswahili)

const languageToggle = document.getElementById("languageToggle");

function updatePlaceholders(language) {
    document.querySelectorAll("[data-en-placeholder]").forEach(element => {
        const text = language === "sw"
            ? element.dataset.swPlaceholder
            : element.dataset.enPlaceholder;

        if (text) element.placeholder = text;
    });
}

function changeLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll("[data-en][data-sw]").forEach(element => {
        const text = element.dataset[language];
        if (text) element.textContent = text;
    });

    updatePlaceholders(language);

    if (languageToggle) {
        languageToggle.textContent = language === "en" ? "SW" : "EN";
        languageToggle.setAttribute("aria-label", ui[language].switchLanguage);
    }

    updateThemeButton();

    if (menuToggle && navLinks) {
        setMenu(navLinks.classList.contains("active"));
    }

    setSaved("portfolio-language", language);
}

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        changeLanguage(currentLanguage === "en" ? "sw" : "en");
    });
}


// Light and dark theme

const themeToggle = document.getElementById("themeToggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function updateThemeButton() {
    const isLight = document.body.classList.contains("light-mode");

    if (themeToggle) {
        themeToggle.textContent = isLight ? "☾" : "☀";
        themeToggle.setAttribute(
            "aria-label",
            isLight ? ui[currentLanguage].toDark : ui[currentLanguage].toLight
        );
    }

    if (themeColorMeta) {
        themeColorMeta.setAttribute("content", isLight ? "#f3f7f4" : "#101713");
    }
}

if (getSaved("portfolio-theme") === "light") {
    document.body.classList.add("light-mode");
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");
        setSaved("portfolio-theme", isLight ? "light" : "dark");

        updateThemeButton();
    });
}


// Apply the saved language last, once everything it touches exists
const savedLanguage = getSaved("portfolio-language");

if (savedLanguage === "sw") {
    changeLanguage("sw");
} else {
    updatePlaceholders("en");
}


// Header shadow and back-to-top button

const header = document.getElementById("header");
const backToTop = document.getElementById("backToTop");

function handleScroll() {
    const y = window.scrollY;

    if (header) header.classList.toggle("scrolled", y > 50);
    if (backToTop) backToTop.classList.toggle("show", y > 400);
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


// Terminal

const terminalForm = document.getElementById("terminalForm");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");

const terminalCommands = {
    en: {
        help: [
            "Commands:",
            "about         who I am",
            "skills        what I'm learning",
            "projects      what I've built",
            "certificates  what I've earned",
            "contact       how to reach me",
            "clear         empty the terminal"
        ],
        about: [
            "Name: Wesamba Innocent",
            "Studying: BSc Computer Science, Kibabii University, Kenya",
            "Main interest: cybersecurity"
        ],
        skills: [
            "Programming: Python, JavaScript, C, HTML, CSS",
            "Systems: Linux fundamentals, terminal",
            "Networking: computer networking basics",
            "AI: prompt writing, AI-assisted coding",
            "Status: learning and practising"
        ],
        projects: [
            "VulnScan - website security scanner",
            "Live demo: https://vulnscan-pryg.onrender.com",
            "Source: github.com/wesambainnocent2401/vulnscan"
        ],
        certificates: [
            "Cloud & VPS Explained - Truehost Labs, 12/12",
            "Shared Hosting Explained - Truehost Labs, 8/10",
            "7 Days of Cyber Security - Truehost Labs, all 7 checks passed"
        ],
        contact: [
            "Email: com0063g26@student.kibu.co.ke",
            "GitHub: github.com/wesambainnocent2401",
            "Or use the contact form on this page."
        ]
    },
    sw: {
        help: [
            "Amri:",
            "about         mimi ni nani",
            "skills        ninachojifunza",
            "projects      nilichojenga",
            "certificates  vyeti nilivyopata",
            "contact       jinsi ya kuwasiliana nami",
            "clear         safisha terminali"
        ],
        about: [
            "Jina: Wesamba Innocent",
            "Ninasoma: Shahada ya Sayansi ya Kompyuta, Chuo Kikuu cha Kibabii, Kenya",
            "Ninachopenda zaidi: usalama wa mtandao"
        ],
        skills: [
            "Upangaji: Python, JavaScript, C, HTML, CSS",
            "Mifumo: misingi ya Linux, terminali",
            "Mitandao: misingi ya mitandao ya kompyuta",
            "AI: uandishi wa maelekezo, uandishi wa programu kwa msaada wa AI",
            "Hali: ninajifunza na kufanya mazoezi"
        ],
        projects: [
            "VulnScan - kichanganuzi cha usalama wa tovuti",
            "Mfano hai: https://vulnscan-pryg.onrender.com",
            "Msimbo: github.com/wesambainnocent2401/vulnscan"
        ],
        certificates: [
            "Cloud & VPS Explained - Truehost Labs, 12/12",
            "Shared Hosting Explained - Truehost Labs, 8/10",
            "7 Days of Cyber Security - Truehost Labs, ukaguzi wote 7 umepita"
        ],
        contact: [
            "Barua pepe: com0063g26@student.kibu.co.ke",
            "GitHub: github.com/wesambainnocent2401",
            "Au tumia fomu ya mawasiliano kwenye ukurasa huu."
        ]
    }
};

// Kiswahili names and a few shortcuts that map to the main commands
const commandAliases = {
    msaada: "help",
    kunihusu: "about",
    ujuzi: "skills",
    miradi: "projects",
    vyeti: "certificates",
    certs: "certificates",
    certificate: "certificates",
    wasiliana: "contact",
    futa: "clear"
};

function printLine(text) {
    if (!terminalOutput) return;

    const line = document.createElement("p");
    line.textContent = text;
    line.style.whiteSpace = "pre-wrap";

    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

if (terminalForm && terminalInput && terminalOutput) {
    terminalForm.addEventListener("submit", event => {
        event.preventDefault();

        const typed = terminalInput.value.trim().toLowerCase();
        if (!typed) return;

        const command = commandAliases[typed] || typed;

        printLine("visitor@portfolio:~$ " + typed);
        terminalInput.value = "";

        if (command === "clear") {
            terminalOutput.replaceChildren();
            return;
        }

        const lines = terminalCommands[currentLanguage][command];

        if (lines) {
            lines.forEach(printLine);
        } else {
            printLine(ui[currentLanguage].notFound);
        }
    });
}


// Profile picture overlay

const profileImage = document.getElementById("profileImage");
let profileOverlay = null;

if (profileImage) {
    profileOverlay = document.createElement("div");
    profileOverlay.className = "profile-overlay";
    profileOverlay.setAttribute("role", "dialog");
    profileOverlay.setAttribute("aria-modal", "true");
    profileOverlay.setAttribute("aria-label", "Profile photo");
    profileOverlay.setAttribute("aria-hidden", "true");

    profileOverlay.innerHTML = `
        <div class="profile-modal">
            <button class="profile-close" type="button"
                aria-label="Close profile image">&times;</button>
            <img src="${profileImage.getAttribute("src")}" alt="Wesamba Innocent">
            <h2>Wesamba Innocent</h2>
            <p>Think Like an Attacker. Defend Like a Professional.</p>
        </div>
    `;

    document.body.appendChild(profileOverlay);

    const profileClose = profileOverlay.querySelector(".profile-close");

    function openProfile() {
        profileOverlay.classList.add("show");
        profileOverlay.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        profileClose.focus();
    }

    function closeProfile() {
        profileOverlay.classList.remove("show");
        profileOverlay.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        profileImage.focus();
    }

    // make the photo usable from the keyboard too
    profileImage.setAttribute("tabindex", "0");
    profileImage.setAttribute("role", "button");
    profileImage.setAttribute("aria-label", "Enlarge profile photo");

    profileImage.addEventListener("click", openProfile);

    profileImage.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProfile();
        }
    });

    profileClose.addEventListener("click", closeProfile);

    profileOverlay.addEventListener("click", event => {
        if (event.target === profileOverlay) closeProfile();
    });

    profileOverlay.closeProfile = closeProfile;
}


// VulnScan screenshot lightbox

const galleryImages = document.querySelectorAll(".vulnscan-gallery img");
const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

let lastFocused = null;

function openLightbox(image) {
    if (!imageLightbox || !lightboxImage || !lightboxCaption) return;

    lastFocused = image;

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.alt;

    imageLightbox.classList.add("show");
    imageLightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
    if (!imageLightbox) return;

    imageLightbox.classList.remove("show");
    imageLightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocused) {
        lastFocused.focus();
        lastFocused = null;
    }
}

galleryImages.forEach(image => {
    image.addEventListener("click", () => openLightbox(image));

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
        if (event.target === imageLightbox) closeLightbox();
    });
}


// Keyboard: Escape closes whichever popup is open, Tab stays inside the lightbox

document.addEventListener("keydown", event => {
    const lightboxOpen =
        imageLightbox && imageLightbox.classList.contains("show");
    const profileOpen =
        profileOverlay && profileOverlay.classList.contains("show");

    if (event.key === "Escape") {
        if (lightboxOpen) closeLightbox();
        else if (profileOpen) profileOverlay.closeProfile();
        else if (navLinks && navLinks.classList.contains("active")) setMenu(false);
    }

    // the lightbox only has one control, so keep focus on it
    if (event.key === "Tab" && lightboxOpen && lightboxClose) {
        event.preventDefault();
        lightboxClose.focus();
    }
});


// Contact form (Formspree)

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkjbvegn";

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", async event => {
        event.preventDefault();

        if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
            formMessage.textContent = ui[currentLanguage].notReady;
            return;
        }

        const submitButton = contactForm.querySelector('button[type="submit"]');
        if (!submitButton) return;

        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = ui[currentLanguage].sending;
        formMessage.textContent = "";

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: "POST",
                body: new FormData(contactForm),
                headers: { Accept: "application/json" }
            });

            if (!response.ok) throw new Error("Request failed");

            formMessage.textContent = ui[currentLanguage].sent;
            contactForm.reset();
            updatePlaceholders(currentLanguage);
        } catch (error) {
            formMessage.textContent = ui[currentLanguage].failed;
        } finally {
            submitButton.disabled = false;
            // the language may have been switched while sending
            submitButton.textContent =
                submitButton.dataset[currentLanguage] || originalText;
        }
    });
}


// Support link

const coffeeLink = document.getElementById("coffeeLink");

if (coffeeLink) {
    coffeeLink.href = "https://tihada.com/wesamba-innocent";
    coffeeLink.target = "_blank";
    coffeeLink.rel = "noopener noreferrer";
}
