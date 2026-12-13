document.addEventListener('DOMContentLoaded', () => {
    const screen1 = document.getElementById('screen1');
    const screen2 = document.getElementById('screen2');
    const openLetterBtn = document.getElementById('openLetterBtn');
    const envelope = document.getElementById('envelope');
    const petalBtn = document.getElementById('petalBtn');

    let isLetterOpen = false;

    // Создаём холст для падающих лепестков и конфетти
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const colors = ['#ff85a2', '#fbb1bd', '#f72585', '#c77dff', '#e0aaff', '#ffd166'];

    function spawnPetals(count = 70) {
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: -20 - Math.random() * 200,
                size: 8 + Math.random() * 10,
                speedY: 1.5 + Math.random() * 2.5,
                speedX: -1.5 + Math.random() * 3,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.08,
                color: colors[Math.floor(Math.random() * colors.length)],
                opacity: 0.85 + Math.random() * 0.15
            });
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
            p.y += p.speedY;
            p.x += p.speedX + Math.sin(p.angle) * 0.6;
            p.angle += p.spin;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
        particles = particles.filter((p) => p.y < canvas.height + 30);
        requestAnimationFrame(animate);
    }
    animate();

    function openLetter() {
        if (isLetterOpen) return;
        isLetterOpen = true;

        if (envelope) envelope.classList.add('open', 'opened');
        spawnPetals(90);

        setTimeout(() => {
            if (screen1) {
                screen1.style.opacity = '0';
                screen1.style.display = 'none';
            }
            if (screen2) {
                screen2.classList.remove('hidden');
                screen2.style.display = 'flex';
                screen2.style.opacity = '1';
            }
        }, 650);
    }

    if (openLetterBtn) openLetterBtn.addEventListener('click', openLetter);
    if (envelope) envelope.addEventListener('click', openLetter);
    if (petalBtn) petalBtn.addEventListener('click', () => spawnPetals(80));
});
