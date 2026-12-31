
// ===================================
// NEW YEAR 2027 COUNTDOWN
// ===================================

// Midnight on January 1, 2027, Indian Standard Time.
const targetDate = new Date("2027-01-01T00:00:00+05:30").getTime();

let celebrationStarted = false;

// HTML elements
const lockScreen = document.getElementById("lockScreen");
const celebration = document.getElementById("celebration");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

// Add leading zero
function twoDigits(number) {
    return String(number).padStart(2, "0");
}

// Countdown function
function updateCountdown() {
    const now = Date.now();
    const distance = targetDate - now;

    // Unlock when midnight arrives
    if (distance <= 0) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        startCelebration();
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    daysElement.textContent = twoDigits(days);
    hoursElement.textContent = twoDigits(hours);
    minutesElement.textContent = twoDigits(minutes);
    secondsElement.textContent = twoDigits(seconds);
}


// ===================================
// UNLOCK THE SURPRISE
// ===================================

function startCelebration() {
    if (celebrationStarted) return;

    celebrationStarted = true;

    lockScreen.classList.add("hidden");
    celebration.classList.remove("hidden");

    startFloatingEffects();
    launchFireworks();
}

// Run countdown immediately and every second
updateCountdown();
setInterval(updateCountdown, 1000);


// ===================================
// GIFT / PHOTO REVEAL
// ===================================

const photoButton = document.getElementById("photoButton");
const photoFrame = document.getElementById("photoFrame");
const couplePhoto = document.getElementById("couplePhoto");
const giftIcon = document.getElementById("giftIcon");

photoButton.addEventListener("click", function () {

    if (!celebrationStarted) {
        alert("Your surprise is still locked! Wait until midnight ❤️");
        return;
    }

    const imageURL = couplePhoto.getAttribute("src");

    if (
        !imageURL ||
        imageURL.includes("PASTE_YOUR_DIRECT_IMAGE_URL_HERE")
    ) {
        alert("Please add your direct photo link in index.html first.");
        return;
    }

    if (photoFrame.classList.contains("hidden")) {
        photoFrame.classList.remove("hidden");
        giftIcon.textContent = "🎉";
        photoButton.textContent = "❤️ Close Our Special Gift";

        photoFrame.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        if (couplePhoto.complete && couplePhoto.naturalWidth === 0) {
            alert("Your photo could not load. Please check the image link.");
        }
    } else {
        photoFrame.classList.add("hidden");
        giftIcon.textContent = "🎁";
        photoButton.textContent = "🎁 Open Our Special Gift";
    }
});

couplePhoto.addEventListener("error", function () {
    console.error("The couple photo could not be loaded. Check its direct image URL.");
});


// ===================================
// LOVE LETTER REVEAL
// ===================================

const letterButton = document.getElementById("letterButton");
const loveLetter = document.getElementById("loveLetter");

letterButton.addEventListener("click", function () {

    if (!celebrationStarted) {
        alert("Your love letter is locked until midnight! 💌");
        return;
    }

    loveLetter.classList.toggle("hidden");

    if (loveLetter.classList.contains("hidden")) {
        letterButton.textContent = "💌 Open My Love Letter";
    } else {
        letterButton.textContent = "❤️ Close My Love Letter";

        loveLetter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
});


// ===================================
// BACKGROUND MUSIC
// ===================================

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async function () {

    if (!celebrationStarted) {
        alert("Music will be available after midnight! 🎵");
        return;
    }

    if (music.paused) {
        try {
            await music.play();
            musicButton.textContent = "⏸ Pause Music";
        } catch (error) {
            alert("Please check that your MP3 file is in the project folder.");
        }
    } else {
        music.pause();
        musicButton.textContent = "🎵 Play Romantic Music";
    }
});


// ===================================
// STARS
// ===================================

function createStars() {
    const stars = document.getElementById("stars");

    for (let i = 0; i < 100; i++) {
        const star = document.createElement("div");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";

        stars.appendChild(star);
    }
}

createStars();


// ===================================
// FLOATING HEARTS AND ROSE PETALS
// ===================================

function createFloatingItem() {
    const container = document.getElementById("petals");

    const item = document.createElement("div");
    const emojis = ["❤️", "💕", "💗", "🌹", "🌸", "💖"];

    item.className = "floating";
    item.textContent = emojis[
        Math.floor(Math.random() * emojis.length)
    ];

    item.style.left = Math.random() * 100 + "%";
    item.style.fontSize = (15 + Math.random() * 22) + "px";
    item.style.animationDuration = (6 + Math.random() * 7) + "s";

    container.appendChild(item);

    setTimeout(function () {
        item.remove();
    }, 14000);
}

let floatingInterval = null;

function startFloatingEffects() {
    if (floatingInterval) return;

    floatingInterval = setInterval(createFloatingItem, 450);
}


// ===================================
// FIREWORKS
// ===================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworksRunning = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.55;
    const hue = Math.random() * 360;

    for (let i = 0; i < 55; i++) {
        const angle = Math.PI * 2 * i / 55;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 75,
            hue: hue
        });
    }
}

function animateFireworks() {
    if (!fireworksRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        ctx.fillStyle =
            `hsla(${p.hue}, 100%, 70%, ${p.life / 75})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
    });

    particles = particles.filter(function (p) {
        return p.life > 0;
    });

    requestAnimationFrame(animateFireworks);
}

function launchFireworks() {
    if (fireworksRunning) return;

    fireworksRunning = true;

    setInterval(createFirework, 850);
    animateFireworks();
}
