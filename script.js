/**
 * =============================================
 * KALE BEYAZ EŞYA - JAVASCRIPT DOSYASI
 * =============================================
 * 
 * İÇERİK:
 * 1. Mobil Menü Yönetimi
 * 2. Scroll Animasyonları (AOS)
 * 3. Smooth Scroll (Yumuşak Kaydırma)
 * 4. Aktif Menü Linki Güncelleme
 * 5. Sayaç Animasyonu
 * 6. Ürün Filtreleme
 * 7. Form Doğrulama
 * 8. Yukarı Çık Butonu
 * 9. Header Scroll Efekti
 * =============================================
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // =============================================
    // 1. MOBIL MENÜ YÖNETIMI
    // =============================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            // Menü aç/kapat
            navMenu.classList.toggle('active');
            
            // Buton animasyonu
            this.classList.toggle('active');
            
            // Hamburger animasyonu
            const hamburger = this.querySelector('.hamburger');
            if (this.classList.contains('active')) {
                hamburger.style.transform = 'rotate(45deg)';
                hamburger.style.background = 'transparent';
            } else {
                hamburger.style.transform = 'rotate(0)';
                hamburger.style.background = '';
            }
        });
        
        // Menü linkine tıklandığında menüyü kapat
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }
    
    // =============================================
    // 2. SCROLL ANIMATIONLARI (AOS)
    // =============================================
    // Elementleri gözlemleyip ekrana girdiklerinde animasyon uygula
    
    const animateElements = document.querySelectorAll('[data-aos]');
    
    const observerOptions = {
        root: null,                    // Viewport
        rootMargin: '0px 0px -50px 0px', // Biraz önceden tetikle
        threshold: 0.1                 // %10 görünür olunca
    };
    
    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Gecikme varsa uygula
                const delay = entry.target.dataset.aosDelay || 0;
                
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                
                // Bir kere çalışsın, sonra gözlemlemeyi bırak
                animateOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Tüm animasyonlu elementleri gözlemle
    animateElements.forEach(el => {
        animateOnScroll.observe(el);
    });
    
    // =============================================
    // 3. SMOOTH SCROLL (YUMUŞAK KAYDIRMA)
    // =============================================
    // Sayfa içi linklere tıklayınca yumuşak kaydırma
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Sadece geçerli ID'ler için çalış
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Header yüksekliğini hesaba kat
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // =============================================
    // 4. AKTIF MENÜ LINKI GÜNCELLEME
    // =============================================
    // Scroll pozisyonuna göre aktif menü öğesini belirle
    
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Tüm linklerden active sınıfını kaldır
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // İlgili linke active sınıfı ekle
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    // Scroll event'i dinle
    window.addEventListener('scroll', updateActiveNav);
    // Sayfa yüklenince de kontrol et
    updateActiveNav();
    
    // =============================================
    // 5. SAYAÇ ANIMASYONU
    // =============================================
    // İstatistik sayılarını animasyonlu artır
    
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.getAttribute('data-count'));
                const duration = 2000; // 2 saniye
                const startTime = performance.now();
                
                function updateCount(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Easing fonksiyonu (yavaşça hızlanıp yavaşlar)
                    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                    
                    const currentCount = Math.floor(easeOutQuart * countTo);
                    
                    // Binlik ayraç ekle
                    target.textContent = currentCount.toLocaleString('tr-TR');
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    } else {
                        target.textContent = countTo.toLocaleString('tr-TR') + '+';
                    }
                }
                
                requestAnimationFrame(updateCount);
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });
    
    // =============================================
    // 6. ÜRÜN FILTRELEME
    // =============================================
    // Kategori butonlarına tıklayınca ürünleri filtrele
    
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Aktif butonu güncelle
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    // Göster
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    card.style.display = 'block';
                    
                    setTimeout(() => {
                        card.style.transition = 'all 0.3s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Gizle
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // =============================================
    // 7. FORM DOĞRULAMA
    // =============================================
    // İletişim formunu doğrula ve gönder
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form elemanlarını al
            const name = document.getElementById('name');
            const phone = document.getElementById('phone');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            const privacy = document.getElementById('privacy');
            
            let isValid = true;
            let errors = [];
            
            // İsim doğrulama
            if (!name.value.trim() || name.value.trim().length < 3) {
                isValid = false;
                errors.push('Lütfen geçerli bir ad soyad girin');
                name.style.borderColor = 'var(--color-error)';
            } else {
                name.style.borderColor = '';
            }
            
            // Telefon doğrulama (Türk telefon formatı)
            const phoneRegex = /^[0-9\s\-\(\)\+]{10,}$/;
            if (!phoneRegex.test(phone.value.replace(/\s/g, ''))) {
                isValid = false;
                errors.push('Lütfen geçerli bir telefon numarası girin');
                phone.style.borderColor = 'var(--color-error)';
            } else {
                phone.style.borderColor = '';
            }
            
            // E-posta doğrulama (varsa)
            if (email.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email.value)) {
                    isValid = false;
                    errors.push('Lütfen geçerli bir e-posta adresi girin');
                    email.style.borderColor = 'var(--color-error)';
                } else {
                    email.style.borderColor = '';
                }
            }
            
            // Konu doğrulama
            if (!subject.value) {
                isValid = false;
                errors.push('Lütfen bir konu seçin');
                subject.style.borderColor = 'var(--color-error)';
            } else {
                subject.style.borderColor = '';
            }
            
            // Mesaj doğrulama
            if (!message.value.trim() || message.value.trim().length < 10) {
                isValid = false;
                errors.push('Lütfen en az 10 karakterlik bir mesaj girin');
                message.style.borderColor = 'var(--color-error)';
            } else {
                message.style.borderColor = '';
            }
            
            // Onay checkbox
            if (!privacy.checked) {
                isValid = false;
                errors.push('Lütfen kişisel verilerin korunması politikasını onaylayın');
            }
            
            // Sonuç
            if (isValid) {
                // Başarılı - Form gönderimi simülasyonu
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gönderiliyor...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Gönderildi!';
                    submitBtn.style.background = 'var(--color-success)';
                    
                    // Formu sıfırla
                    contactForm.reset();
                    
                    // Başarı mesajı
                    showNotification('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.', 'success');
                    
                    // Butonu eski haline getir
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                    }, 3000);
                }, 1500);
            } else {
                // Hata mesajı göster
                showNotification(errors[0], 'error');
            }
        });
        
        // Input'lara focus olunca hata stilini kaldır
        const formInputs = contactForm.querySelectorAll('input, textarea, select');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.style.borderColor = '';
            });
        });
    }
    
    // Bildirim göster fonksiyonu
    function showNotification(message, type = 'info') {
        // Var olan bildirimi kaldır
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Yeni bildirim oluştur
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icon = type === 'success' ? 'check-circle' : 
                     type === 'error' ? 'exclamation-circle' : 'info-circle';
        
        notification.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        // Stil ekle
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%) translateY(-20px);
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#1a56db'};
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 12px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            z-index: 10000;
            opacity: 0;
            transition: all 0.3s ease;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        // Animasyonla göster
        requestAnimationFrame(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(-50%) translateY(0)';
        });
        
        // 4 saniye sonra kaldır
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(-50%) translateY(-20px)';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
    
    // =============================================
    // 8. YUKARI ÇIK BUTONU
    // =============================================
    
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // =============================================
    // 9. HEADER SCROLL EFKTI
    // =============================================
    // Scroll yapınca header'a gölge ekle
    
    const header = document.getElementById('header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
            } else {
                header.style.boxShadow = '';
            }
        });
    }
    
    // =============================================
    // 10. ÜRÜN KARTI ETKILEŞIMLERI
    // =============================================
    
    // Hızlı bakış butonu
    document.querySelectorAll('.btn-quickview').forEach(btn => {
        btn.addEventListener('click', function() {
            const productName = this.closest('.product-card').querySelector('.product-name').textContent;
            showNotification(`"${productName}" için hızlı bakış özelliği yakında geliyor!`, 'info');
        });
    });
    
    // Favori butonu
    document.querySelectorAll('.btn-wishlist').forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            
            if (this.classList.contains('active')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.style.background = '#ef4444';
                this.style.color = 'white';
                showNotification('Ürün favorilerinize eklendi!', 'success');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.style.background = '';
                this.style.color = '';
            }
        });
    });
    
    // Sepete ekle butonu
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const productName = this.closest('.product-card').querySelector('.product-name').textContent;
            
            // Animasyon
            this.innerHTML = '<i class="fas fa-check"></i>';
            this.style.background = 'var(--color-success)';
            this.style.color = 'white';
            
            showNotification(`"${productName}" sepete eklendi!`, 'success');
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-shopping-cart"></i>';
                this.style.background = '';
                this.style.color = '';
            }, 2000);
        });
    });
    
    // =============================================
    // 11. PARALLAX EFKTI
    // =============================================
    // Hero arka plan şekillerini scroll'a bağlı hareket ettir
    
    const floatingShapes = document.querySelectorAll('.floating-shape');
    
    if (floatingShapes.length > 0 && !window.matchMedia('(pointer: coarse)').matches) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            
            floatingShapes.forEach((shape, index) => {
                const speed = 0.1 + (index * 0.05);
                shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.02}deg)`;
            });
        });
    }
    
    // =============================================
    // 12. PRELOADER (Opsiyonel)
    // =============================================
    // Sayfa yüklenirken loading göster
    
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
    
    // =============================================
    // 13. TEL INPUT FORMATLAMA
    // =============================================
    // Telefon numarasını otomatik formatla
    
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, ''); // Sadece rakamlar
            
            if (value.length > 0) {
                if (value.length <= 3) {
                    value = value;
                } else if (value.length <= 6) {
                    value = value.slice(0, 3) + ' ' + value.slice(3);
                } else if (value.length <= 9) {
                    value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
                } else {
                    value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 8) + ' ' + value.slice(8, 10);
                }
            }
            
            e.target.value = value;
        });
    }
    
    console.log('🎉 Kale Beyaz Eşya web sitesi başarıyla yüklendi!');
});

// =============================================
// EK FONKSIYONLAR
// =============================================

/**
 * Debounce fonksiyonu - Sık çağrılan fonksiyonları sınırla
 * @param {Function} func - Çalıştırılacak fonksiyon
 * @param {number} wait - Bekleme süresi (ms)
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Lazy Load - Görüntüleri gerektiğinde yükle
 * (Modern tarayıcılarda loading="lazy" kullanılabilir,
 * bu eski tarayıcılar için fallback)
 */
if ('IntersectionObserver' in window && !('loading' in HTMLImageElement.prototype)) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}
