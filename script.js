/*==================================================
        NYKO PORTFOLIO - DARK WORLD
                  SCRIPT.JS
==================================================*/

"use strict";


/*==================================================
                INITIALIZATION
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeLoadingScreen();
    initializeParticles();
    initializeClock();
    initializeNavigation();
    initializeScrollSpy();
    initializeRevealAnimations();
    initializeBackToTop();
    initializeCursorHeart();
    initializeMusicPlayer();
    initializeImageModal();
    initializeDialogue();
    initializeTypingEffect();
    initializeHeroPixels();
    initializeExternalLinks();
    initializeImageProtection();

});


/*==================================================
            LOADING SCREEN
==================================================*/

function initializeLoadingScreen() {

    const loadingScreen = document.querySelector(".loading-screen");

    if (!loadingScreen) {
        return;
    }

    const loadingText = loadingScreen.querySelector(".loading-text");

    const loadingMessages = [
        "Abriendo una fuente oscura...",
        "Cargando recuerdos...",
        "Preparando el inventario...",
        "Entrando al Dark World..."
    ];

    let messageIndex = 0;

    const messageInterval = window.setInterval(() => {

        messageIndex++;

        if (messageIndex >= loadingMessages.length) {
            messageIndex = loadingMessages.length - 1;
        }

        if (loadingText) {
            loadingText.textContent = loadingMessages[messageIndex];
        }

    }, 280);


    window.addEventListener("load", () => {

        window.setTimeout(() => {

            window.clearInterval(messageInterval);

            loadingScreen.classList.add("hidden");

            document.body.classList.add("page-loaded");

        }, 850);

    });

}


/*==================================================
            PIXEL PARTICLES
==================================================*/

function initializeParticles() {

    let particlesContainer = document.querySelector(".particles");

    if (!particlesContainer) {

        particlesContainer = document.createElement("div");
        particlesContainer.className = "particles";

        document.body.appendChild(particlesContainer);

    }

    const particleAmount = getParticleAmount();

    for (let index = 0; index < particleAmount; index++) {

        const particle = document.createElement("span");

        const size = randomNumber(3, 10);
        const duration = randomNumber(8, 20);
        const delay = randomNumber(-20, 0);

        particle.style.left = `${randomNumber(0, 100)}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.opacity = `${randomDecimal(0.2, 0.85)}`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        particlesContainer.appendChild(particle);

    }

}


function getParticleAmount() {

    if (window.innerWidth <= 500) {
        return 20;
    }

    if (window.innerWidth <= 900) {
        return 35;
    }

    return 55;

}


/*==================================================
                CRT SCANLINES
==================================================*/

function createScanlines() {

    if (document.querySelector(".scanlines")) {
        return;
    }

    const scanlines = document.createElement("div");

    scanlines.className = "scanlines";
    scanlines.setAttribute("aria-hidden", "true");

    document.body.appendChild(scanlines);

}

createScanlines();


/*==================================================
                    CLOCK
==================================================*/

function initializeClock() {

    const clockTime = document.querySelector(".clock-time");
    const clockDate = document.querySelector(".clock-date");

    if (!clockTime && !clockDate) {
        return;
    }

    function updateClock() {

        const now = new Date();

        if (clockTime) {

            clockTime.textContent = now.toLocaleTimeString("es-MX", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            });

        }

        if (clockDate) {

            const formattedDate = now.toLocaleDateString("es-MX", {
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric"
            });

            clockDate.textContent = capitalizeFirstLetter(formattedDate);

        }

    }

    updateClock();

    window.setInterval(updateClock, 1000);

}


/*==================================================
            SMOOTH NAVIGATION
==================================================*/

function initializeNavigation() {

    const navigationLinks = document.querySelectorAll(
        '.menu a[href^="#"], .footer-links a[href^="#"], a.btn[href^="#"]'
    );

    navigationLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") {
                return;
            }

            const target = document.querySelector(targetID);

            if (!target) {
                return;
            }

            event.preventDefault();

            const topbar = document.querySelector(".topbar");
            const topbarHeight = topbar ? topbar.offsetHeight + 28 : 20;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                topbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

            setActiveMenuLink(targetID);

        });

    });

}


/*==================================================
                MENU ACTIVE LINK
==================================================*/

function setActiveMenuLink(targetID) {

    const menuLinks = document.querySelectorAll('.menu a[href^="#"]');

    menuLinks.forEach((link) => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === targetID
        );

    });

}


/*==================================================
                    SCROLL SPY
==================================================*/

function initializeScrollSpy() {

    const menuLinks = Array.from(
        document.querySelectorAll('.menu a[href^="#"]')
    );

    if (menuLinks.length === 0) {
        return;
    }

    const sections = menuLinks
        .map((link) => {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") {
                return null;
            }

            return document.querySelector(targetID);

        })
        .filter(Boolean);

    if (sections.length === 0) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {

            const visibleSections = entries
                .filter((entry) => entry.isIntersecting)
                .sort(
                    (first, second) =>
                        second.intersectionRatio -
                        first.intersectionRatio
                );

            if (visibleSections.length === 0) {
                return;
            }

            const currentSection = visibleSections[0].target;

            setActiveMenuLink(`#${currentSection.id}`);

        },
        {
            root: null,
            rootMargin: "-25% 0px -58% 0px",
            threshold: [0.05, 0.2, 0.5]
        }
    );

    sections.forEach((section) => observer.observe(section));

}


/*==================================================
            REVEAL ON SCROLL
==================================================*/

function initializeRevealAnimations() {

    const revealElements = document.querySelectorAll(".reveal");

    if (revealElements.length === 0) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries, revealObserver) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);

            });

        },
        {
            threshold: 0.02,
            rootMargin: "0px 0px 220px 0px"
        }
    );

    revealElements.forEach((element, index) => {

        element.style.transitionDelay = `${Math.min(index * 18, 90)}ms`;

        observer.observe(element);

    });

}


/*==================================================
                BACK TO TOP
==================================================*/

function initializeBackToTop() {

    let backToTop = document.querySelector(".back-to-top");

    if (!backToTop) {

        backToTop = document.createElement("button");

        backToTop.className = "back-to-top";
        backToTop.type = "button";
        backToTop.innerHTML = "↑";
        backToTop.setAttribute("aria-label", "Volver al inicio");
        backToTop.setAttribute("title", "Volver al inicio");

        document.body.appendChild(backToTop);

    }

    function updateBackToTopVisibility() {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 500
        );

    }

    updateBackToTopVisibility();

    window.addEventListener(
        "scroll",
        updateBackToTopVisibility,
        { passive: true }
    );

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/*==================================================
            HEART CUSTOM CURSOR
==================================================*/

function initializeCursorHeart() {

    if (
        window.matchMedia("(pointer: coarse)").matches ||
        window.innerWidth <= 650
    ) {
        return;
    }

    let cursorHeart = document.querySelector(".cursor-heart");

    if (!cursorHeart) {

        cursorHeart = document.createElement("div");

        cursorHeart.className = "cursor-heart";
        cursorHeart.textContent = "♥";
        cursorHeart.setAttribute("aria-hidden", "true");

        document.body.appendChild(cursorHeart);

    }

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    document.addEventListener("mousemove", (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        cursorHeart.classList.add("active");

    });

    document.addEventListener("mouseleave", () => {

        cursorHeart.classList.remove("active");

    });

    function animateCursor() {

        currentX += (mouseX - currentX) * 0.22;
        currentY += (mouseY - currentY) * 0.22;

        cursorHeart.style.left = `${currentX}px`;
        cursorHeart.style.top = `${currentY}px`;

        window.requestAnimationFrame(animateCursor);

    }

    animateCursor();

}


/*==================================================
                MUSIC PLAYER
==================================================*/

function initializeMusicPlayer() {

    const songs = document.querySelectorAll(".song");

    if (songs.length === 0) {
        initializeOldMusicCards();
        return;
    }

    let activeSong = null;
    let activeButton = null;

    songs.forEach((song) => {

        const playButton = song.querySelector(".song-play");

        if (!playButton) {
            return;
        }

        playButton.addEventListener("click", () => {

            const songURL =
                song.dataset.url ||
                playButton.dataset.url ||
                "";

            if (!songURL) {

                showPixelMessage(
                    "Agrega una URL a esta canción usando data-url."
                );

                return;
            }

            if (activeSong === song) {

                activeSong.classList.remove("playing");
                playButton.textContent = "▶";
                playButton.setAttribute("aria-label", "Reproducir canción");

                activeSong = null;
                activeButton = null;

                return;
            }

            if (activeSong) {
                activeSong.classList.remove("playing");
            }

            if (activeButton) {
                activeButton.textContent = "▶";
            }

            activeSong = song;
            activeButton = playButton;

            song.classList.add("playing");

            playButton.textContent = "■";
            playButton.setAttribute("aria-label", "Detener canción");

            window.open(
                songURL,
                "_blank",
                "noopener,noreferrer"
            );

        });

    });

}


function initializeOldMusicCards() {

    const musicCards = document.querySelectorAll(".music-card");

    musicCards.forEach((card) => {

        const button = card.querySelector("button");
        const url = card.dataset.url;

        if (!button || !url) {
            return;
        }

        button.addEventListener("click", () => {

            window.open(
                url,
                "_blank",
                "noopener,noreferrer"
            );

        });

    });

}


/*==================================================
                IMAGE MODAL
==================================================*/

function initializeImageModal() {

    const clickableImages = document.querySelectorAll(
        ".player-photo img, .gallery-image, [data-modal-image]"
    );

    if (clickableImages.length === 0) {
        return;
    }

    const modal = createImageModal();
    const modalImage = modal.querySelector(".modal-image");
    const closeButton = modal.querySelector(".modal-close");

    clickableImages.forEach((image) => {

        image.style.cursor = "pointer";

        const clickableTarget = image.closest("button") || image;

        clickableTarget.addEventListener("click", () => {

            modalImage.src = image.currentSrc || image.src;
            modalImage.alt = image.alt || "Imagen ampliada";

            modal.classList.add("open");

            document.body.style.overflow = "hidden";

            closeButton.focus();

        });

    });

    closeButton.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            closeModal();
        }

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }

    });

    function closeModal() {

        modal.classList.remove("open");

        document.body.style.overflow = "";

        window.setTimeout(() => {

            modalImage.src = "";

        }, 250);

    }

}


function createImageModal() {

    const existingModal = document.querySelector(".modal");

    if (existingModal) {
        return existingModal;
    }

    const modal = document.createElement("div");

    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Vista ampliada de imagen");

    modal.innerHTML = `
        <div class="modal-content">
            <button
                class="modal-close"
                type="button"
                aria-label="Cerrar imagen"
            >
                ×
            </button>

            <img
                class="modal-image"
                src=""
                alt="Imagen ampliada"
            >
        </div>
    `;

    document.body.appendChild(modal);

    return modal;

}


/*==================================================
            DIALOGUE EFFECT
==================================================*/

function initializeDialogue() {

    const dialogueElements = document.querySelectorAll(
        "[data-dialogue]"
    );

    dialogueElements.forEach((element) => {

        const originalText =
            element.dataset.dialogue ||
            element.textContent.trim();

        const typingSpeed =
            Number(element.dataset.speed) || 26;

        element.textContent = "";

        const observer = new IntersectionObserver(
            (entries, dialogueObserver) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    typeText(
                        element,
                        originalText,
                        typingSpeed
                    );

                    dialogueObserver.unobserve(element);

                });

            },
            {
                threshold: 0.4
            }
        );

        observer.observe(element);

    });

}


/*==================================================
                HERO TYPING TEXT
==================================================*/

function initializeTypingEffect() {

    const typingElement = document.querySelector(
        "[data-typing]"
    );

    if (!typingElement) {
        return;
    }

    const phrases = parseTypingPhrases(typingElement);

    if (phrases.length === 0) {
        return;
    }

    const typingSpeed = 60;
    const deletingSpeed = 35;
    const pauseTime = 1400;

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function animateTyping() {

        const phrase = phrases[phraseIndex];

        if (!deleting) {

            characterIndex++;

            typingElement.textContent =
                phrase.slice(0, characterIndex);

            if (characterIndex >= phrase.length) {

                deleting = true;

                window.setTimeout(
                    animateTyping,
                    pauseTime
                );

                return;
            }

            window.setTimeout(
                animateTyping,
                typingSpeed
            );

            return;

        }

        characterIndex--;

        typingElement.textContent =
            phrase.slice(0, characterIndex);

        if (characterIndex <= 0) {

            deleting = false;

            phraseIndex =
                (phraseIndex + 1) %
                phrases.length;

            window.setTimeout(
                animateTyping,
                450
            );

            return;

        }

        window.setTimeout(
            animateTyping,
            deletingSpeed
        );

    }

    animateTyping();

}


function parseTypingPhrases(element) {

    const rawPhrases = element.dataset.typing;

    if (rawPhrases) {

        return rawPhrases
            .split("|")
            .map((phrase) => phrase.trim())
            .filter(Boolean);

    }

    const initialText = element.textContent.trim();

    if (initialText) {
        return [initialText];
    }

    return [
        "Programador.",
        "Pixel Artist.",
        "Escritor.",
        "Creador de mundos."
    ];

}


/*==================================================
                HERO PIXELS
==================================================*/

function initializeHeroPixels() {

    const heroImage = document.querySelector(".hero-image");

    if (!heroImage) {
        return;
    }

    const existingPixels =
        heroImage.querySelectorAll(".hero-pixel");

    if (existingPixels.length > 0) {
        return;
    }

    for (let index = 0; index < 4; index++) {

        const pixel = document.createElement("span");

        pixel.className = "hero-pixel";
        pixel.setAttribute("aria-hidden", "true");

        heroImage.appendChild(pixel);

    }

}




/*==================================================
            EXTERNAL LINKS
==================================================*/

function initializeExternalLinks() {

    const externalLinks = document.querySelectorAll(
        'a[href^="http"]'
    );

    externalLinks.forEach((link) => {

        link.target = "_blank";
        link.rel = "noopener noreferrer";

    });

}


/*==================================================
            IMAGE PROTECTION
==================================================*/

function initializeImageProtection() {

    const images = document.querySelectorAll("img");

    images.forEach((image) => {

        image.addEventListener("dragstart", (event) => {
            event.preventDefault();
        });

    });

}


/*==================================================
                PIXEL MESSAGE
==================================================*/

function showPixelMessage(message) {

    const previousMessage =
        document.querySelector(".pixel-message");

    if (previousMessage) {
        previousMessage.remove();
    }

    const messageBox = document.createElement("div");

    messageBox.className = "pixel-message";
    messageBox.textContent = `* ${message}`;

    Object.assign(messageBox.style, {

        position: "fixed",
        left: "50%",
        bottom: "30px",
        transform: "translateX(-50%) translateY(20px)",
        maxWidth: "min(560px, 90%)",
        padding: "14px 20px",
        border: "3px solid white",
        background: "#000",
        color: "#fff",
        fontFamily: "inherit",
        fontSize: "24px",
        textAlign: "center",
        boxShadow: "0 0 20px rgba(255, 0, 0, .35)",
        opacity: "0",
        transition: "opacity .25s, transform .25s",
        zIndex: "6000"

    });

    document.body.appendChild(messageBox);

    window.requestAnimationFrame(() => {

        messageBox.style.opacity = "1";

        messageBox.style.transform =
            "translateX(-50%) translateY(0)";

    });

    window.setTimeout(() => {

        messageBox.style.opacity = "0";

        messageBox.style.transform =
            "translateX(-50%) translateY(20px)";

        window.setTimeout(() => {
            messageBox.remove();
        }, 300);

    }, 2600);

}


/*==================================================
                TYPE TEXT HELPER
==================================================*/

function typeText(element, text, speed = 30) {

    let characterIndex = 0;

    element.textContent = "";

    function writeCharacter() {

        if (characterIndex >= text.length) {
            return;
        }

        element.textContent +=
            text.charAt(characterIndex);

        characterIndex++;

        window.setTimeout(
            writeCharacter,
            speed
        );

    }

    writeCharacter();

}


/*==================================================
                    HELPERS
==================================================*/

function randomNumber(minimum, maximum) {

    return Math.floor(
        Math.random() *
        (maximum - minimum + 1)
    ) + minimum;

}


function randomDecimal(minimum, maximum) {

    return (
        Math.random() *
        (maximum - minimum) +
        minimum
    ).toFixed(2);

}


function capitalizeFirstLetter(text) {

    if (!text) {
        return "";
    }

    return (
        text.charAt(0).toUpperCase() +
        text.slice(1)
    );

}