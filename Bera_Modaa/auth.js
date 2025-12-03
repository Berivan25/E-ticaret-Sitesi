document.addEventListener('DOMContentLoaded', () => {
    // Kullanıcı giriş yapmış mı kontrol et
    const token = localStorage.getItem('token');

    // Eğer token varsa ve kullanıcı giris.html'deyse, index.html'e yönlendir
    if (token && window.location.pathname.includes('giris.html')) {
        window.location.href = 'index.html';
        return;
    }

    // Giriş formu gönderimi
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const sifre = document.getElementById('password').value;

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, sifre })
                });
                const data = await response.json();

                if (response.ok) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('userName', data.ad || data.email || 'Hesabım');
                    console.log('Giriş başarılı:', data.email);
                    window.location.href = 'index.html';
                } else {
                    alert(data.message || 'Giriş başarısız, lütfen tekrar deneyin.');
                }
            } catch (error) {
                console.error('Giriş hatası:', error);
                alert('Sunucu hatası, lütfen tekrar deneyin.');
            }
        });
    }

    // Kayıt formu gönderimi
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const ad = document.getElementById('ad').value;
            const soyad = document.getElementById('soyad').value;
            const kullaniciadi = document.getElementById('kullaniciadi').value;
            const telefon = document.getElementById('telefon').value;
            const email = document.getElementById('register-email').value;
            const sifre = document.getElementById('register-password').value;

            try {
                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ad, soyad, kullaniciadi, telefon, email, sifre })
                });
                const data = await response.json();

                if (response.ok) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('userName', data.ad || data.email || 'Hesabım');
                    console.log('Kayıt başarılı:', data.email);
                    window.location.href = 'index.html';
                } else {
                    alert(data.message || 'Kayıt başarısız, lütfen tekrar deneyin.');
                }
            } catch (error) {
                console.error('Kayıt hatası:', error);
                alert('Sunucu hatası, lütfen tekrar deneyin.');
            }
        });
    }

    // Profil menüsünü dinamik olarak ekle (index.html için)
    const profileSection = document.getElementById('profileSection');
    if (token && profileSection) {
        profileSection.innerHTML = `
            <div class="profile-menu">
                <a href="#" class="dropdown-toggle">
                    <i class="bi bi-person"></i>
                    <span id="userName">Hesabım</span>
                </a>
                <div class="dropdown-menu">
                    <a href="uyelik-bilgilerim.html">Üyelik Bilgilerim</a>
                    <a href="siparislerim.html">Siparişlerim</a>
                    <a href="adres-defterim.html">Adres Defterim</a>
                    <a href="hediye-ceklerim.html">Hediye Çeklerim</a>
                    <a href="#" id="logout-button">Çıkış Yap</a>
                </div>
            </div>
        `;

        // Kullanıcı bilgilerini çek
        fetch('http://localhost:5000/api/auth/me', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => response.json())
        .then(data => {
            if (data.ad || data.email) {
                const userNameElement = document.getElementById('userName');
                if (userNameElement) {
                    userNameElement.textContent = data.ad || data.email || 'Hesabım';
                    localStorage.setItem('userName', data.ad || data.email);
                }
            }
        })
        .catch(error => {
            console.error('Kullanıcı bilgisi alınamadı:', error);
        });
    }

    // Çıkış yapma işlevi
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            console.log('Çıkış yapılıyor...');
            localStorage.removeItem('token');
            localStorage.removeItem('userName');
            localStorage.removeItem('userEmail');
            window.location.href = 'giris.html';
        });
    }

    // Slider işlevselliği
    const slider = document.getElementById('productSlider');
    const leftArrow = document.getElementById('leftArrow');
    const rightArrow = document.getElementById('rightArrow');
    const scrollAmount = 300;

    function updateArrows() {
        if (!slider) return;
        const maxScrollLeft = slider.scrollWidth - slider.clientWidth;

        if (slider.scrollLeft > 5) {
            leftArrow.classList.add('show');
        } else {
            leftArrow.classList.remove('show');
        }

        if (slider.scrollLeft < maxScrollLeft - 5) {
            rightArrow.classList.add('show');
        } else {
            rightArrow.classList.remove('show');
        }
    }

    if (slider && leftArrow && rightArrow) {
        rightArrow.addEventListener('click', () => {
            slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        leftArrow.addEventListener('click', () => {
            slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        slider.addEventListener('scroll', updateArrows);

        window.addEventListener('load', () => {
            setTimeout(updateArrows, 300);
        });
    }
});