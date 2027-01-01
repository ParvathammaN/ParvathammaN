
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // GIFT BOX
    // =================================

    const photoButton = document.getElementById("photoButton");
    const photoFrame = document.getElementById("photoFrame");

    photoButton.addEventListener("click", function () {

        photoFrame.classList.toggle("hidden");

        if (photoFrame.classList.contains("hidden")) {
            photoButton.textContent = "Open Your Gift ❤️";
        } else {
            photoButton.textContent = "Close Your Gift ❤️";
        }

    });


    // =================================
    // LOVE LETTER
    // =================================

    const letterButton = document.getElementById("letterButton");
    const loveLetter = document.getElementById("loveLetter");

    letterButton.addEventListener("click", function () {

        loveLetter.classList.toggle("hidden");

        if (loveLetter.classList.contains("hidden")) {
            letterButton.textContent = "Open Love Letter 💖";
        } else {
            letterButton.textContent = "Close Love Letter 💖";
        }

    });


    // =================================
    // FLOATING HEARTS
    // =================================

    setInterval(function () {

        const heart = document.createElement("div");

        heart.textContent = ["❤️", "💕", "💖", "💗", "🌹"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.position = "fixed";
        heart.style.bottom = "-30px";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = "25px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "3";
        heart.style.animation = "floatUp 7s linear forwards";

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 7000);

    }, 600);


    // =================================
    // FIREWORKS
    // =================================

    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    let particles = [];

    function createFirework() {

        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.6;

        for (let i = 0; i < 35; i++) {

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1;

            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 60
            });

        }
    }

    function animateFireworks() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(function (p) {

            p.x += p.vx;
            p.y += p.vy;
            p.life--;

            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = "#ffb6d9";
            ctx.fill();

        });

        particles = particles.filter(p => p.life > 0);

        requestAnimationFrame(animateFireworks);
    }

    setInterval(createFirework, 1500);

    animateFireworks();

    console.log("Website loaded successfully ❤️");

});
