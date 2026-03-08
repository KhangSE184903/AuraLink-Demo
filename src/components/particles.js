/**
 * AuraLink Magic Dust Particle System
 * - Floating particles in background
 * - Cursor wind/scatter effect
 */

let canvas, ctx;
let particles = [];
let mouse = { x: -1000, y: -1000, prevX: -1000, prevY: -1000 };
let animId;
const PARTICLE_COUNT = 80;
const CURSOR_PARTICLES = 8;

class Particle {
    constructor(isTrail = false) {
        this.reset(isTrail);
    }

    reset(isTrail = false) {
        if (isTrail) {
            this.x = mouse.x + (Math.random() - 0.5) * 30;
            this.y = mouse.y + (Math.random() - 0.5) * 30;
            this.size = Math.random() * 2.5 + 0.5;
            this.life = 1;
            this.maxLife = 0.6 + Math.random() * 0.6;
            this.decay = 0.015 + Math.random() * 0.015;
            this.isTrail = true;
        } else {
            this.x = Math.random() * (canvas ? canvas.width : window.innerWidth);
            this.y = Math.random() * (canvas ? canvas.height : window.innerHeight);
            this.size = Math.random() * 2.5 + 0.5;
            this.life = 1;
            this.maxLife = 999;
            this.decay = 0;
            this.isTrail = false;
        }

        this.baseSpeedX = (Math.random() - 0.5) * 0.3;
        this.baseSpeedY = -Math.random() * 0.4 - 0.1;
        this.speedX = this.baseSpeedX;
        this.speedY = this.baseSpeedY;
        this.opacity = Math.random() * 0.5 + 0.2;

        // Color: mix of gold and purple
        const colors = [
            { r: 212, g: 175, b: 55 },   // gold
            { r: 240, g: 208, b: 96 },   // light gold
            { r: 168, g: 85, b: 247 },   // purple
            { r: 255, g: 255, b: 255 },  // white
        ];
        const c = colors[Math.floor(Math.random() * colors.length)];
        this.r = c.r;
        this.g = c.g;
        this.b = c.b;

        this.wobbleOffset = Math.random() * Math.PI * 2;
        this.wobbleSpeed = 0.02 + Math.random() * 0.02;
        this.wobbleAmount = 0.3 + Math.random() * 0.5;
    }

    update(time) {
        if (this.isTrail) {
            this.life -= this.decay;
            if (this.life <= 0) return false;
            this.speedY -= 0.02;
            this.x += this.speedX;
            this.y += this.speedY;
            this.size *= 0.98;
            return true;
        }

        // Wobble drift
        this.x += this.speedX + Math.sin(time * this.wobbleSpeed + this.wobbleOffset) * this.wobbleAmount * 0.1;
        this.y += this.speedY;

        // Wind influence from cursor
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const windRadius = 150;

        if (dist < windRadius && dist > 0) {
            const force = (1 - dist / windRadius) * 2;
            this.speedX += (dx / dist) * force * 0.15;
            this.speedY += (dy / dist) * force * 0.15;
        }

        // Dampen back to base speed
        this.speedX += (this.baseSpeedX - this.speedX) * 0.02;
        this.speedY += (this.baseSpeedY - this.speedY) * 0.02;

        // Wrap around edges
        if (this.y < -10) { this.y = canvas.height + 10; this.x = Math.random() * canvas.width; }
        if (this.x < -10) this.x = canvas.width + 10;
        if (this.x > canvas.width + 10) this.x = -10;

        return true;
    }

    draw(ctx, time) {
        const alpha = this.isTrail ? this.opacity * this.life : this.opacity * (0.6 + Math.sin(time + this.wobbleOffset) * 0.4);

        // Glow
        ctx.save();
        ctx.globalAlpha = alpha * 0.3;
        ctx.fillStyle = `rgb(${this.r}, ${this.g}, ${this.b})`;
        ctx.shadowBlur = this.size * 4;
        ctx.shadowColor = `rgb(${this.r}, ${this.g}, ${this.b})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Core dot
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `rgb(${this.r}, ${this.g}, ${this.b})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function spawnCursorParticles() {
    const dx = mouse.x - mouse.prevX;
    const dy = mouse.y - mouse.prevY;
    const speed = Math.sqrt(dx * dx + dy * dy);

    if (speed > 3) {
        const count = Math.min(Math.floor(speed / 8), CURSOR_PARTICLES);
        for (let i = 0; i < count; i++) {
            const p = new Particle(true);
            // Give particles a burst direction opposite to mouse movement
            p.speedX = (Math.random() - 0.5) * 2 - dx * 0.05;
            p.speedY = (Math.random() - 0.5) * 2 - dy * 0.05;
            particles.push(p);
        }
    }
}

export function initMagicDust() {
    canvas = document.getElementById('magic-dust-canvas');
    if (!canvas) return;

    ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Init background particles
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle(false));
    }

    // Mouse tracking
    window.addEventListener('mousemove', (e) => {
        mouse.prevX = mouse.x;
        mouse.prevY = mouse.y;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('touchmove', (e) => {
        mouse.prevX = mouse.x;
        mouse.prevY = mouse.y;
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
    }, { passive: true });

    // Animation
    let time = 0;
    function animate() {
        animId = requestAnimationFrame(animate);
        time += 0.016;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Spawn cursor trail particles
        spawnCursorParticles();

        // Update & draw
        particles = particles.filter(p => p.update(time));
        particles.forEach(p => p.draw(ctx, time));

        // Keep background particle count stable
        const bgCount = particles.filter(p => !p.isTrail).length;
        if (bgCount < PARTICLE_COUNT) {
            particles.push(new Particle(false));
        }
    }

    animate();

    return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', resize);
    };
}
