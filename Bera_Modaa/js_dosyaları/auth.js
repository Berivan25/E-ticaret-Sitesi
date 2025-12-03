/*document.addEventListener('DOMContentLoaded', () => {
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
});*/
/*document.addEventListener('DOMContentLoaded', async () => {
    // Token'ı al ve kontrol et
    const token = localStorage.getItem('token');
    console.log('Token kontrol ediliyor:', token ? `Token: ${token.substring(0, 20)}...` : 'Token bulunamadı');

    // Giriş yapmış kullanıcı giris.html'deyse index.html'e yönlendir
    if (token && window.location.pathname.includes('giris.html')) {
        console.log('Giriş yapılmış, index.html\'e yönlendiriliyor');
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
                console.log('Giriş isteği gönderiliyor:', email);
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, sifre })
                });
                const data = await response.json();

                if (response.ok) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('userName', data.ad || data.email || 'Hesabım');
                    console.log('Giriş başarılı, token kaydedildi:', data.token.substring(0, 20) + '...');
                    window.location.href = 'index.html';
                } else {
                    console.error('Giriş hatası:', data.message);
                    alert(data.message || 'Giriş başarısız, lütfen tekrar deneyin.');
                }
            } catch (error) {
                console.error('Giriş sırasında hata:', error);
                alert('Sunucu hatası, lütfen tekrar deneyin.');
            }
        });
    }

    // Kayıt formu gönderimi
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const ad = document.getElementById('ad')?.value || '';
            const soyad = document.getElementById('soyad')?.value || '';
            const kullaniciadi = document.getElementById('kullaniciadi')?.value || '';
            const telefon = document.getElementById('telefon')?.value || '';
            const email = document.getElementById('register-email').value;
            const sifre = document.getElementById('register-password').value;

            try {
                console.log('Kayıt isteği gönderiliyor:', email);
                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ad, soyad, kullaniciadi, telefon, email, sifre })
                });
                const data = await response.json();

                if (response.ok) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('userName', data.ad || data.email || 'Hesabım');
                    console.log('Kayıt başarılı, token kaydedildi:', data.token.substring(0, 20) + '...');
                    window.location.href = 'index.html';
                } else {
                    console.error('Kayıt hatası:', data.message);
                    alert(data.message || 'Kayıt başarısız, lütfen tekrar deneyin.');
                }
            } catch (error) {
                console.error('Kayıt sırasında hata:', error);
                alert('Sunucu hatası, lütfen tekrar deneyin.');
            }
        });
    }

    // Modal kapatma fonksiyonu
    function modalKapat() {
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            loginModal.style.display = 'none';
            loginModal.classList.remove('show');
            document.body.classList.remove('modal-open');
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) backdrop.remove();
            console.log('Modal kapatıldı');
        }
    }

    // Modal dışında tıklanınca kapat
    window.onclick = function(event) {
        const loginModal = document.getElementById('loginModal');
        if (event.target === loginModal) {
            modalKapat();
        }
    };

    // Modal kapatma ve giriş yap butonu işlevselliği
    function initializeModal() {
        const loginModal = document.getElementById('loginModal');
        const closeModal = document.getElementById('closeModal');
        const loginButton = document.getElementById('loginButton');

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                modalKapat();
            });
        }

        if (loginButton) {
            loginButton.addEventListener('click', () => {
                console.log('Giriş yap butonuna tıklandı, giris.html\'e yönlendiriliyor');
                window.location.href = 'giris.html';
            });
        }
    }

    // Favori ekleme/kaldırma işlevselliği
    const favoriIkonlari = document.querySelectorAll('.bi-heart');
    console.log('Favori ikonları bulundu:', favoriIkonlari.length);

    async function updateFavoriteIcons() {
        if (!token) {
            console.log('Token yok, favori ikonları sıfırlanıyor');
            favoriIkonlari.forEach(ikon => {
                ikon.classList.remove('bi-heart-fill');
                ikon.classList.add('bi-heart');
                ikon.style.color = '';
            });
            return;
        }

        try {
            console.log('Favoriler çekiliyor, token:', token.substring(0, 20) + '...');
            const res = await fetch('http://localhost:5000/api/auth/favorites', {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                const favoriler = await res.json();
                console.log('Favoriler alındı:', favoriler);

                favoriIkonlari.forEach(ikon => {
                    const productCard = ikon.closest('.product-card');
                    if (!productCard) {
                        console.warn('Ürün kartı bulunamadı:', ikon);
                        return;
                    }
                    const stokKodu = productCard.querySelector('.stok-kodu')?.textContent.replace('Stok Kodu: ', '');
                    const isFavorite = favoriler.some(fav => fav.stokKodu === stokKodu);
                    if (isFavorite) {
                        ikon.classList.remove('bi-heart');
                        ikon.classList.add('bi-heart-fill');
                        ikon.style.color = 'red';
                    } else {
                        ikon.classList.remove('bi-heart-fill');
                        ikon.classList.add('bi-heart');
                        ikon.style.color = '';
                    }
                    console.log(`İkon güncellendi - Stok Kodu: ${stokKodu}, Favori: ${isFavorite}`);
                });
            } else {
                const error = await res.text();
                console.error('Favoriler çekilemedi:', error);
                localStorage.removeItem('token');
                modalKapat();
                window.location.href = 'giris.html';
            }
        } catch (error) {
            console.error('Favori ikonlarını güncellerken hata:', error);
            localStorage.removeItem('token');
            modalKapat();
            window.location.href = 'giris.html';
        }
    }

    // Favori ikonlarına tıklama olayı
    favoriIkonlari.forEach(ikon => {
        ikon.addEventListener('click', async function (e) {
            e.preventDefault();
            const currentToken = localStorage.getItem('token');
            console.log('Favori ikonuna tıklandı, token:', currentToken ? `Bulundu: ${currentToken.substring(0, 20)}...` : 'Bulunamadı');

            if (!currentToken) {
                console.log('Token yok, modal açılıyor');
                const loginModal = document.getElementById('loginModal');
                if (loginModal) {
                    loginModal.style.display = 'block';
                    loginModal.classList.add('show');
                    document.body.classList.add('modal-open');
                    const backdrop = document.createElement('div');
                    backdrop.className = 'modal-backdrop fade show';
                    document.body.appendChild(backdrop);
                    console.log('Modal açıldı');
                } else {
                    console.error('Login modal bulunamadı');
                    alert('Bu özelliği kullanmak için lütfen giriş yapın.');
                }
                return;
            }

            const productCard = ikon.closest('.product-card');
            if (!productCard) {
                console.error('Ürün kartı bulunamadı:', ikon);
                alert('Ürün bilgisi eksik.');
                return;
            }

            const stokKodu = productCard.querySelector('.stok-kodu')?.textContent.replace('Stok Kodu: ', '');
            const urunAdi = productCard.querySelector('.product-name')?.textContent;
            const fiyat = parseFloat(productCard.querySelector('.original-price')?.textContent.replace('₺', '') || 0);
            const indirimliFiyatElement = productCard.querySelector('.discounted-price');
            const indirimliFiyat = indirimliFiyatElement ? parseFloat(indirimliFiyatElement.textContent.replace('₺', '')) : null;
            const resim = productCard.querySelector('img')?.src || '';

            if (!stokKodu) {
                console.error('Stok Kodu bulunamadı:', productCard);
                alert('Ürün bilgisi eksik.');
                return;
            }

            try {
                // Token geçerliliğini kontrol et
                console.log('Token doğrulanıyor:', currentToken.substring(0, 20) + '...');
                const authCheck = await fetch('http://localhost:5000/api/auth/me', {
                    headers: { 'Authorization': `Bearer ${currentToken}` }
                });
                if (!authCheck.ok) {
                    console.error('Token geçersiz:', await authCheck.text());
                    localStorage.removeItem('token');
                    modalKapat();
                    window.location.href = 'giris.html';
                    return;
                }

                const isFavorite = ikon.classList.contains('bi-heart-fill');
                console.log(`Favori durumu: ${isFavorite ? 'Favoriden çıkarılacak' : 'Favoriye eklenecek'}, Stok Kodu: ${stokKodu}`);
                let res;
                if (isFavorite) {
                    res = await fetch('http://localhost:5000/api/auth/favorites', {
                        method: 'DELETE',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${currentToken}`
                        },
                        body: JSON.stringify({ stokKodu })
                    });
                } else {
                    res = await fetch('http://localhost:5000/api/auth/favorites', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${currentToken}`
                        },
                        body: JSON.stringify({ stokKodu, urunAdi, fiyat, indirimliFiyat, resim })
                    });
                }

                const data = await res.json();
                if (res.ok) {
                    ikon.classList.toggle('bi-heart-fill');
                    ikon.classList.toggle('bi-heart');
                    ikon.style.color = ikon.classList.contains('bi-heart-fill') ? 'red' : '';
                    console.log('Favori işlemi başarılı:', data.message);
                    await updateFavoriteIcons();
                } else {
                    console.error('Favori işlemi hatası:', data.message || 'Bilinmeyen Hata');
                    alert(data.message || 'Favori işlemi başarısız.');
                }
            } catch (error) {
                console.error('Favori isteği sırasında hata:', error);
                alert('Bir hata oluştu, lütfen tekrar deneyin.');
            }
        });
    });

    // Navigasyon güncelleme
    const headerAccountLink = document.querySelector('.header-account');
    const headerRightLinksDiv = document.querySelector('.header-right-links');
    const headerCartLink = document.querySelector('.header-cart-link');

    if (token) {
        try {
            console.log('Kullanıcı bilgileri çekiliyor, token:', token.substring(0, 20) + '...');
            const res = await fetch('http://localhost:5000/api/auth/me', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const user = await res.json();
                if (headerAccountLink) {
                    headerAccountLink.href = 'profile.html';
                    headerAccountLink.innerHTML = `<i class="bi bi-person"></i> ${user.ad || 'Profilim'}`;
                    headerAccountLink.classList.add('header-profile-link');
                    headerAccountLink.classList.remove('header-account');
                    console.log('Navigasyon güncellendi, kullanıcı:', user.ad || 'Profilim');
                }

                const logoutButton = document.createElement('a');
                logoutButton.href = '#';
                logoutButton.className = 'header-logout-button';
                logoutButton.innerHTML = '<i class="bi bi-box-arrow-right"></i> Çıkış Yap';
                logoutButton.addEventListener('click', (e) => {
                    e.preventDefault();
                    console.log('Çıkış yap butonuna tıklandı');
                    localStorage.removeItem('token');
                    localStorage.removeItem('userName');
                    localStorage.removeItem('userEmail');
                    window.location.href = 'giris.html';
                });
                if (headerRightLinksDiv) {
                    if (headerCartLink && headerCartLink.parentNode === headerRightLinksDiv) {
                        headerRightLinksDiv.insertBefore(logoutButton, headerCartLink);
                    } else {
                        headerRightLinksDiv.appendChild(logoutButton);
                    }
                    console.log('Çıkış yap butonu eklendi');
                } else {
                    console.warn('header-right-links bulunamadı');
                }
            } else {
                console.error('Kullanıcı bilgisi alınamadı:', await res.text());
                localStorage.removeItem('token');
                modalKapat();
                window.location.href = 'giris.html';
            }
        } catch (error) {
            console.error('Kullanıcı bilgisi alınırken hata:', error);
            localStorage.removeItem('token');
            modalKapat();
            window.location.href = 'giris.html';
        }
    } else {
        if (headerAccountLink) {
            headerAccountLink.href = 'giris.html';
            headerAccountLink.innerHTML = '<i class="bi bi-person"></i>';
            headerAccountLink.classList.add('header-account');
            headerAccountLink.classList.remove('header-profile-link');
            console.log('Navigasyon güncellendi, giriş yapılmamış');
        }
        const logoutButton = document.querySelector('.header-logout-button');
        if (logoutButton) {
            logoutButton.remove();
            console.log('Çıkış yap butonu kaldırıldı');
        }
    }

    // Modal ve favori işlevlerini başlat
    initializeModal();
    await updateFavoriteIcons();
});*/
/*
Bu JavaScript dosyası tüm HTML sayfalarınıza dahil ediliyorsa,
her sayfada kimlik doğrulama, modal ve slider gibi işlevleri tek bir yerden yönetmenizi sağlar.
*/
/////////////////////////////////////////
/*document.addEventListener('DOMContentLoaded', async () => {
    console.log('DOM içeriği yüklendi.');

    // Helper fonksiyon: Token'ı localStorage'dan al
    const getAccessToken = () => localStorage.getItem('accessToken');
    const getRefreshToken = () => localStorage.getItem('refreshToken');
    const setAccessToken = (token) => localStorage.setItem('accessToken', token);
    const setRefreshToken = (token) => localStorage.setItem('refreshToken', token);
    const removeTokens = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        console.log('Tüm tokenlar ve kullanıcı bilgileri temizlendi.');
    };

    // Helper fonksiyon: API isteği yapan ve token yenileme mantığını içeren fonksiyon
    async function authorizedFetch(url, options = {}) {
        let token = getAccessToken();
        const originalRequest = { url, options }; // Orijinal isteği sakla

        if (token) {
            options.headers = {
                ...options.headers,
                'Authorization': `Bearer ${token}`
            };
        }

        try {
            let response = await fetch(url, options);

            // Eğer token geçersizse ve yenileme token'ı varsa
            if (response.status === 401 && !options._retry) {
                console.warn('Erişim tokenı süresi dolmuş veya geçersiz. Yenileme deneniyor...');
                options._retry = true; // Yeniden deneme flag'i
                const refreshToken = getRefreshToken();

                if (refreshToken) {
                    try {
                        const refreshResponse = await fetch('http://localhost:5000/api/auth/refresh-token', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ refreshToken })
                        });

                        if (refreshResponse.ok) {
                            const refreshData = await refreshResponse.json();
                            setAccessToken(refreshData.accessToken); // Yeni erişim token'ını kaydet
                            console.log('Erişim tokenı başarıyla yenilendi.');

                            // Orijinal isteği yeni token ile tekrar dene
                            originalRequest.options.headers.Authorization = `Bearer ${refreshData.accessToken}`;
                            return await fetch(originalRequest.url, originalRequest.options);
                        } else {
                            console.error('Yenileme tokenı geçersiz veya süresi dolmuş.');
                            removeTokens();
                            window.location.href = 'giris.html'; // Giriş sayfasına yönlendir
                            return Promise.reject(new Error('Yenileme tokenı geçersiz.'));
                        }
                    } catch (refreshError) {
                        console.error('Yenileme tokenı isteği sırasında hata:', refreshError);
                        removeTokens();
                        window.location.href = 'giris.html'; // Giriş sayfasına yönlendir
                        return Promise.reject(refreshError);
                    }
                } else {
                    console.warn('Yenileme tokenı bulunamadı. Giriş sayfasına yönlendiriliyor.');
                    removeTokens();
                    window.location.href = 'giris.html'; // Giriş sayfasına yönlendir
                    return Promise.reject(new Error('Yenileme tokenı yok.'));
                }
            }
            return response;
        } catch (error) {
            console.error('Fetch isteği sırasında hata:', error);
            // Genel bir hata durumunda token'ı sil ve yönlendir.
            // Bu kısım dikkatli kullanılmalı, her hatada yönlendirmemeli.
            // Ancak şu anki sorununuz için geçici bir çözüm olabilir.
            if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
                 console.error('Ağ hatası: Sunucuya ulaşılamadı. Oturum sonlandırılıyor.');
                 removeTokens();
                 window.location.href = 'giris.html';
            }
            return Promise.reject(error);
        }
    }


    // Giriş yapmış kullanıcı giris.html'deyse index.html'e yönlendir
    // Bu kontrol, tüm sayfaların en başında yapılmalı.
    const currentAccessToken = getAccessToken();
    if (currentAccessToken && window.location.pathname.includes('giris.html')) {
        console.log('Giriş yapılmış, giris.html\'den index.html\'e yönlendiriliyor.');
        window.location.href = 'index.html';
        return; // Yönlendirme olduğu için daha fazla kod çalıştırma
    }

    // Modal kapatma fonksiyonu
    function modalKapat() {
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            loginModal.style.display = 'none';
            loginModal.classList.remove('show');
            document.body.classList.remove('modal-open');
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) backdrop.remove();
            console.log('Modal kapatıldı.');
        }
    }

    // Modal dışında tıklanınca kapat
    window.onclick = function(event) {
        const loginModal = document.getElementById('loginModal');
        if (event.target === loginModal) {
            modalKapat();
        }
    };

    // Modal kapatma ve giriş yap butonu işlevselliği
    function initializeModal() {
        const closeModal = document.getElementById('closeModal');
        const loginButton = document.getElementById('loginButton'); // Modal içindeki giriş yap butonu

        if (closeModal) {
            closeModal.addEventListener('click', modalKapat);
        }

        if (loginButton) {
            loginButton.addEventListener('click', () => {
                console.log('Giriş yap butonuna tıklandı, giris.html\'e yönlendiriliyor.');
                window.location.href = 'giris.html';
            });
        }
    }

    // Giriş formu gönderimi
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const sifre = document.getElementById('password').value;

            try {
                console.log('Giriş isteği gönderiliyor:', email);
                // `authorizedFetch` kullanmıyoruz çünkü henüz token yok
                const response = await fetch('http://localhost:5000/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, sifre })
                });
                const data = await response.json();

                if (response.ok) {
                    setAccessToken(data.accessToken); // accessToken'ı kaydet
                    setRefreshToken(data.refreshToken); // refreshToken'ı kaydet
                    localStorage.setItem('userName', data.ad || data.email || 'Hesabım'); // Kullanıcı adını kaydet
                    console.log('Giriş başarılı, tokenlar kaydedildi.');
                    window.location.href = 'index.html'; // Ana sayfaya yönlendir
                } else {
                    console.error('Giriş hatası:', data.message);
                    alert(data.message || 'Giriş başarısız, lütfen tekrar deneyin.');
                }
            } catch (error) {
                console.error('Giriş sırasında hata:', error);
                alert('Sunucu hatası, lütfen tekrar deneyin.');
            }
        });
    }

    // Kayıt formu gönderimi
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const ad = document.getElementById('ad')?.value || '';
            const soyad = document.getElementById('soyad')?.value || '';
            const kullaniciadi = document.getElementById('kullaniciadi')?.value || '';
            const telefon = document.getElementById('telefon')?.value || '';
            const email = document.getElementById('register-email').value;
            const sifre = document.getElementById('register-password').value;

            try {
                console.log('Kayıt isteği gönderiliyor:', email);
                // `authorizedFetch` kullanmıyoruz çünkü henüz token yok
                const response = await fetch('http://localhost:5000/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ad, soyad, kullaniciadi, telefon, email, sifre })
                });
                const data = await response.json();

                if (response.ok) {
                    setAccessToken(data.accessToken); // accessToken'ı kaydet
                    setRefreshToken(data.refreshToken); // refreshToken'ı kaydet
                    localStorage.setItem('userName', data.ad || data.email || 'Hesabım'); // Kullanıcı adını kaydet
                    console.log('Kayıt başarılı, tokenlar kaydedildi.');
                    window.location.href = 'index.html'; // Ana sayfaya yönlendir
                } else {
                    console.error('Kayıt hatası:', data.message);
                    alert(data.message || 'Kayıt başarısız, lütfen tekrar deneyin.');
                }
            } catch (error) {
                console.error('Kayıt sırasında hata:', error);
                alert('Sunucu hatası, lütfen tekrar deneyin.');
            }
        });
    }

    // Profil menüsünü dinamik olarak ekle (index.html için)
    const profileSection = document.getElementById('profileSection');
    if (currentAccessToken && profileSection) {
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

        // Kullanıcı bilgilerini çek (authorizedFetch kullanılarak)
        try {
            console.log('Kullanıcı bilgileri çekiliyor, token:', currentAccessToken.substring(0, 20) + '...');
            const response = await authorizedFetch('http://localhost:5000/api/auth/me');
            const data = await response.json();

            if (response.ok) {
                if (data.ad || data.email) {
                    const userNameElement = document.getElementById('userName');
                    if (userNameElement) {
                        userNameElement.textContent = data.ad || data.email || 'Hesabım';
                        localStorage.setItem('userName', data.ad || data.email); // Güncel kullanıcı adını kaydet
                    }
                }
            } else {
                console.error('Kullanıcı bilgisi alınamadı:', data.message || 'Bilinmeyen Hata');
                // authorizedFetch zaten yönlendirecek, burada ekstra yönlendirmeye gerek yok
            }
        } catch (error) {
            console.error('Kullanıcı bilgisi alınırken hata:', error);
            // authorizedFetch zaten yönlendirecek, burada ekstra yönlendirmeye gerek yok
        }
    }

    // Çıkış yapma işlevi (hem dinamik menüdeki hem de navigasyondaki buton için)
    const setupLogoutButton = () => {
        const logoutButtons = document.querySelectorAll('#logout-button, .header-logout-button');
        logoutButtons.forEach(button => {
            button.removeEventListener('click', handleLogout); // Çift dinleyiciyi önle
            button.addEventListener('click', handleLogout);
        });
    };

    const handleLogout = (e) => {
        e.preventDefault();
        console.log('Çıkış yapılıyor...');
        removeTokens(); // Tüm tokenları temizle
        window.location.href = 'giris.html'; // Giriş sayfasına yönlendir
    };


    // Favori ekleme/kaldırma işlevselliği
    const favoriIkonlari = document.querySelectorAll('.bi-heart');
    console.log('Favori ikonları bulundu:', favoriIkonlari.length);

    async function updateFavoriteIcons() {
        const currentToken = getAccessToken();
        if (!currentToken) {
            console.log('Token yok, favori ikonları sıfırlanıyor.');
            favoriIkonlari.forEach(ikon => {
                ikon.classList.remove('bi-heart-fill');
                ikon.classList.add('bi-heart');
                ikon.style.color = '';
            });
            return;
        }

        try {
            console.log('Favoriler çekiliyor, token:', currentToken.substring(0, 20) + '...');
            const res = await authorizedFetch('http://localhost:5000/api/auth/favorites', {
                method: 'GET'
            });

            if (res.ok) {
                const favoriler = await res.json();
                console.log('Favoriler alındı:', favoriler);

                favoriIkonlari.forEach(ikon => {
                    const productCard = ikon.closest('.product-card');
                    if (!productCard) {
                        console.warn('Ürün kartı bulunamadı:', ikon);
                        return;
                    }
                    const stokKodu = productCard.querySelector('.stok-kodu')?.textContent.replace('Stok Kodu: ', '');
                    const isFavorite = favoriler.some(fav => fav.stokKodu === stokKodu);
                    if (isFavorite) {
                        ikon.classList.remove('bi-heart');
                        ikon.classList.add('bi-heart-fill');
                        ikon.style.color = 'red';
                    } else {
                        ikon.classList.remove('bi-heart-fill');
                        ikon.classList.add('bi-heart');
                        ikon.style.color = '';
                    }
                    // console.log(`İkon güncellendi - Stok Kodu: ${stokKodu}, Favori: ${isFavorite}`); // Bu logu prod'da kapat
                });
            } else {
                const error = await res.text();
                console.error('Favoriler çekilemedi:', error);
                // authorizedFetch zaten yönlendirecek, burada ekstra yönlendirmeye gerek yok
            }
        } catch (error) {
            console.error('Favori ikonlarını güncellerken hata:', error);
            // authorizedFetch zaten yönlendirecek, burada ekstra yönlendirmeye gerek yok
        }
    }

    // Favori ikonlarına tıklama olayı
    favoriIkonlari.forEach(ikon => {
        ikon.addEventListener('click', async function (e) {
            e.preventDefault();
            const currentToken = getAccessToken();
            console.log('Favori ikonuna tıklandı, token:', currentToken ? `Bulundu: ${currentToken.substring(0, 20)}...` : 'Bulunamadı');

            if (!currentToken) {
                console.log('Token yok, modal açılıyor.');
                const loginModal = document.getElementById('loginModal');
                if (loginModal) {
                    loginModal.style.display = 'block';
                    loginModal.classList.add('show');
                    document.body.classList.add('modal-open');
                    const backdrop = document.createElement('div');
                    backdrop.className = 'modal-backdrop fade show';
                    document.body.appendChild(backdrop);
                    console.log('Modal açıldı.');
                } else {
                    console.error('Login modal bulunamadı.');
                    alert('Bu özelliği kullanmak için lütfen giriş yapın.');
                }
                return;
            }

            const productCard = ikon.closest('.product-card');
            if (!productCard) {
                console.error('Ürün kartı bulunamadı:', ikon);
                alert('Ürün bilgisi eksik.');
                return;
            }

            const stokKodu = productCard.querySelector('.stok-kodu')?.textContent.replace('Stok Kodu: ', '');
            const urunAdi = productCard.querySelector('.product-name')?.textContent;
            const fiyat = parseFloat(productCard.querySelector('.original-price')?.textContent.replace('₺', '') || 0);
            const indirimliFiyatElement = productCard.querySelector('.discounted-price');
            const indirimliFiyat = indirimliFiyatElement ? parseFloat(indirimliFiyatElement.textContent.replace('₺', '')) : null;
            const resim = productCard.querySelector('img')?.src || '';

            if (!stokKodu) {
                console.error('Stok Kodu bulunamadı:', productCard);
                alert('Ürün bilgisi eksik.');
                return;
            }

            try {
                const isFavorite = ikon.classList.contains('bi-heart-fill');
                console.log(`Favori durumu: ${isFavorite ? 'Favoriden çıkarılacak' : 'Favoriye eklenecek'}, Stok Kodu: ${stokKodu}`);
                let res;
                if (isFavorite) {
                    res = await authorizedFetch('http://localhost:5000/api/auth/favorites', {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ stokKodu })
                    });
                } else {
                    res = await authorizedFetch('http://localhost:5000/api/auth/favorites', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ stokKodu, urunAdi, fiyat, indirimliFiyat, resim })
                    });
                }

                const data = await res.json();
                if (res.ok) {
                    ikon.classList.toggle('bi-heart-fill');
                    ikon.classList.toggle('bi-heart');
                    ikon.style.color = ikon.classList.contains('bi-heart-fill') ? 'red' : '';
                    console.log('Favori işlemi başarılı:', data.message);
                    await updateFavoriteIcons(); // Favori listesini tekrar çekip ikonları güncelle
                } else {
                    console.error('Favori işlemi hatası:', data.message || 'Bilinmeyen Hata');
                    alert(data.message || 'Favori işlemi başarısız.');
                    // authorizedFetch zaten yönlendirecek, burada ekstra yönlendirmeye gerek yok
                }
            } catch (error) {
                console.error('Favori isteği sırasında hata:', error);
                alert('Bir hata oluştu, lütfen tekrar deneyin.');
                // authorizedFetch zaten yönlendirecek, burada ekstra yönlendirmeye gerek yok
            }
        });
    });

    // Navigasyon güncelleme (headerdaki "Giriş Yap/Profilim" linki)
    const headerAccountLink = document.querySelector('.header-account');
    const headerRightLinksDiv = document.querySelector('.header-right-links');
    const headerCartLink = document.querySelector('.header-cart-link');

    if (currentAccessToken) {
        try {
            console.log('Navigasyon için kullanıcı bilgileri çekiliyor, token:', currentAccessToken.substring(0, 20) + '...');
            const res = await authorizedFetch('http://localhost:5000/api/auth/me');
            if (res.ok) {
                const user = await res.json();
                if (headerAccountLink) {
                    headerAccountLink.href = 'uyelik-bilgilerim.html'; // Profil sayfasına yönlendir
                    headerAccountLink.innerHTML = `<i class="bi bi-person"></i> ${user.ad || 'Profilim'}`;
                    headerAccountLink.classList.add('header-profile-link');
                    headerAccountLink.classList.remove('header-account');
                    console.log('Navigasyon güncellendi, kullanıcı:', user.ad || 'Profilim');
                }

                // Çıkış yap butonu ekleme (eğer henüz yoksa)
                let logoutButton = document.querySelector('.header-logout-button');
                if (!logoutButton) {
                    logoutButton = document.createElement('a');
                    logoutButton.href = '#';
                    logoutButton.className = 'header-logout-button';
                    logoutButton.innerHTML = '<i class="bi bi-box-arrow-right"></i> Çıkış Yap';
                    if (headerRightLinksDiv) {
                        if (headerCartLink && headerCartLink.parentNode === headerRightLinksDiv) {
                            headerRightLinksDiv.insertBefore(logoutButton, headerCartLink);
                        } else {
                            headerRightLinksDiv.appendChild(logoutButton);
                        }
                        console.log('Çıkış yap butonu eklendi.');
                    }
                }
                setupLogoutButton(); // Yeni eklenen butona event listener'ı tekrar bağla
            } else {
                console.error('Kullanıcı bilgisi alınamadı (Navigasyon):', await res.text());
                // authorizedFetch zaten yönlendirecek, burada ekstra yönlendirmeye gerek yok
            }
        } catch (error) {
            console.error('Kullanıcı bilgisi alınırken hata (Navigasyon):', error);
            // authorizedFetch zaten yönlendirecek, burada ekstra yönlendirmeye gerek yok
        }
    } else {
        if (headerAccountLink) {
            headerAccountLink.href = 'giris.html';
            headerAccountLink.innerHTML = '<i class="bi bi-person"></i> Giriş Yap'; // Giriş yap yazsın
            headerAccountLink.classList.add('header-account');
            headerAccountLink.classList.remove('header-profile-link');
            console.log('Navigasyon güncellendi, giriş yapılmamış durum.');
        }
        const logoutButton = document.querySelector('.header-logout-button');
        if (logoutButton) {
            logoutButton.remove();
            console.log('Çıkış yap butonu kaldırıldı.');
        }
    }

    // Slider işlevselliği (mevcut haliyle bırakıldı)
    const slider = document.getElementById('productSlider');
    const leftArrow = document.getElementById('leftArrow');
    const rightArrow = document.getElementById('rightArrow');
    const scrollAmount = 300;

    function updateArrows() {
        if (!slider || !leftArrow || !rightArrow) return;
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

        // Sayfa yüklendiğinde okları güncelle (küçük bir gecikme ekleyerek elemanların yüklenmesini bekle)
        window.addEventListener('load', () => {
            setTimeout(updateArrows, 300);
        });
    }

    // Modal ve favori işlevlerini başlat
    initializeModal();
    // Sayfa yüklendiğinde ve navigasyon güncellendikten sonra favorileri güncelle
    await updateFavoriteIcons();
    setupLogoutButton(); // Çıkış butonlarını başlangıçta da bağla
});*/
///////////////////////////////////////////////////////////////////////////
// auth.js dosyanızın başlangıcı
// localStorage'dan tokenları güvenli bir şekilde alma/kaydetme/silme yardımcı fonksiyonları
/*function getAccessToken() {
    return localStorage.getItem('accessToken');
}

function getRefreshToken() {
    return localStorage.getItem('refreshToken');
}

function setAccessToken(token) {
    localStorage.setItem('accessToken', token);
}

function setRefreshToken(token) {
    localStorage.setItem('refreshToken', token);
}

function removeTokens() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userInfo'); // Kullanıcı bilgilerini de temizle
    console.log('Tüm tokenlar ve kullanıcı bilgileri silindi.');
}

/**
 * Yetkilendirme gerektiren API isteklerini yöneten fonksiyon.
 * Token süresi dolduğunda otomatik olarak yenileme tokenı ile yeni bir erişim tokenı alır.
 * @param {string} url - API endpoint URL'i.
 * @param {object} options - Fetch API'sine iletilecek seçenekler (method, headers, body vb.).
 * @returns {Promise<Response>} API yanıtı.
 *
async function authorizedFetch(url, options = {}) {
    let accessToken = getAccessToken();
    let refreshToken = getRefreshToken();

    options.headers = {
        'Content-Type': 'application/json',
        ...options.headers, // Gelen diğer headerları koru
    };

    if (accessToken) {
        options.headers['Authorization'] = `Bearer ${accessToken}`;
    }

    try {
        let response = await fetch(url, options);

        // Eğer token süresi dolmuşsa (401 Unauthorized) ve daha önce tekrar denemediysek
        if (response.status === 401 && !options._retry) {
            console.warn('Erişim tokenı süresi dolmuş veya geçersiz. Yenileme deneniyor...');

            if (refreshToken) {
                const refreshResponse = await fetch('http://localhost:5000/api/auth/refresh-token', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ refreshToken }),
                });

                if (refreshResponse.ok) {
                    const data = await refreshResponse.json();
                    setAccessToken(data.accessToken); // Yeni erişim tokenını kaydet
                    console.log('Erişim tokenı başarıyla yenilendi.');

                    // Orijinal isteği yeni token ile tekrar dene
                    options.headers['Authorization'] = `Bearer ${data.accessToken}`;
                    options._retry = true; // Tekrar denendiğini işaretle
                    response = await fetch(url, options); // Orijinal isteği tekrar yap
                } else {
                    const errorData = await refreshResponse.json();
                    console.error('Yenileme tokenı geçersiz veya süresi dolmuş. Oturum sonlandırılıyor.', errorData);
                    removeTokens();
                    // Kullanıcıyı giriş sayfasına yönlendir, bu sefer kesinlikle yönlendirmeli
                    window.location.replace('giris.html');
                    // throw yeni bir hata fırlatır ve catch bloğunu tetikler
                    throw new Error(errorData.message || 'Yenileme tokenı geçersiz.');
                }
            } else {
                console.warn('Yenileme tokenı bulunamadı. Oturum sonlandırılıyor.');
                removeTokens();
                // Kullanıcıyı giriş sayfasına yönlendir, bu sefer kesinlikle yönlendirmeli
                window.location.replace('giris.html');
                throw new Error('Yenileme tokenı yok.');
            }
        }

        if (!response.ok) {
            const errorText = await response.text();
            let errorMessage = `HTTP hatası! Durum: ${response.status}`;
            try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.message || errorMessage;
            } catch (e) {
                errorMessage = errorText || errorMessage;
            }
            console.error('Fetch isteği sırasında hata:', errorMessage);
            throw new Error(errorMessage);
        }

        return response;
    } catch (error) {
        console.error('Ağ veya bilinmeyen bir hata oluştu:', error);
        throw new Error(`API isteği başarısız: ${error.message}`);
    }
}

// Genel DOMContentLoaded olayı
document.addEventListener('DOMContentLoaded', async () => {
    const currentAccessToken = getAccessToken(); // token'ı al

    // Giriş yapmış kullanıcı giris.html'deyse index.html'e yönlendir
    if (currentAccessToken && window.location.pathname.includes('giris.html')) {
        console.log('Giriş yapılmış, giris.html\'den index.html\'e yönlendiriliyor.');
        window.location.href = 'index.html';
        return;
    }

    // Profil menüsünü dinamik olarak ekle (index.html için)
    const profileSection = document.getElementById('profile-section');
    const headerAccountLink = document.getElementById('header-account-link');
    const headerProfileLink = document.getElementById('header-profile-link');
    const logoutButton = document.getElementById('logout-button');

    if (currentAccessToken && profileSection) {
        try {
            const response = await authorizedFetch('http://localhost:5000/api/auth/me'); // authorizedFetch kullan!
            const userData = await response.json();
            console.log('Kullanıcı verileri yüklendi:', userData);

            if (headerAccountLink) headerAccountLink.style.display = 'none';
            if (headerProfileLink) {
                headerProfileLink.textContent = `Hesabım (${userData.ad})`;
                headerProfileLink.href = 'profil.html'; // Profil sayfasına yönlendir
                headerProfileLink.style.display = 'block';
            }
            if (logoutButton) logoutButton.style.display = 'block';

            // Favori ikonlarını güncelle (eğer favori bir sayfa veya eleman varsa)
            updateFavoriteIcons();

        } catch (error) {
            console.error('Profil yüklenirken hata:', error);
            // Eğer authorizedFetch hata fırlatırsa (yani oturum kapandıysa), UI'ı güncelleyelim
            if (headerAccountLink) headerAccountLink.style.display = 'block';
            if (headerProfileLink) headerProfileLink.style.display = 'none';
            if (logoutButton) logoutButton.style.display = 'none';
            removeTokens(); // Emin olmak için tokenları tekrar temizle
            // Sayfayı yenileyerek kullanıcıyı doğrudan login sayfasına yönlendir.
            // Bu satırı sadece kesinlikle yönlendirme istiyorsanız ekleyin, authorizedFetch zaten yapacaktır.
            // window.location.replace('giris.html');
        }
    } else {
        console.log('Kullanıcı giriş yapmamış veya profil bölümü yok.');
        if (headerAccountLink) headerAccountLink.style.display = 'block';
        if (headerProfileLink) headerProfileLink.style.display = 'none';
        if (logoutButton) logoutButton.style.display = 'none';
    }

    // Logout işlevselliği
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            removeTokens();
            console.log('Çıkış yapıldı.');
            window.location.href = 'giris.html'; // Giriş sayfasına yönlendir
        });
    }

    // Login Formu (eğer giris.html'deysen)
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const errorMessageDiv = document.getElementById('login-error-message');

            try {
                // Normal fetch kullanıyoruz çünkü henüz token almadık
                const response = await fetch('http://localhost:5000/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email, sifre: password }),
                });

                if (response.ok) {
                    const data = await response.json();
                    setAccessToken(data.accessToken); // Yeni: accessToken'ı kaydet
                    setRefreshToken(data.refreshToken); // Yeni: refreshToken'ı kaydet
                    console.log('Giriş başarılı!', data);
                    window.location.href = 'index.html'; // Başarılı giriş sonrası yönlendirme
                } else {
                    const errorData = await response.json();
                    errorMessageDiv.textContent = errorData.message || 'Giriş başarısız.';
                    errorMessageDiv.style.display = 'block';
                    console.error('Giriş hatası:', errorData.message);
                }
            } catch (error) {
                errorMessageDiv.textContent = 'Ağ hatası veya sunucuya ulaşılamadı.';
                errorMessageDiv.style.display = 'block';
                console.error('Ağ hatası:', error);
            }
        });
    }

    // Register Formu (eğer kayit.html'deysen)
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const ad = document.getElementById('register-ad').value;
            const soyad = document.getElementById('register-soyad').value;
            const email = document.getElementById('register-email').value;
            const kullaniciadi = document.getElementById('register-kullaniciadi').value;
            const sifre = document.getElementById('register-sifre').value;
            const telefon = document.getElementById('register-telefon').value;
            const adres = document.getElementById('register-adres').value;
            const dogumtarihi = document.getElementById('register-dogumtarihi').value;
            const cinsiyet = document.getElementById('register-cinsiyet').value;
            const errorMessageDiv = document.getElementById('register-error-message');

            try {
                // Normal fetch kullanıyoruz çünkü henüz token almadık
                const response = await fetch('http://localhost:5000/api/auth/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ ad, soyad, email, kullaniciadi, sifre, telefon, adres, dogumtarihi, cinsiyet }),
                });

                if (response.ok) {
                    const data = await response.json();
                    setAccessToken(data.accessToken); // Yeni: accessToken'ı kaydet
                    setRefreshToken(data.refreshToken); // Yeni: refreshToken'ı kaydet
                    console.log('Kayıt başarılı!', data);
                    window.location.href = 'index.html'; // Başarılı kayıt sonrası yönlendirme
                } else {
                    const errorData = await response.json();
                    errorMessageDiv.textContent = errorData.message || 'Kayıt başarısız.';
                    errorMessageDiv.style.display = 'block';
                    console.error('Kayıt hatası:', errorData.message);
                }
            } catch (error) {
                errorMessageDiv.textContent = 'Ağ hatası veya sunucuya ulaşılamadı.';
                errorMessageDiv.style.display = 'block';
                console.error('Ağ hatası:', error);
            }
        });
    }

    // Favori ekleme/kaldırma işlevselliği
    async function updateFavoriteIcons() {
        const currentToken = getAccessToken(); // Aslında authorizedFetch bunu kendi içinde yönetecek, ama kontrol amaçlı kalsın.
        if (!currentToken) {
            console.log('Favori ikonları güncellenemedi: Token yok.');
            document.querySelectorAll('.favorite-button').forEach(button => {
                button.innerHTML = '<i class="fa-regular fa-heart"></i>'; // Boş kalp
            });
            return;
        }

        try {
            // Favorileri çekerken authorizedFetch kullan!
            const res = await authorizedFetch('http://localhost:5000/api/auth/favorites', {
                method: 'GET'
            });
            const favorites = await res.json();
            console.log('Favoriler yüklendi:', favorites);

            document.querySelectorAll('.favorite-button').forEach(button => {
                const stokKodu = button.dataset.stokKodu;
                const isFavorited = favorites.some(fav => fav.stokKodu === stokKodu);
                if (isFavorited) {
                    button.innerHTML = '<i class="fa-solid fa-heart"></i>'; // Dolu kalp
                } else {
                    button.innerHTML = '<i class="fa-regular fa-heart"></i>'; // Boş kalp
                }
            });
        } catch (error) {
            console.error('Favori ikonlarını güncellerken hata:', error);
            // Hata durumunda UI'ı temizle
            document.querySelectorAll('.favorite-button').forEach(button => {
                button.innerHTML = '<i class="fa-regular fa-heart"></i>'; // Boş kalp
            });
        }
    }

    // Favori butonlarına event listener ekle
    document.querySelectorAll('.favorite-button').forEach(button => {
        button.addEventListener('click', async (e) => {
            e.preventDefault();
            const stokKodu = button.dataset.stokKodu;
            const urunAdi = button.dataset.urunAdi;
            const fiyat = parseFloat(button.dataset.fiyat);
            const indirimliFiyat = button.dataset.indirimliFiyat ? parseFloat(button.dataset.indirimliFiyat) : null;
            const resim = button.dataset.resim;

            const isFavorited = button.querySelector('.fa-solid.fa-heart'); // Mevcut durumu kontrol et

            try {
                let res;
                if (isFavorited) {
                    // Favorilerden kaldır (authorizedFetch kullan!)
                    res = await authorizedFetch('http://localhost:5000/api/auth/favorites', {
                        method: 'DELETE',
                        body: JSON.stringify({ stokKodu })
                    });
                    if (res.ok) {
                        button.innerHTML = '<i class="fa-regular fa-heart"></i>'; // Boş kalp yap
                        console.log('Ürün favorilerden kaldırıldı.');
                    }
                } else {
                    // Favorilere ekle (authorizedFetch kullan!)
                    res = await authorizedFetch('http://localhost:5000/api/auth/favorites', {
                        method: 'POST',
                        body: JSON.stringify({ stokKodu, urunAdi, fiyat, indirimliFiyat, resim })
                    });
                    if (res.ok) {
                        button.innerHTML = '<i class="fa-solid fa-heart"></i>'; // Dolu kalp yap
                        console.log('Ürün favorilere eklendi.');
                    }
                }
            } catch (error) {
                console.error('Favori işlemi sırasında hata:', error);
            
            }
        });
    });

    
});*/

document.addEventListener('DOMContentLoaded', () => {
    // getAccessToken fonksiyonunu global olarak tanımla
    window.getAccessToken = function() {
        return localStorage.getItem('token');
    };

    // authorizedFetch fonksiyonunu global olarak tanımla
    window.authorizedFetch = async function(url, options = {}) {
        const token = getAccessToken();
        const headers = {
            ...options.headers,
            'Content-Type': 'application/json',
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(url, {
            ...options,
            headers: headers,
        });

        // Eğer 401 Unauthorized ise kullanıcıyı giriş sayfasına yönlendir
        if (response.status === 401) {
            alert('Oturumunuzun süresi doldu veya yetkiniz yok. Lütfen tekrar giriş yapınız.');
            localStorage.removeItem('token');
            localStorage.removeItem('userName');
            localStorage.removeItem('userEmail');
            window.location.href = 'giris.html';
            // Throwing an error to prevent further processing with an unauthorized response
            throw new Error('Unauthorized');
        }

        return response;
    };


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
                const response = await fetch('http://localhost:5000/api/auth/login', { // Tam URL kullan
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
                const response = await fetch('http://localhost:5000/api/auth/register', { // Tam URL kullan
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
        // Burada da authorizedFetch kullanmalıyız
        authorizedFetch('http://localhost:5000/api/auth/me', {
            method: 'GET' // Opsiyonel ama iyi pratik
        })
        .then(response => {
            if (!response.ok) {
                // Handle non-2xx responses, e.g., 401 will be caught by authorizedFetch,
                // but others like 404, 500 should be handled here
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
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
            // Hata durumunda çıkış yap
            localStorage.removeItem('token');
            localStorage.removeItem('userName');
            localStorage.removeItem('userEmail');
            // window.location.href = 'giris.html'; // Yönlendirme authorizedFetch içinde de yapılabilir.
        });
    }

    // Çıkış yapma işlevi
    // Çıkış yapma fonksiyonunu global yapalım ki diğer sayfalarda da çağrılabilsin
    window.removeTokens = function() {
        localStorage.removeItem('token');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
    };

    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault(); // Varsayılan link davranışını engelle
            console.log('Çıkış yapılıyor...');
            removeTokens();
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