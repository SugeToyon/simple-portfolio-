document.addEventListener("DOMContentLoaded", () => {
    // Tüm animasyon sınıflarını tek seferde topluyoruz (.reveal-up eklendi)
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');

    const observerOptions = {
        root: null, // Tarayıcı penceresini baz alıyoruz
        threshold: 0.15 // Elementin %15'i ekrana girdiğinde animasyon başlasın
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Element ekrana girdiğinde aktif class'ı fırlatıyoruz
                entry.target.classList.add('reveal-active');
                // Animasyon bir kere çalıştıktan sonra observer hafızayı yormasın diye takibi bırakıyor
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Seçtiğimiz tüm elementleri tek tek gözlemciye bağlıyoruz
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
});
// İleride slider'ı tamamen hareketli yapmak istersen buton tetikleyicileri hazır kanka:
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const track = document.querySelector('.reviews-track');

if(nextBtn && prevBtn && track) {
    nextBtn.addEventListener('click', () => {
        track.style.transform = 'translateX(-10px)';
        setTimeout(() => track.style.transform = 'translateX(0)', 200);
    });
    prevBtn.addEventListener('click', () => {
        track.style.transform = 'translateX(10px)';
        setTimeout(() => track.style.transform = 'translateX(0)', 200);
    });
}