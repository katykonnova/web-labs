/* =========================================================
   Живые анимации и интерактив
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    /* ---------------------------------------------------------
       1. Ripple-эффект при клике на кнопки
       --------------------------------------------------------- */
    const rippleButtons = document.querySelectorAll('.cta-button, .card-btn');

    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    /* ---------------------------------------------------------
       2. Магнитная главная CTA (только на десктопе)
       --------------------------------------------------------- */
    if (!isTouchDevice && !prefersReducedMotion) {
        const magneticBtn = document.querySelector('.cta-button');

        if (magneticBtn) {
            magneticBtn.addEventListener('mousemove', (e) => {
                const rect = magneticBtn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                magneticBtn.style.transform =
                    `translate(${x * 0.18}px, ${y * 0.18}px) scale(1.05)`;
            });

            magneticBtn.addEventListener('mouseleave', () => {
                magneticBtn.style.transform = '';
            });
        }
    }

    /* ---------------------------------------------------------
       3. Staggered pop-in для карточек
       --------------------------------------------------------- */
    const animatedCards = document.querySelectorAll('.tech-card, .preview-card');
    animatedCards.forEach((card, i) => {
        card.style.animationDelay = (0.05 * i) + 's';
    });

    /* ---------------------------------------------------------
       4. Плавающая навигация
       --------------------------------------------------------- */
    (function initFloatingNav() {
        const nav = document.getElementById('floatingNav');
        if (!nav) return;

        const indicator = document.getElementById('navIndicator');
        const items = nav.querySelectorAll('.nav-item');

        // Определяем текущую страницу по URL
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const currentHash = window.location.hash;

        items.forEach(item => {
            const page = item.dataset.page;
            let isActive = false;

            if (page === 'index' && (currentPath === 'index.html' || currentPath === '')) {
                isActive = true;
            } else if (page === 'achievements' && currentPath === 'achievements.html') {
                isActive = true;
            } else if (page === 'tech' && currentPath === 'tech.html') {
                isActive = true;
            } else if (page === 'contacts' && currentHash === '#contacts') {
                isActive = true;
            }

            if (isActive) item.classList.add('active');
            else item.classList.remove('active');
        });

        // Перемещение индикатора
        function moveIndicator(element) {
            if (!element) return;
            const rect = element.getBoundingClientRect();
            const parentRect = element.parentElement.getBoundingClientRect();

            const left = rect.left - parentRect.left;
            const width = rect.width;

            indicator.style.opacity = '1';
            indicator.style.width = width + 'px';
            indicator.style.transform = `translateX(${left}px)`;
        }

        // Инициализация позиции
        const activeItem = nav.querySelector('.nav-item.active');
        if (activeItem) {
            setTimeout(() => moveIndicator(activeItem), 100);
        }

        // Показ/скрытие при скролле
        const scrollThreshold = 100;

        window.addEventListener('scroll', () => {
            if (window.scrollY > scrollThreshold) {
                nav.classList.add('visible');
            } else {
                nav.classList.remove('visible');
            }
        });

        // Клик по пунктам
        items.forEach(item => {
            item.addEventListener('click', () => {
                items.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                moveIndicator(item);
            });
        });

        // Обновление при ресайзе
        window.addEventListener('resize', () => {
            const currentActive = nav.querySelector('.nav-item.active');
            if (currentActive) moveIndicator(currentActive);
        });
    })();

});