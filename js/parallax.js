(function () {
    const hero = document.getElementById('hero-parallax');
    const layers = Array.from(document.querySelectorAll('.parallax'));
    if (!hero || layers.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;

    function update() {
        ticking = false;

        const scrollY = window.scrollY || window.pageYOffset || 0;
        const heroHeight = hero.offsetHeight;

        if (scrollY > heroHeight + 200) return;

        for (const el of layers) {
            const speed = parseFloat(el.dataset.speed) || 0;
            el.style.setProperty('--parallax-y', (scrollY * speed).toFixed(2) + 'px');
        }
    }

    function onScroll() {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
})();