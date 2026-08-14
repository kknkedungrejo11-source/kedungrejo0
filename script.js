document.addEventListener('DOMContentLoaded', function() {
    // =======================================================
    // 1. FUNGSI SLIDER BACKGROUND (PADA HALAMAN HOME)
    // =======================================================
    const prevSlide = document.getElementById('prevSlide');
    const nextSlide = document.getElementById('nextSlide');
    const heroSlide = document.querySelector('.hero-slide');

    const images = [
        'DSC08000.jpg', // Gambar 1 (Alun-Alun)
        'DSC08413.jpg', // Gambar 2 (Plang Lurah)
        'DSC08009.jpg'  // Gambar 3 (Gapura)
    ];
    let currentImageIdx = 0;

    if (prevSlide && nextSlide && heroSlide) {
        nextSlide.addEventListener('click', () => {
            currentImageIdx = (currentImageIdx + 1) % images.length;
            heroSlide.style.backgroundImage = `url('${images[currentImageIdx]}')`;
        });

        prevSlide.addEventListener('click', () => {
            currentImageIdx = (currentImageIdx - 1 + images.length) % images.length;
            heroSlide.style.backgroundImage = `url('${images[currentImageIdx]}')`;
        });
    }
});