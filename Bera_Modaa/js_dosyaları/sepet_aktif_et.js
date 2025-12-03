document.addEventListener('DOMContentLoaded', () => {
    // ... (diğer JavaScript kodlarınız burada kalacak) ...

    // Sepete Ekle Butonu İşlevselliği
    const addToCartButton = document.querySelector('.add-to-cart-btn');
    addToCartButton.addEventListener('click', () => {
        const productName = document.querySelector('.product-name').textContent;
        const discountedPrice = document.querySelector('.discounted-price').textContent;
        const productImage = document.querySelector('.main-image img').src;
        const selectedSize = document.querySelector('.size-options .size-button.active')?.textContent;
        const quantity = parseInt(document.querySelector('.quantity-input').value);

        if (!selectedSize) {
            alert('Lütfen beden seçiniz.');
            return;
        }

        const urunBilgisi = {
            id: Math.random().toString(36).substring(7), // Geçici bir ID oluştur
            ad: productName,
            fiyat: parseFloat(discountedPrice.replace('₺', '').replace('.', '')), // Fiyatı sayıya çevir
            gorsel: productImage,
            adet: quantity,
            varyant: `Beden: ${selectedSize}`,
        };

        // Sepete ekleme fonksiyonunu çağır
        sepeteEkle(urunBilgisi);

        // Kullanıcıya bildirim verilebilir
        alert(`${productName} (${selectedSize}) sepete eklendi!`);
    });

    function sepeteEkle(urun) {
        let sepet = localStorage.getItem('sepet') ? JSON.parse(localStorage.getItem('sepet')) : [];
        const urunSepetteMi = sepet.find(item => item.id === urun.id && item.varyant === urun.varyant);

        if (urunSepetteMi) {
            urunSepetteMi.adet += urun.adet;
        } else {
            sepet.push(urun);
        }

        localStorage.setItem('sepet', JSON.stringify(sepet));
        guncelleSepetSayisi(); // Sepet sayısını güncelleyen bir fonksiyon (aşağıda tanımlanmıştır)
    }

    function guncelleSepetSayisi() {
        const sepet = localStorage.getItem('sepet') ? JSON.parse(localStorage.getItem('sepet')) : [];
        const sepetSayisiElement = document.querySelector('.header-cart-count'); // Sepet sayısını gösteren element
        if (sepetSayisiElement) {
            sepetSayisiElement.textContent = sepet.reduce((toplam, urun) => toplam + urun.adet, 0);
        }
    }

    guncelleSepetSayisi(); // Sayfa yüklendiğinde sepet sayısını güncelle


    // Favorilere Ekle Butonu İşlevselliği
    const wishlistButton = document.querySelector('.wishlist-btn');
    wishlistButton.addEventListener('click', () => {
        const productName = document.querySelector('.product-name').textContent;
        const discountedPrice = document.querySelector('.discounted-price').textContent;
        const productImage = document.querySelector('.main-image img').src;
        const urunId = Math.random().toString(36).substring(7); // Geçici bir ID oluştur

        const favoriUrun = {
            id: urunId,
            ad: productName,
            fiyat: parseFloat(discountedPrice.replace('₺', '').replace('.', '')),
            gorsel: productImage,
        };

        favorilereEkle(favoriUrun);
        wishlistButton.classList.toggle('favoride'); // Favoriye eklendiğinde görsel olarak değişebilir
    });

    function favorilereEkle(urun) {
        let favoriler = localStorage.getItem('favoriler') ? JSON.parse(localStorage.getItem('favoriler')) : [];
        const urunFavorilerdeMi = favoriler.find(item => item.id === urun.id);

        if (!urunFavorilerdeMi) {
            favoriler.push(urun);
            localStorage.setItem('favoriler', JSON.stringify(favoriler));
            alert(`${urun.ad} favorilere eklendi!`);
        } else {
            favoriler = favoriler.filter(item => item.id !== urun.id);
            localStorage.setItem('favoriler', JSON.stringify(favoriler));
            alert(`${urun.ad} favorilerden çıkarıldı!`);
        }
    }

    function favorileriGuncelleGorsel() {
        const favoriler = localStorage.getItem('favoriler') ? JSON.parse(localStorage.getItem('favoriler')) : [];
        const productName = document.querySelector('.product-name').textContent;
        const urunFavorilerdeMi = favoriler.find(item => item.ad === productName);
        if (urunFavorilerdeMi) {
            wishlistButton.classList.add('favoride');
        } else {
            wishlistButton.classList.remove('favoride');
        }
    }

    favorileriGuncelleGorsel(); // Sayfa yüklendiğinde favori durumunu kontrol et
});