document.addEventListener('DOMContentLoaded', () => {
    const navbarContainer = document.getElementById('navbar-container');
    const header = document.getElementById('main-header');
    
    // Mobil Menü Elementleri
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    // Mobil Menü Açma/Kapama Fonksiyonu
    function toggleMenu() {
        const isOpen = mobileMenu.classList.contains('is-open');
        
        if (!isOpen) {
            mobileMenu.classList.add('is-open');
            document.body.style.overflow = 'hidden'; // Arka plan kaymasını engelle
        } else {
            mobileMenu.classList.remove('is-open');
            document.body.style.overflow = ''; // Arka plan kaymasını normale döndür
        }
    }

    // Event Listener'lar
    mobileMenuBtn.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);

    // Header Scroll Efekti
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbarContainer.classList.add('scrolled');
            header.classList.add('scrolled');
        } else {
            navbarContainer.classList.remove('scrolled');
            header.classList.remove('scrolled');
        }
    });

    // --- Offer (Teklif Al) Form Mantığı ---
    const offerForm = document.getElementById('offer-form');
    const formWrapper = document.getElementById('form-wrapper');
    const successWrapper = document.getElementById('success-wrapper');

    // Eğer sayfada bu form elemanları varsa çalıştır (Diğer sayfalarda hata vermemesi için)
    if (offerForm && formWrapper && successWrapper) {
        offerForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            // 1. UI Geçişi: Formu gizle, başarı ekranını göster
            formWrapper.classList.remove('active-form');
            successWrapper.classList.add('is-visible');

            // 2. Kullanıcıyı Mesaja Götür
            setTimeout(() => {
                successWrapper.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }, 50); 
        });
    }
});