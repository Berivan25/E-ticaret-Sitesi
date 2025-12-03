
    document.addEventListener('DOMContentLoaded', () => {
      // Beden seçenekleri
      const sizeButtons = document.querySelectorAll('.size-button');
      sizeButtons.forEach(button => {
        button.addEventListener('click', () => {
          if (!button.classList.contains('disabled')) {
            sizeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
          }
        });
      });

      // Adet seçimi
      const quantityInput = document.querySelector('.quantity-input');
      const minusBtn = document.querySelector('.quantity-btn.minus');
      const plusBtn = document.querySelector('.quantity-btn.plus');

      minusBtn.addEventListener('click', () => {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
          quantityInput.value = currentValue - 1;
        }
      });

      plusBtn.addEventListener('click', () => {
        let currentValue = parseInt(quantityInput.value);
        quantityInput.value = currentValue + 1;
      });

      // Ana görsel değiştirme
      const mainProductImage = document.querySelector('.main-image img');
      const thumbnails = document.querySelectorAll('.thumbnail-images img');
      thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
          thumbnails.forEach(thumb => thumb.classList.remove('active'));
          thumbnail.classList.add('active');
          mainProductImage.src = thumbnail.src;
        });
      });
      

      // Sepete ekleme fonksiyonu
      const addToCartBtn = document.querySelector('.add-to-cart-btn');
      addToCartBtn.addEventListener('click', (e) => {
        console.log("Sepete Ekle button clicked"); // Debugging

        const selectedSize = document.querySelector('.size-button.active')?.textContent || '40';
        const quantity = parseInt(quantityInput.value);
        const mainImage = document.querySelector('.main-image img').src;
        const name = document.querySelector('.product-name').textContent;
        const color = 'Buz Mavisi'; // Sabit renk
        const unitPrice = 979.99; // İndirimli fiyat
        const totalPrice = quantity * unitPrice;

        const newItem = {
          image: mainImage,
          name: name,
          color: color,
          size: selectedSize,
          quantity: quantity,
          unitPrice: unitPrice,
          totalPrice: totalPrice
        };

        console.log("New item to add:", newItem); // Debugging

        // localStorage'dan mevcut sepeti al
        let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        cartItems.push(newItem);
        localStorage.setItem('cartItems', JSON.stringify(cartItems));

        console.log("Updated cartItems in localStorage:", JSON.parse(localStorage.getItem('cartItems'))); // Debugging

        // Sepete yönlendir
        window.location.href = 'sepet.html';
      });
    });
  
    // Eğer ayrı bir JS dosyanız varsa (örneğin urun_detay.js), o dosyaya ekleyin
// Eğer urun_detayları.html içinde bir script tag'iniz varsa, oraya ekleyin.

document.addEventListener('DOMContentLoaded', () => {
    const addToFavoritesBtn = document.getElementById('addToFavoritesBtn');

    if (addToFavoritesBtn) {
        addToFavoritesBtn.addEventListener('click', async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                alert('Favorilere eklemek için lütfen giriş yapın.');
                window.location.href = '/giris'; // Giriş sayfasına yönlendir
                return;
            }

            // HTML'deki data- niteliklerinden ürün bilgilerini al
            const stokKodu = addToFavoritesBtn.dataset.stokKodu;
            const urunAdi = addToFavoritesBtn.dataset.urunAdi;
            const fiyat = parseFloat(addToFavoritesBtn.dataset.fiyat);
            const indirimliFiyat = addToFavoritesBtn.dataset.indirimliFiyat ? parseFloat(addToFavoritesBtn.dataset.indirimliFiyat) : null;
            const resim = addToFavoritesBtn.dataset.resim;

            if (!stokKodu || !urunAdi || !fiyat || !resim) {
                alert('Ürün bilgileri eksik. Lütfen doğru bir ürün seçin.');
                return;
            }

            try {
                const response = await fetch('/api/users/favorites/add', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ stokKodu, urunAdi, fiyat, indirimliFiyat, resim })
                });

                const data = await response.json();

                if (response.ok) {
                    alert(data.message); // "Ürün favorilere eklendi!"
                    // Butonun görünümünü değiştirebilirsiniz (örn: "Favorilere Eklendi" yazmak veya kalbi doldurmak)
                    // addToFavoritesBtn.innerHTML = '<i class="fas fa-heart"></i> Favorilere Eklendi';
                    // addToFavoritesBtn.disabled = true; // Tekrar eklemeyi engellemek için
                } else {
                    alert(data.message || 'Favorilere eklenirken bir hata oluştu.');
                    if (response.status === 401) { // Token geçersizse
                        localStorage.removeItem('token');
                        window.location.href = '/giris';
                    }
                }
            } catch (error) {
                console.error('Favorilere ekleme hatası:', error);
                alert('Favorilere eklenirken bir ağ hatası oluştu.');
            }
        });
    }
});