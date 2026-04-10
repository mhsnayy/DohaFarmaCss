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
        offerForm.addEventListener('submit', function (e) {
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
    const handleSubmit = async (event) => {
        event.preventDefault();

        // DİKKAT: Ana domain değil, oluşturduğumuz API endpointi!
        const BACKEND_URL = "https://pafow.vercel.app/api/contact";

        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData.entries());

        try {
            // Form submit butonunu disable et ki kullanıcı art arda basamasın
            const submitBtn = event.target.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = "GÖNDERİLİYOR...";

            console.log(data)

            const response = await fetch(BACKEND_URL, {
                method: 'POST',
                headers: { // 'header' yazmıştın, doğrusu 'headers'
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            // Başarılı senaryo: Formu gizle, success mesajını göster
            document.getElementById('form-wrapper').classList.remove('active-form');
            document.getElementById('success-wrapper').classList.add('active');

        } catch (error) {
            console.error("Ağ Hatası:", error);
            alert("Gönderim sırasında bir hata oluştu. Lütfen tekrar deneyin.");
        } finally {
            // Butonu eski haline getir
            const submitBtn = event.target.querySelector('button[type="submit"]');
            submitBtn.disabled = false;
            submitBtn.textContent = "GÖNDER";
        }
    }

    // Event listener'ı forma bağlamayı unutma
    document.getElementById('offer-form').addEventListener('submit', handleSubmit);
});