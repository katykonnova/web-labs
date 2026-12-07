document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Тёмная тема
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        if (themeToggle) themeToggle.textContent = '🌙';
    } else {
        document.body.classList.add('dark-theme');
        if (themeToggle) themeToggle.textContent = '☀️';
    }
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            themeToggle.textContent = isDark ? '☀️' : '🌙';
        });
    }

    // 2. Бургер-меню
    const burgerBtn = document.getElementById('burgerBtn');
    const fullscreenMenu = document.getElementById('fullscreenMenu');
    const menuLinks = document.querySelectorAll('.menu-link');
    if (burgerBtn && fullscreenMenu) {
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('active');
            fullscreenMenu.classList.toggle('active');
            document.body.style.overflow = fullscreenMenu.classList.contains('active') ? 'hidden' : '';
        });
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove('active');
                fullscreenMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // 3. Кастомный курсор
    if (window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
        const cursorDot = document.createElement('div');
        cursorDot.classList.add('cursor-dot');
        const cursorRing = document.createElement('div');
        cursorRing.classList.add('cursor-ring');
        const cursorFeather = document.createElement('img');
        cursorFeather.src = 'feather.png';
        cursorFeather.classList.add('cursor-feather-img');
        cursorRing.appendChild(cursorFeather);

        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorRing);

        let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX; mouseY = e.clientY;
            cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        });
        function animateRing() {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;
            cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) rotate(-15deg)`;
            requestAnimationFrame(animateRing);
        }
        animateRing();

        const interactiveElements = document.querySelectorAll('a, button, summary, .preview-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    // 4. Скролл-анимации
    const revealElements = document.querySelectorAll('.preview-card, .achievement-card, .tech-card, .section-title');
    if (revealElements.length > 0 && !prefersReducedMotion) {
        revealElements.forEach(el => el.classList.add('reveal-on-scroll'));
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        revealElements.forEach(el => observer.observe(el));
    }

    // 5. 3D-Tilt
    const tiltCards = document.querySelectorAll('.achievement-card, .tech-card');
    if (!prefersReducedMotion) {
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
                const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                card.style.transition = 'none';
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
        });
    }

    // 6. Кнопка "Наверх"
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) scrollTopBtn.classList.add('visible');
            else scrollTopBtn.classList.remove('visible');
        });
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 7. Движение огромного фонового пера
    const giantFeather = document.getElementById('giantFeather');
    if (giantFeather) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            giantFeather.style.transform = `translateY(${scrollY * 0.3}px) rotate(${15 + scrollY / 100}deg)`;
        });
    }

    // 8. Появление книги при открытии карточки-аккордеона
    const achievementCards = document.querySelectorAll('.achievement-card');
    achievementCards.forEach(card => {
        card.addEventListener('toggle', () => {
            // Если карточка открыта, книга становится видимой
            if (card.open) {
                card.classList.add('is-open');
            } else {
                card.classList.remove('is-open');
            }
        });
    });

});

// 9. ПЕРЬЯ, ПЛЫВУЩИЕ ПО ВОЛНАМ
function createSwimmingFeathers() {
    const container = document.getElementById('fireflies-container');
    if (!container) return;

    const count = 15;

    for (let i = 0; i < count; i++) {
        const feather = document.createElement('img');
        feather.src = 'feather.png';
        feather.classList.add('swimming-feather');
        feather.alt = '';

        const size = Math.random() * 25 + 15;
        feather.style.width = size + 'px';

        const speed = Math.random() * 0.5 + 0.2;
        const amplitude = Math.random() * 50 + 30;
        const frequency = Math.random() * 0.01 + 0.005;

        let startX = Math.random() * window.innerWidth;
        let time = Math.random() * 100;

        function animateFeather() {
            time += 0.02;
            let x = (startX + time * speed * 50) % (window.innerWidth + 200);
            let y = window.innerHeight * 0.3 + Math.sin(x * frequency) * amplitude;
            let rotation = Math.cos(x * frequency) * 20;

            feather.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
            requestAnimationFrame(animateFeather);
        }

        animateFeather();
        container.appendChild(feather);
    }
}
createSwimmingFeathers();