/* ==========================================================================
   Mohammed Muneeb Kashif — Portfolio
   Advanced interactions: preloader, custom cursor, particle field,
   3D tilt, magnetic buttons, scroll reveal, typed role, counters,
   scroll progress, mobile nav, back-to-top, contact form feedback.
   ========================================================================== */
(() => {
    'use strict';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    /* ---------------------------------------------------------------
       Preloader
    --------------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => preloader && preloader.classList.add('loaded'), 400);
    });
    // Safety fallback in case load event is delayed
    setTimeout(() => preloader && preloader.classList.add('loaded'), 2500);

    /* ---------------------------------------------------------------
       Custom cursor
    --------------------------------------------------------------- */
    if (isFinePointer && !reducedMotion) {
        const dot = document.getElementById('cursorDot');
        const ring = document.getElementById('cursorRing');
        let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
        let ringX = mouseX, ringY = mouseY;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (dot) {
                dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
            }
        });

        function animateRing() {
            ringX += (mouseX - ringX) * 0.18;
            ringY += (mouseY - ringY) * 0.18;
            if (ring) {
                ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
            }
            requestAnimationFrame(animateRing);
        }
        animateRing();

        const hoverTargets = document.querySelectorAll('a, button, [data-tilt], .magnetic, input, textarea');
        hoverTargets.forEach((el) => {
            el.addEventListener('mouseenter', () => ring && ring.classList.add('hovering'));
            el.addEventListener('mouseleave', () => ring && ring.classList.remove('hovering'));
        });
    }

    /* ---------------------------------------------------------------
       Particle field (connected network canvas)
    --------------------------------------------------------------- */
    const canvas = document.getElementById('particleField');
    if (canvas && !reducedMotion) {
        const ctx = canvas.getContext('2d');
        let w, h, particles;
        const DENSITY = 14000; // px^2 per particle
        const MAX_DIST = 130;

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
            const count = Math.min(90, Math.floor((w * h) / DENSITY));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                r: Math.random() * 1.6 + 0.6
            }));
        }
        window.addEventListener('resize', resize);
        resize();

        function step() {
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(165, 180, 252, 0.55)';
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dx = p.x - q.x, dy = p.y - q.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < MAX_DIST) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / MAX_DIST)})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(step);
        }
        step();
    }

    /* ---------------------------------------------------------------
       Scroll progress bar + header scrolled state
    --------------------------------------------------------------- */
    const scrollProgress = document.getElementById('scrollProgress');
    const mainHeader = document.getElementById('mainHeader');
    const backToTop = document.getElementById('backToTop');
    const bttRingFill = document.getElementById('bttRingFill');

    function onScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (scrollProgress) scrollProgress.style.width = pct + '%';
        if (mainHeader) mainHeader.classList.toggle('scrolled', scrollTop > 40);
        if (backToTop) backToTop.classList.toggle('visible', scrollTop > 500);
        if (bttRingFill) {
            const circumference = 100.5;
            bttRingFill.style.strokeDashoffset = circumference - (pct / 100) * circumference;
        }
    }
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        });
    }

    /* ---------------------------------------------------------------
       Mobile nav toggle
    --------------------------------------------------------------- */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const open = navMenu.classList.toggle('open');
            navToggle.classList.toggle('open', open);
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        navMenu.querySelectorAll('.nav-link').forEach((link) => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                navToggle.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ---------------------------------------------------------------
       Active nav link on scroll (IntersectionObserver)
    --------------------------------------------------------------- */
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
        sections.forEach((sec) => navObserver.observe(sec));
    }

    /* ---------------------------------------------------------------
       Scroll reveal
    --------------------------------------------------------------- */
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    if (entry.target.hasAttribute('data-count')) {
                        animateCounter(entry.target);
                    }
                    entry.target.querySelectorAll('[data-count]').forEach(animateCounter);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('in-view'));
    }

    /* ---------------------------------------------------------------
       Counter animation
    --------------------------------------------------------------- */
    const countedEls = new WeakSet();
    function animateCounter(el) {
        if (countedEls.has(el)) return;
        countedEls.add(el);
        const target = parseFloat(el.getAttribute('data-count'));
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const duration = 1400;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = target * eased;
            el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.round(value);
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = decimals > 0 ? target.toFixed(decimals) : target;
        }
        requestAnimationFrame(tick);
    }

    /* ---------------------------------------------------------------
       Typed role rotator
    --------------------------------------------------------------- */
    const typedEl = document.getElementById('typedRole');
    if (typedEl) {
        const roles = [
            'Software Engineering Student',
            'AI Enthusiast',
            'Full Stack Web Developer',
            'Machine Learning Explorer'
        ];
        if (reducedMotion) {
            typedEl.textContent = roles.join(' | ');
        } else {
            let roleIndex = 0, charIndex = 0, deleting = false;

            function typeTick() {
                const current = roles[roleIndex];
                if (!deleting) {
                    charIndex++;
                    typedEl.textContent = current.slice(0, charIndex);
                    if (charIndex === current.length) {
                        deleting = true;
                        return setTimeout(typeTick, 1600);
                    }
                } else {
                    charIndex--;
                    typedEl.textContent = current.slice(0, charIndex);
                    if (charIndex === 0) {
                        deleting = false;
                        roleIndex = (roleIndex + 1) % roles.length;
                    }
                }
                setTimeout(typeTick, deleting ? 35 : 65);
            }
            typedEl.textContent = '';
            setTimeout(typeTick, 500);
        }
    }

    /* ---------------------------------------------------------------
       3D tilt on cards
    --------------------------------------------------------------- */
    if (isFinePointer && !reducedMotion) {
        document.querySelectorAll('[data-tilt]').forEach((card) => {
            const intensity = 8; // max degrees
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                const rotateY = (px - 0.5) * intensity * 2;
                const rotateX = (0.5 - py) * intensity * 2;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
                card.style.setProperty('--glare-x', `${px * 100}%`);
                card.style.setProperty('--glare-y', `${py * 100}%`);
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    /* ---------------------------------------------------------------
       Magnetic buttons
    --------------------------------------------------------------- */
    if (isFinePointer && !reducedMotion) {
        document.querySelectorAll('.magnetic').forEach((btn) => {
            const strength = 0.35;
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const relX = e.clientX - rect.left - rect.width / 2;
                const relY = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    /* ---------------------------------------------------------------
       Contact form — client-side feedback (static site, no backend)
    --------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const statusEl = document.getElementById('formStatus');
        const btnText = document.getElementById('formBtnText');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('#name');
            const email = contactForm.querySelector('#email');
            const message = contactForm.querySelector('#message');
            let valid = true;

            [name, email, message].forEach((field) => {
                const group = field.closest('.form-group');
                group.classList.remove('invalid');
                if (!field.value.trim()) {
                    group.classList.add('invalid');
                    valid = false;
                }
            });

            if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
                email.closest('.form-group').classList.add('invalid');
                valid = false;
            }

            if (!valid) {
                statusEl.textContent = 'Please fill in all fields with a valid email.';
                statusEl.classList.add('error');
                return;
            }

            statusEl.classList.remove('error');
            submitBtn.classList.add('is-sending');
            btnText.textContent = 'Sending...';

            setTimeout(() => {
                submitBtn.classList.remove('is-sending');
                btnText.textContent = 'Send Message';
                statusEl.textContent = `Thanks, ${name.value.trim().split(' ')[0]}! This is a static site demo — please reach out directly via email or LinkedIn for a real response.`;
                contactForm.reset();
            }, 900);
        });
    }
})();
