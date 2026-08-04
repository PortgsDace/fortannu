/* ═══════════════════════════════════════════════════════════════
   GARIMAA'S BIRTHDAY - PREMIUM ROMANTIC SCRIPT
   ═══════════════════════════════════════════════════════════════ */

// ─── CONFIGURATION ───
// Edit this date to set the love counter start date
const LOVE_START_DATE = new Date('2024-01-01T00:00:00');
// Edit to change background music file
const MUSIC_FILE = 'music/ishq.mp3';

// ═══════════════════════════════════════════════════════════════
// LOADING SCREEN
// ═══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const loadingText = document.getElementById('loading-text');
    const loadingPercentage = document.getElementById('loading-percentage');
    const loadingBarContainer = document.querySelector('.loading-bar-container');
    const loadingBar = document.querySelector('.loading-bar');
    const mainContent = document.getElementById('main-content');

    // Loading text sequence
    const loadingMessages = [
        "Something Special is Waiting...",
        "For The Most Beautiful Girl ❤️"
    ];

    let messageIndex = 0;
    let progress = 0;

    // Show first message
    setTimeout(() => {
        loadingText.textContent = loadingMessages[0];
        loadingText.classList.add('visible');
    }, 300);

    // Show second message
    setTimeout(() => {
        loadingText.classList.remove('visible');
        setTimeout(() => {
            loadingText.textContent = loadingMessages[1];
            loadingText.classList.add('visible');
        }, 400);
    }, 2000);

    // Show percentage and bar
    setTimeout(() => {
        loadingPercentage.classList.add('visible');
        loadingBarContainer.classList.add('visible');

        // Animate progress
        const progressInterval = setInterval(() => {
            progress += Math.random() * 5 + 1;
            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);

                // Heart burst animation
                setTimeout(() => {
                    createHeartBurst();
                    setTimeout(() => {
                        loadingScreen.classList.add('hidden');
                        mainContent.classList.add('visible');
                        initAllEffects();
                    }, 800);
                }, 500);
            }
            loadingPercentage.textContent = Math.floor(progress) + '%';
            loadingBar.style.width = progress + '%';
        }, 80);
    }, 3500);
});

// Heart burst effect when loading completes
function createHeartBurst() {
    const loadingHeart = document.querySelector('.loading-heart');
    if (!loadingHeart) return;
    const rect = loadingHeart.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const emojis = ['❤️', '💕', '💖', '💗', '✨', '💝', '🌹', '💫'];

    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.className = 'heart-particle';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        const angle = (Math.PI * 2 * i) / 60;
        const velocity = 80 + Math.random() * 200;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.style.left = cx + 'px';
        particle.style.top = cy + 'px';
        particle.style.fontSize = (0.5 + Math.random() * 1) + 'rem';

        document.body.appendChild(particle);

        // Animate
        requestAnimationFrame(() => {
            particle.style.transition = 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            particle.style.opacity = '1';
            particle.style.transform = `translate(${tx}px, ${ty}px) scale(0) rotate(${Math.random() * 360}deg)`;

            setTimeout(() => {
                particle.style.opacity = '0';
            }, 400);

            setTimeout(() => particle.remove(), 1200);
        });
    }

    // Hide the heart
    loadingHeart.style.transition = 'all 0.3s ease';
    loadingHeart.style.transform = 'scale(2)';
    loadingHeart.style.opacity = '0';
}

// ═══════════════════════════════════════════════════════════════
// INITIALIZE ALL EFFECTS
// ═══════════════════════════════════════════════════════════════
function initAllEffects() {
    createNightSky();
    createFireflies();
    createGoldenParticles();
    createFloatingHearts();
    createRoseBlooms();
    createFallingPetals();
    createButterflies();
    createBalloons();
    createSparkles();
    initCursorEffects();
    initMouseTrail();
    initScrollReveal();
    initTypingAnimation();
    initLoveCounter();
    initQuoteRotation();
    initWishes();
    initInfiniteHearts();
    initEndingAnimation();
    initMusic();
}

// ═══════════════════════════════════════════════════════════════
// NIGHT SKY - Stars & Moon
// ═══════════════════════════════════════════════════════════════
function createNightSky() {
    const sky = document.getElementById('night-sky');
    if (!sky) return;

    // Create stars
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--duration', (2 + Math.random() * 4) + 's');
        star.style.setProperty('--delay', Math.random() * 4 + 's');
        star.style.setProperty('--min-opacity', (0.2 + Math.random() * 0.3).toString());
        star.style.setProperty('--max-opacity', (0.7 + Math.random() * 0.3).toString());
        sky.appendChild(star);
    }
}

// ═══════════════════════════════════════════════════════════════
// FIREFLIES
// ═══════════════════════════════════════════════════════════════
function createFireflies() {
    const sky = document.getElementById('night-sky');
    if (!sky) return;

    for (let i = 0; i < 20; i++) {
        const firefly = document.createElement('div');
        firefly.className = 'firefly';
        firefly.style.left = Math.random() * 100 + '%';
        firefly.style.top = Math.random() * 100 + '%';
        firefly.style.setProperty('--duration', (6 + Math.random() * 8) + 's');
        firefly.style.setProperty('--delay', Math.random() * 6 + 's');
        firefly.style.setProperty('--dx1', (Math.random() * 100 - 50) + 'px');
        firefly.style.setProperty('--dy1', (Math.random() * 100 - 50) + 'px');
        firefly.style.setProperty('--dx2', (Math.random() * 150 - 75) + 'px');
        firefly.style.setProperty('--dy2', (Math.random() * 150 - 75) + 'px');
        firefly.style.setProperty('--dx3', (Math.random() * 100 - 50) + 'px');
        firefly.style.setProperty('--dy3', (Math.random() * 100 - 50) + 'px');
        sky.appendChild(firefly);
    }
}

// ═══════════════════════════════════════════════════════════════
// GOLDEN PARTICLES
// ═══════════════════════════════════════════════════════════════
function createGoldenParticles() {
    const sky = document.getElementById('night-sky');
    if (!sky) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'golden-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.setProperty('--size', (1 + Math.random() * 3) + 'px');
        particle.style.setProperty('--duration', (8 + Math.random() * 10) + 's');
        particle.style.setProperty('--delay', Math.random() * 8 + 's');
        sky.appendChild(particle);
    }
}

// ═══════════════════════════════════════════════════════════════
// FLOATING HEARTS
// ═══════════════════════════════════════════════════════════════
function createFloatingHearts() {
    const sky = document.getElementById('night-sky');
    if (!sky) return;
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '🩷'];

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'float-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.setProperty('--size', (0.8 + Math.random() * 1) + 'rem');
        heart.style.setProperty('--duration', (10 + Math.random() * 15) + 's');
        heart.style.setProperty('--delay', Math.random() * 12 + 's');
        sky.appendChild(heart);
    }
}

// ═══════════════════════════════════════════════════════════════
// BLOOMING ROSES
// ═══════════════════════════════════════════════════════════════
function createRoseBlooms() {
    const sky = document.getElementById('night-sky');
    if (!sky) return;

    for (let i = 0; i < 8; i++) {
        const rose = document.createElement('div');
        rose.className = 'rose-bloom';
        rose.textContent = '🌹';
        rose.style.left = Math.random() * 100 + '%';
        rose.style.top = Math.random() * 100 + '%';
        rose.style.setProperty('--delay', (i * 2 + Math.random() * 3) + 's');
        sky.appendChild(rose);
    }
}

// ═══════════════════════════════════════════════════════════════
// FALLING ROSE PETALS
// ═══════════════════════════════════════════════════════════════
function createFallingPetals() {
    const petalColors = ['#ff6b8a', '#ff85a1', '#ff9eb8', '#e05780', '#c74b7a'];

    for (let i = 0; i < 12; i++) {
        const petal = document.createElement('div');
        petal.className = 'rose-petal';
        petal.innerHTML = `<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="8" ry="5" fill="${petalColors[i % petalColors.length]}" opacity="0.7" transform="rotate(${Math.random() * 60 - 30} 10 10)"/></svg>`;
        petal.style.left = Math.random() * 100 + '%';
        petal.style.setProperty('--size', (15 + Math.random() * 15) + 'px');
        petal.style.setProperty('--duration', (8 + Math.random() * 8) + 's');
        petal.style.setProperty('--delay', Math.random() * 10 + 's');
        petal.style.setProperty('--sway', (30 + Math.random() * 60) + 'px');
        document.body.appendChild(petal);
    }
}

// ═══════════════════════════════════════════════════════════════
// BUTTERFLIES
// ═══════════════════════════════════════════════════════════════
function createButterflies() {
    const butterflies = ['🦋', '🦋', '🦋'];

    for (let i = 0; i < 5; i++) {
        const butterfly = document.createElement('div');
        butterfly.className = 'butterfly';
        butterfly.textContent = butterflies[i % butterflies.length];
        butterfly.style.left = Math.random() * 80 + 10 + '%';
        butterfly.style.top = Math.random() * 80 + 10 + '%';
        butterfly.style.setProperty('--duration', (12 + Math.random() * 10) + 's');
        butterfly.style.setProperty('--delay', Math.random() * 8 + 's');
        butterfly.style.setProperty('--dx1', (Math.random() * 200 - 100) + 'px');
        butterfly.style.setProperty('--dy1', (Math.random() * 200 - 100) + 'px');
        butterfly.style.setProperty('--dx2', (Math.random() * 300 - 150) + 'px');
        butterfly.style.setProperty('--dy2', (Math.random() * 200 - 100) + 'px');
        butterfly.style.setProperty('--dx3', (Math.random() * 200 - 100) + 'px');
        butterfly.style.setProperty('--dy3', (Math.random() * 200 - 100) + 'px');
        document.body.appendChild(butterfly);
    }
}

// ═══════════════════════════════════════════════════════════════
// FLOATING BALLOONS
// ═══════════════════════════════════════════════════════════════
function createBalloons() {
    const balloonEmojis = ['🎈', '🎈', '🎈', '🩷', '❤️'];

    for (let i = 0; i < 6; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
        balloon.style.left = Math.random() * 90 + 5 + '%';
        balloon.style.setProperty('--duration', (15 + Math.random() * 15) + 's');
        balloon.style.setProperty('--delay', Math.random() * 20 + 's');
        document.body.appendChild(balloon);
    }
}

// ═══════════════════════════════════════════════════════════════
// SPARKLES
// ═══════════════════════════════════════════════════════════════
function createSparkles() {
    const container = document.querySelector('.sparkle-container');
    if (!container) return;

    for (let i = 0; i < 40; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle-dot';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.setProperty('--delay', Math.random() * 4 + 's');
        container.appendChild(sparkle);
    }
}

// ═══════════════════════════════════════════════════════════════
// CURSOR GLOW EFFECT
// ═══════════════════════════════════════════════════════════════
function initCursorEffects() {
    if (window.innerWidth <= 768) return;

    const cursorGlow = document.querySelector('.cursor-glow');
    const cursorDot = document.querySelector('.cursor-dot');
    if (!cursorGlow || !cursorDot) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    // Smooth cursor follow
    function animateCursor() {
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Expand cursor on hover of interactive elements
    document.querySelectorAll('button, a, .gallery-item, .glass-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursorGlow.classList.add('expanded'));
        el.addEventListener('mouseleave', () => cursorGlow.classList.remove('expanded'));
    });
}

// ═══════════════════════════════════════════════════════════════
// MOUSE TRAIL HEARTS
// ═══════════════════════════════════════════════════════════════
function initMouseTrail() {
    const hearts = ['❤️', '💕', '💖', '💗', '✨'];
    let lastTime = 0;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < 100) return; // Throttle
        lastTime = now;

        const heart = document.createElement('div');
        heart.className = 'mouse-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
        heart.style.setProperty('--dy', -(30 + Math.random() * 60) + 'px');
        heart.style.setProperty('--rot', (Math.random() * 360) + 'deg');
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 1500);
    });
}

// ═══════════════════════════════════════════════════════════════
// SCROLL REVEAL ANIMATIONS
// ═══════════════════════════════════════════════════════════════
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}

// ═══════════════════════════════════════════════════════════════
// TYPING ANIMATION
// ═══════════════════════════════════════════════════════════════
function initTypingAnimation() {
    const typingEl = document.getElementById('hero-typing-text');
    if (!typingEl) return;

    const text = "Today the world celebrates the day the most beautiful chapter of my life began.";
    let i = 0;

    // Wait for hero animations to complete
    setTimeout(() => {
        function typeChar() {
            if (i < text.length) {
                typingEl.textContent = text.substring(0, i + 1);
                i++;
                setTimeout(typeChar, 40 + Math.random() * 40);
            }
        }
        typeChar();
    }, 2500);
}

// ═══════════════════════════════════════════════════════════════
// SURPRISE 1 - Heart Opens, Fireworks, Confetti
// ═══════════════════════════════════════════════════════════════
function triggerSurprise() {
    const overlay = document.getElementById('surprise-overlay');
    if (!overlay) return;

    overlay.style.display = 'flex';
    requestAnimationFrame(() => {
        overlay.classList.add('active');
    });

    // Fireworks
    setTimeout(() => {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => createFirework(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight * 0.6
            ), i * 400);
        }
    }, 800);

    // Confetti
    setTimeout(() => createConfetti(80), 1200);

    // Glowing roses
    setTimeout(() => {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const rose = document.createElement('div');
                rose.className = 'glow-rose';
                rose.textContent = '🌹';
                rose.style.left = (10 + Math.random() * 80) + '%';
                rose.style.top = (20 + Math.random() * 60) + '%';
                overlay.appendChild(rose);
                setTimeout(() => rose.remove(), 3000);
            }, i * 200);
        }
    }, 1500);
}

function closeSurprise() {
    const overlay = document.getElementById('surprise-overlay');
    if (!overlay) return;
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 500);
}

// ═══════════════════════════════════════════════════════════════
// FIREWORKS
// ═══════════════════════════════════════════════════════════════
function createFirework(x, y) {
    const colors = ['#ff6b8a', '#ffd700', '#c8b6ff', '#ff85a1', '#b76e79', '#ffffff', '#ff9eb8'];
    const container = document.createElement('div');
    container.className = 'firework';
    container.style.left = x + 'px';
    container.style.top = y + 'px';

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 6px ${particle.style.background}`;
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = 50 + Math.random() * 100;
        particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
        particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');
        container.appendChild(particle);
    }

    document.body.appendChild(container);
    setTimeout(() => container.remove(), 1500);
}

// ═══════════════════════════════════════════════════════════════
// CONFETTI
// ═══════════════════════════════════════════════════════════════
function createConfetti(count) {
    const colors = ['#ff6b8a', '#ffd700', '#c8b6ff', '#ff85a1', '#b76e79', '#e05780', '#ff9eb8', '#daa5ac'];
    const shapes = ['square', 'circle'];

    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
        confetti.style.setProperty('--size', (5 + Math.random() * 10) + 'px');
        confetti.style.setProperty('--duration', (2 + Math.random() * 2) + 's');
        confetti.style.setProperty('--rot', (360 + Math.random() * 720) + 'deg');
        if (shapes[Math.floor(Math.random() * shapes.length)] === 'circle') {
            confetti.style.borderRadius = '50%';
        }
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// ═══════════════════════════════════════════════════════════════
// LOVE COUNTER - Live Timer
// ═══════════════════════════════════════════════════════════════
function initLoveCounter() {
    function updateCounter() {
        const now = new Date();
        const diff = now - LOVE_START_DATE;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        const daysEl = document.getElementById('counter-days');
        const hoursEl = document.getElementById('counter-hours');
        const minutesEl = document.getElementById('counter-minutes');
        const secondsEl = document.getElementById('counter-seconds');

        if (daysEl) daysEl.textContent = days;
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCounter();
    setInterval(updateCounter, 1000);
}

// ═══════════════════════════════════════════════════════════════
// ROMANTIC QUOTES ROTATION
// ═══════════════════════════════════════════════════════════════
function initQuoteRotation() {
    const quotes = [
        "You are my favorite notification. ❤️",
        "You are the best part of my every tomorrow. 💕",
        "My forever begins with you. 💖",
        "You are my peace. 🌸",
        "In your smile, I find my paradise. ✨",
        "Every love story is beautiful, but ours is my favorite. 💗",
        "You are my today and all of my tomorrows. 🌹",
        "With you, even silence speaks love. 💝",
        "You are the answer to every prayer. 🤲",
        "My heart found its home in you. 🏡"
    ];

    const quoteEl = document.getElementById('quote-text');
    if (!quoteEl) return;
    let currentIndex = 0;

    setInterval(() => {
        quoteEl.classList.add('fading');
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % quotes.length;
            quoteEl.textContent = quotes[currentIndex];
            quoteEl.classList.remove('fading');
        }, 500);
    }, 5000);
}

// ═══════════════════════════════════════════════════════════════
// FLOATING WISHES
// ═══════════════════════════════════════════════════════════════
function initWishes() {
    const wishes = [
        { text: "May your smile never fade ❤️", x: '5%', y: '15%' },
        { text: "May all your dreams come true 🌸", x: '50%', y: '5%' },
        { text: "Stay happy forever 🌹", x: '20%', y: '55%' },
        { text: "Always keep shining ✨", x: '60%', y: '45%' },
        { text: "Be blessed always 💖", x: '10%', y: '75%' },
        { text: "Love you forever 💕", x: '55%', y: '70%' },
    ];

    const container = document.getElementById('wishes-container');
    if (!container) return;

    wishes.forEach((wish, i) => {
        const el = document.createElement('div');
        el.className = 'floating-wish reveal';
        el.textContent = wish.text;
        el.style.left = wish.x;
        el.style.top = wish.y;
        el.style.setProperty('--duration', (4 + Math.random() * 3) + 's');
        el.style.setProperty('--delay', (i * 0.5) + 's');
        container.appendChild(el);
    });

    // Re-observe new elements
    setTimeout(initScrollReveal, 100);
}

// ═══════════════════════════════════════════════════════════════
// PHOTO GALLERY
// ═══════════════════════════════════════════════════════════════
function openLightbox(src) {
    const lightbox = document.getElementById('gallery-lightbox');
    const img = document.getElementById('lightbox-img');
    if (!lightbox || !img) return;

    img.src = src;
    lightbox.style.display = 'flex';
    requestAnimationFrame(() => {
        lightbox.classList.add('active');
    });

    // Floating hearts in lightbox
    const heartsContainer = lightbox.querySelector('.lightbox-hearts');
    if (heartsContainer) {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'float-heart';
                heart.textContent = ['❤️', '💕', '💖'][Math.floor(Math.random() * 3)];
                heart.style.left = Math.random() * 100 + '%';
                heart.style.setProperty('--size', '1rem');
                heart.style.setProperty('--duration', (4 + Math.random() * 4) + 's');
                heart.style.setProperty('--delay', '0s');
                heartsContainer.appendChild(heart);
                setTimeout(() => heart.remove(), 8000);
            }, i * 300);
        }
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox) return;
    lightbox.classList.remove('active');
    setTimeout(() => {
        lightbox.style.display = 'none';
    }, 400);
}

// ═══════════════════════════════════════════════════════════════
// SURPRISE GIFT
// ═══════════════════════════════════════════════════════════════
function openGift() {
    const overlay = document.getElementById('gift-overlay');
    if (!overlay) return;

    overlay.style.display = 'flex';
    requestAnimationFrame(() => {
        overlay.classList.add('active');
    });

    // Golden particles
    setTimeout(() => {
        for (let i = 0; i < 40; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'heart-particle';
                particle.textContent = ['✨', '⭐', '💫'][Math.floor(Math.random() * 3)];
                particle.style.left = '50%';
                particle.style.top = '40%';
                particle.style.opacity = '1';
                particle.style.fontSize = (0.5 + Math.random() * 1) + 'rem';

                const angle = (Math.PI * 2 * i) / 40;
                const velocity = 60 + Math.random() * 150;
                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;

                overlay.appendChild(particle);

                requestAnimationFrame(() => {
                    particle.style.transition = 'all 1.5s ease-out';
                    particle.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
                    particle.style.opacity = '0';
                    setTimeout(() => particle.remove(), 1500);
                });
            }, i * 30);
        }
    }, 500);

    // Hearts
    setTimeout(() => {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'heart-particle';
                heart.textContent = ['❤️', '💕', '💖'][Math.floor(Math.random() * 3)];
                heart.style.left = (20 + Math.random() * 60) + '%';
                heart.style.top = (20 + Math.random() * 60) + '%';
                heart.style.opacity = '1';
                heart.style.fontSize = '1.5rem';

                overlay.appendChild(heart);

                requestAnimationFrame(() => {
                    heart.style.transition = 'all 2s ease-out';
                    heart.style.transform = `translateY(-100px) scale(0)`;
                    heart.style.opacity = '0';
                    setTimeout(() => heart.remove(), 2000);
                });
            }, i * 100);
        }
    }, 800);
}

function closeGift() {
    const overlay = document.getElementById('gift-overlay');
    if (!overlay) return;
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 500);
}

// ═══════════════════════════════════════════════════════════════
// INFINITE HEARTS (Final Section)
// ═══════════════════════════════════════════════════════════════
function initInfiniteHearts() {
    const container = document.querySelector('.infinite-hearts');
    if (!container) return;

    const hearts = ['❤️', '💕', '💖', '💗', '💝', '🩷'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'float-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '0';
        heart.style.setProperty('--size', (0.8 + Math.random() * 0.6) + 'rem');
        heart.style.setProperty('--duration', (3 + Math.random() * 4) + 's');
        heart.style.setProperty('--delay', '0s');
        container.appendChild(heart);

        setTimeout(() => heart.remove(), 7000);
    }, 500);
}

// ═══════════════════════════════════════════════════════════════
// ENDING ANIMATION
// ═══════════════════════════════════════════════════════════════
function initEndingAnimation() {
    const endingSection = document.getElementById('ending-surprise');
    if (!endingSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Fireworks
                for (let i = 0; i < 8; i++) {
                    setTimeout(() => createFirework(
                        Math.random() * window.innerWidth,
                        Math.random() * window.innerHeight * 0.5
                    ), i * 500);
                }

                // Confetti
                setTimeout(() => createConfetti(100), 1000);

                // Rose petals rain
                setTimeout(() => {
                    for (let i = 0; i < 30; i++) {
                        setTimeout(() => {
                            const petal = document.createElement('div');
                            petal.className = 'rose-petal';
                            petal.innerHTML = `<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="8" ry="5" fill="${['#ff6b8a', '#ff85a1', '#e05780'][Math.floor(Math.random()*3)]}" opacity="0.7"/></svg>`;
                            petal.style.left = Math.random() * 100 + '%';
                            petal.style.setProperty('--size', (15 + Math.random() * 15) + 'px');
                            petal.style.setProperty('--duration', (4 + Math.random() * 4) + 's');
                            petal.style.setProperty('--delay', '0s');
                            petal.style.setProperty('--sway', (30 + Math.random() * 40) + 'px');
                            document.body.appendChild(petal);
                            setTimeout(() => petal.remove(), 8000);
                        }, i * 150);
                    }
                }, 500);

                // Golden particles burst
                setTimeout(() => {
                    for (let i = 0; i < 50; i++) {
                        const p = document.createElement('div');
                        p.className = 'heart-particle';
                        p.textContent = ['✨', '⭐', '💫', '❤️'][Math.floor(Math.random() * 4)];
                        p.style.left = '50%';
                        p.style.top = '50%';
                        p.style.opacity = '1';
                        p.style.fontSize = (0.6 + Math.random() * 0.8) + 'rem';
                        p.style.position = 'fixed';

                        const angle = (Math.PI * 2 * i) / 50;
                        const vel = 80 + Math.random() * 200;
                        const tx = Math.cos(angle) * vel;
                        const ty = Math.sin(angle) * vel;

                        document.body.appendChild(p);
                        requestAnimationFrame(() => {
                            p.style.transition = 'all 2s ease-out';
                            p.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
                            p.style.opacity = '0';
                            setTimeout(() => p.remove(), 2000);
                        });
                    }
                }, 2000);

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(endingSection);
}

// ═══════════════════════════════════════════════════════════════
// BACKGROUND MUSIC
// ═══════════════════════════════════════════════════════════════
function initMusic() {
    const audio = document.getElementById('bg-music');
    const toggle = document.getElementById('music-toggle');
    if (!audio || !toggle) return;

    let isPlaying = false;

    // Smooth fade-in volume
    audio.volume = 0;

    toggle.addEventListener('click', () => {
        if (isPlaying) {
            // Fade out
            let vol = audio.volume;
            const fadeOut = setInterval(() => {
                vol -= 0.05;
                if (vol <= 0) {
                    vol = 0;
                    audio.pause();
                    clearInterval(fadeOut);
                }
                audio.volume = vol;
            }, 50);
            toggle.textContent = '🔇';
            toggle.classList.remove('playing');
            isPlaying = false;
        } else {
            audio.play().then(() => {
                // Fade in
                let vol = 0;
                const fadeIn = setInterval(() => {
                    vol += 0.02;
                    if (vol >= 0.5) {
                        vol = 0.5;
                        clearInterval(fadeIn);
                    }
                    audio.volume = vol;
                }, 50);
                toggle.textContent = '🎵';
                toggle.classList.add('playing');
                isPlaying = true;
            }).catch(() => {
                // Auto-play blocked
                console.log('Audio autoplay blocked. Click to play.');
            });
        }
    });

    // Try auto-play on first user interaction
    document.addEventListener('click', function autoPlay() {
        if (!isPlaying) {
            audio.play().then(() => {
                let vol = 0;
                const fadeIn = setInterval(() => {
                    vol += 0.02;
                    if (vol >= 0.5) {
                        vol = 0.5;
                        clearInterval(fadeIn);
                    }
                    audio.volume = vol;
                }, 50);
                toggle.textContent = '🎵';
                toggle.classList.add('playing');
                isPlaying = true;
            }).catch(() => {});
        }
        document.removeEventListener('click', autoPlay);
    }, { once: true });
}

// ═══════════════════════════════════════════════════════════════
// RIPPLE BUTTON EFFECT
// ═══════════════════════════════════════════════════════════════
document.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = button.getBoundingClientRect();
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top = (e.clientY - rect.top) + 'px';
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
});

// ═══════════════════════════════════════════════════════════════
// 3D CARD TILT EFFECT
// ═══════════════════════════════════════════════════════════════
document.querySelectorAll('.card-3d').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});
