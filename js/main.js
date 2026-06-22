/* ================================================
   ABHINAV KUMAR — PORTFOLIO JAVASCRIPT
   Particles, Typewriter, Scroll Effects, Animations
   ================================================ */

'use strict';

// ---- ROLE TYPEWRITER ----
const roles = [
    'AI Prompt Engineer',
    'Social Media Marketer',
    'Graphic Designer',
    'Web Developer'
];

const roleEl = document.getElementById('role-text');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeDelay = 120;

function typeRole() {
    if (!roleEl) return;
    const current = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
        typeDelay = 55;
    } else {
        charIndex++;
        typeDelay = 105;
    }

    roleEl.textContent = current.substring(0, charIndex);

    if (!isDeleting && charIndex === current.length) {
        typeDelay = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        typeDelay = 400;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeRole, typeDelay);
}

// Start typewriter after hero animation
setTimeout(typeRole, 2000);


// ---- NAVBAR SCROLL STATE ----
const navbar = document.getElementById('navbar');

function handleNavScroll() {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();


// ---- MOBILE HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen.toString());
});

// Close menu on nav link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
    }
});


// ---- SCROLL REVEAL (IntersectionObserver) ----
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Stagger sibling reveals
            const siblings = Array.from(entry.target.parentElement?.children || []);
            const idx = siblings.indexOf(entry.target);
            const delay = (idx % 5) * 80;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));


// ---- SKILL BAR ANIMATION ----
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target;
            const targetWidth = fill.getAttribute('data-width');
            // Small stagger per bar
            setTimeout(() => {
                fill.style.width = targetWidth + '%';
            }, 250);
            skillObserver.unobserve(fill);
        }
    });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));


// ---- STAT COUNTER ANIMATION ----
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(el, target, duration = 1500) {
    let start = 0;
    const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
    };
    requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10);
            animateCounter(el, target);
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));


// ---- BACK TO TOP BUTTON ----
const backBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
        backBtn.classList.add('visible');
    } else {
        backBtn.classList.remove('visible');
    }
}, { passive: true });

backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ---- ACTIVE NAV LINK ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(link => {
                link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
            });
        }
    });
}, { threshold: 0.45 });

sections.forEach(s => sectionObserver.observe(s));


// ---- PARTICLE CANVAS ----
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let mouse = { x: -9999, y: -9999 };
let W, H;
const PARTICLE_COUNT = 80;
const CONNECTION_DIST = 130;
const MOUSE_DIST = 140;

function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize, { passive: true });

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
}, { passive: true });

window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
});

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.size = Math.random() * 1.8 + 0.4;
        this.speedX = (Math.random() - 0.5) * 0.35;
        this.speedY = (Math.random() - 0.5) * 0.35;
        this.alpha = Math.random() * 0.5 + 0.2;
        this.color = Math.random() > 0.6 ? '0,212,255' : '57,255,20';
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        // Wrap around
        if (this.x < -10) this.x = W + 10;
        if (this.x > W + 10) this.x = -10;
        if (this.y < -10) this.y = H + 10;
        if (this.y > H + 10) this.y = -10;
        // Mouse repulsion
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_DIST) {
            const force = (MOUSE_DIST - dist) / MOUSE_DIST * 0.4;
            this.x += (dx / dist) * force;
            this.y += (dy / dist) * force;
        }
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }
}
initParticles();

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < CONNECTION_DIST) {
                const alpha = (1 - dist / CONNECTION_DIST) * 0.2;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
                ctx.lineWidth = 0.6;
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
}
animate();


// ---- SMOOTH SECTION SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 70;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});


// ---- NAVBAR ACTIVE LINK STYLE (CSS) ----
const style = document.createElement('style');
style.textContent = `.nav-link.active-link { color: var(--primary); }`;
document.head.appendChild(style);

// ---- ADVANCED 'KHATARNAK' 3D TILT EFFECT FOR GLASS CARDS ----
const tiltCards = document.querySelectorAll('.service-card, .project-card, .cert-card, .stat-card, .timeline-card, .social-card, .contact-card, .skill-group, .btn');

tiltCards.forEach(card => {
    // Inject dynamic glare element if it doesn't exist
    let glare = card.querySelector('.glare');
    if (!glare && !card.classList.contains('btn')) { // skipping buttons for intense glare, relying on pseudo sweep
        glare = document.createElement('div');
        glare.className = 'glare';
        Object.assign(glare.style, {
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '100%',
            background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.4), transparent 50%)',
            pointerEvents: 'none',
            opacity: 0,
            zIndex: 4,
            transition: 'opacity 0.4s ease',
            mixBlendMode: 'overlay'
        });
        card.appendChild(glare);
    }

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Advanced Rotation (Increased limits for extreme effect)
        const rotateX = ((y - centerY) / centerY) * -16; // Max 16deg tilt
        const rotateY = ((x - centerX) / centerX) * 16;

        // 3D Magnetic scale
        card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.06, 1.06, 1.06)`;
        card.style.transition = `transform 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.275)`;

        // Dynamic Glare tracking
        if (glare) {
            glare.style.opacity = '1';
            glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.6) 0%, transparent 60%)`;
        }

        // Update variables for pseudo elements
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });

    card.addEventListener('mouseleave', () => {
        // Smooth bounce back
        card.style.transition = `transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)`;
        card.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        if (glare) {
            glare.style.opacity = '0';
        }
    });

    // Smooth transition re-enable on enter
    card.addEventListener('mouseenter', () => {
        card.style.transition = `transform 0.1s ease`;
    });
});
