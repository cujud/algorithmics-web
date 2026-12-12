const bgm = document.getElementById('bgm');
bgm.volume = 0.4;

// Coba autoplay langsung
bgm.play().catch(() => {
    // Kalau diblokir, putar saat user pertama kali berinteraksi
    const start = () => {
        bgm.play();
        document.removeEventListener('click', start);
        document.removeEventListener('keydown', start);
        document.removeEventListener('touchstart', start);
    };
    document.addEventListener('click', start);
    document.addEventListener('keydown', start);
    document.addEventListener('touchstart', start);
});