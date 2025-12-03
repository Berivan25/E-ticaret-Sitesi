-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Anamakine: 127.0.0.1:3306
-- Üretim Zamanı: 18 May 2025, 20:42:26
-- Sunucu sürümü: 8.2.0
-- PHP Sürümü: 8.3.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Veritabanı: `bera_moda`
--

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `adresler`
--

DROP TABLE IF EXISTS `adresler`;
CREATE TABLE IF NOT EXISTS `adresler` (
  `id` int NOT NULL AUTO_INCREMENT,
  `kullanici_id` int NOT NULL,
  `adres_basligi` varchar(100) NOT NULL,
  `posta_kodu` varchar(10) NOT NULL,
  `telefon` varchar(15) NOT NULL,
  `adres_satiri` text NOT NULL,
  `ilce` varchar(50) NOT NULL,
  `il` varchar(50) NOT NULL,
  `ekleme_tarihi` datetime NOT NULL,
  `varsayilan_adres` tinyint NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `bildirimler`
--

DROP TABLE IF EXISTS `bildirimler`;
CREATE TABLE IF NOT EXISTS `bildirimler` (
  `bildirim_id` int NOT NULL AUTO_INCREMENT,
  `kullanici_id` int NOT NULL,
  `bildirim_icerigi` text NOT NULL,
  `bildirim_durumu` enum('okundu','okunmadı','','') NOT NULL,
  PRIMARY KEY (`bildirim_id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Tablo döküm verisi `bildirimler`
--

INSERT INTO `bildirimler` (`bildirim_id`, `kullanici_id`, `bildirim_icerigi`, `bildirim_durumu`) VALUES
(1, 1, 'yeni mesajınız var', 'okunmadı');

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `favoriler`
--

DROP TABLE IF EXISTS `favoriler`;
CREATE TABLE IF NOT EXISTS `favoriler` (
  `id` int NOT NULL AUTO_INCREMENT,
  `kullanici_id` int NOT NULL,
  `urun_id` int NOT NULL,
  `ekleme_tarihi` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Tablo döküm verisi `favoriler`
--

INSERT INTO `favoriler` (`id`, `kullanici_id`, `urun_id`, `ekleme_tarihi`) VALUES
(1, 2, 1, '2025-04-12 00:00:00');

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `kampanyali_urunler`
--

DROP TABLE IF EXISTS `kampanyali_urunler`;
CREATE TABLE IF NOT EXISTS `kampanyali_urunler` (
  `urun_id` int NOT NULL AUTO_INCREMENT,
  `urun_adi` varchar(100) NOT NULL,
  `katagori` varchar(50) NOT NULL,
  `aciklama` text NOT NULL,
  `eski_fiyat` decimal(10,0) NOT NULL,
  `baslangic_tarihi` date NOT NULL,
  `bitis_tarihi` date NOT NULL,
  `indirimli_fiyat` decimal(10,0) NOT NULL,
  PRIMARY KEY (`urun_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `kampanya_ve_indirimler`
--

DROP TABLE IF EXISTS `kampanya_ve_indirimler`;
CREATE TABLE IF NOT EXISTS `kampanya_ve_indirimler` (
  `kampanya_id` int NOT NULL AUTO_INCREMENT,
  `kampanya_adi` varchar(100) NOT NULL,
  `indirim_yuzdesi` decimal(10,0) NOT NULL,
  `baslangic_tarihi` date NOT NULL,
  `bitis_tarihi` date NOT NULL,
  `aktif_mi` tinyint(1) NOT NULL,
  PRIMARY KEY (`kampanya_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `katagoriler`
--

DROP TABLE IF EXISTS `katagoriler`;
CREATE TABLE IF NOT EXISTS `katagoriler` (
  `katagori_id` int NOT NULL AUTO_INCREMENT,
  `ad` varchar(100) NOT NULL,
  `aciklama` text NOT NULL,
  PRIMARY KEY (`katagori_id`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Tablo döküm verisi `katagoriler`
--

INSERT INTO `katagoriler` (`katagori_id`, `ad`, `aciklama`) VALUES
(1, 'Üst Giyim', 'Hırka, Bluz/Body,Elbise,Gömlek,İkili Takım,Kazak,Sweatshirt,Tshirt,Süveter'),
(2, 'Alt Giyim', 'Pantolon,Etek,Eşofman Altı,Jean'),
(3, 'Dış Giyim', 'Mont/Kaban, Ceket/Blazer,Kap/Yağmurluk, Kimono, Trençkot, Yelek'),
(4, 'Çanta / Cüzdan', 'Çanta, Çanta Charm');

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `kullanici`
--

DROP TABLE IF EXISTS `kullanici`;
CREATE TABLE IF NOT EXISTS `kullanici` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ad` varchar(50) NOT NULL,
  `soyad` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `kullanici_adi` varchar(50) NOT NULL,
  `sifre` varchar(255) NOT NULL,
  `telefon` varchar(15) NOT NULL,
  `adres` text NOT NULL,
  `dogum_tarihi` date NOT NULL,
  `cinsiyet` enum('Kadın','Erkek','Belirtmek istemiyorum','') NOT NULL,
  `kayit_tarihi` datetime NOT NULL,
  `son_giris_tarihi` datetime NOT NULL,
  `rol_id` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Tablo döküm verisi `kullanici`
--

INSERT INTO `kullanici` (`id`, `ad`, `soyad`, `email`, `kullanici_adi`, `sifre`, `telefon`, `adres`, `dogum_tarihi`, `cinsiyet`, `kayit_tarihi`, `son_giris_tarihi`, `rol_id`) VALUES
(1, 'Ayşe', 'Varan', 'ayse@example.com', 'aysevaran', 'asd123', '5551234567', 'İstanbul, Türkiye', '1995-05-15', 'Kadın', '2025-04-01 12:00:00', '2025-04-10 14:30:00', 1),
(2, 'Yılmaz', 'Demir', 'yılmaz@example.com', 'yılmazdemir', 'asd456', '5559876543', 'Ankara, Türkiye', '1992-08-20', 'Erkek', '2025-04-02 13:00:00', '2025-04-12 16:00:00', 2);

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `kullanici_rolleri`
--

DROP TABLE IF EXISTS `kullanici_rolleri`;
CREATE TABLE IF NOT EXISTS `kullanici_rolleri` (
  `rol_id` int NOT NULL AUTO_INCREMENT,
  `ad` varchar(50) NOT NULL,
  PRIMARY KEY (`rol_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `kullanici_rol_iliskisi`
--

DROP TABLE IF EXISTS `kullanici_rol_iliskisi`;
CREATE TABLE IF NOT EXISTS `kullanici_rol_iliskisi` (
  `id` int NOT NULL AUTO_INCREMENT,
  `kullanici_id` int NOT NULL,
  `rol_id` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Tablo döküm verisi `kullanici_rol_iliskisi`
--

INSERT INTO `kullanici_rol_iliskisi` (`id`, `kullanici_id`, `rol_id`) VALUES
(1, 1, 1);

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `odeme_tablosu`
--

DROP TABLE IF EXISTS `odeme_tablosu`;
CREATE TABLE IF NOT EXISTS `odeme_tablosu` (
  `odeme_id` int NOT NULL AUTO_INCREMENT,
  `siparis_id` int NOT NULL,
  `odeme_tarihi` datetime NOT NULL,
  `tutar` decimal(10,0) NOT NULL,
  `kullanici_id` int NOT NULL,
  `odeme_yontem_id` int NOT NULL,
  `odeme_durumu` varchar(50) NOT NULL,
  PRIMARY KEY (`odeme_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `odeme_yontemi`
--

DROP TABLE IF EXISTS `odeme_yontemi`;
CREATE TABLE IF NOT EXISTS `odeme_yontemi` (
  `id` int NOT NULL AUTO_INCREMENT,
  `aciklama` varchar(200) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Tablo döküm verisi `odeme_yontemi`
--

INSERT INTO `odeme_yontemi` (`id`, `aciklama`) VALUES
(1, 'Kredi Kartı'),
(2, 'Havale'),
(3, 'Kapıda Ödeme');

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `sepet`
--

DROP TABLE IF EXISTS `sepet`;
CREATE TABLE IF NOT EXISTS `sepet` (
  `id` int NOT NULL AUTO_INCREMENT,
  `kullanici_id` int NOT NULL,
  `toplam_tutar` decimal(10,0) NOT NULL,
  `kayit_tarihi` datetime NOT NULL,
  `urun_id` int NOT NULL,
  `miktar` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `siparisler`
--

DROP TABLE IF EXISTS `siparisler`;
CREATE TABLE IF NOT EXISTS `siparisler` (
  `siparis_id` int NOT NULL AUTO_INCREMENT,
  `kullanici_id` int NOT NULL,
  `siparis_tarihi` datetime NOT NULL,
  `toplam_tutar` decimal(10,0) NOT NULL,
  `siparis_durum_id` int NOT NULL,
  `odeme_yontem_id` int NOT NULL,
  `kargo_adresi` varchar(255) NOT NULL,
  `kupon_id` int NOT NULL,
  PRIMARY KEY (`siparis_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `siparis_detayları`
--

DROP TABLE IF EXISTS `siparis_detayları`;
CREATE TABLE IF NOT EXISTS `siparis_detayları` (
  `siparis_detay_id` int NOT NULL AUTO_INCREMENT,
  `siparis_id` int NOT NULL,
  `urun_id` int NOT NULL,
  `miktar` int NOT NULL,
  `birim_fiyat` decimal(10,0) NOT NULL,
  PRIMARY KEY (`siparis_detay_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `siparis_durumu`
--

DROP TABLE IF EXISTS `siparis_durumu`;
CREATE TABLE IF NOT EXISTS `siparis_durumu` (
  `id` int NOT NULL AUTO_INCREMENT,
  `aciklama` varchar(200) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `siparis_kuponlari`
--

DROP TABLE IF EXISTS `siparis_kuponlari`;
CREATE TABLE IF NOT EXISTS `siparis_kuponlari` (
  `kupon_id` int NOT NULL AUTO_INCREMENT,
  `kupon_kodu` varchar(150) NOT NULL,
  `indirim_miktari` decimal(10,0) NOT NULL,
  `son_kullanma_tarihi` datetime NOT NULL,
  `aktif` tinyint NOT NULL,
  PRIMARY KEY (`kupon_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `tedarikci`
--

DROP TABLE IF EXISTS `tedarikci`;
CREATE TABLE IF NOT EXISTS `tedarikci` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ad` varchar(100) NOT NULL,
  `soyad` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `adres_id` int NOT NULL,
  `il` varchar(50) NOT NULL,
  `ilce` varchar(50) NOT NULL,
  `telefon` varchar(15) NOT NULL,
  `kayit_tarihi` datetime NOT NULL,
  `aktif_mi` tinyint NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `urunler`
--

DROP TABLE IF EXISTS `urunler`;
CREATE TABLE IF NOT EXISTS `urunler` (
  `urun_id` int NOT NULL AUTO_INCREMENT,
  `aciklama` varchar(200) NOT NULL,
  `ad` varchar(100) NOT NULL,
  `stok_miktari` int NOT NULL,
  `fiyat` decimal(10,0) NOT NULL,
  `katagori_id` int NOT NULL,
  `gorsel_url` varchar(250) NOT NULL,
  `ekleme_tarihi` datetime NOT NULL,
  `aktif` tinyint NOT NULL,
  `tedarikci_id` int NOT NULL,
  PRIMARY KEY (`urun_id`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Tablo döküm verisi `urunler`
--

INSERT INTO `urunler` (`urun_id`, `aciklama`, `ad`, `stok_miktari`, `fiyat`, `katagori_id`, `gorsel_url`, `ekleme_tarihi`, `aktif`, `tedarikci_id`) VALUES
(1, 'Şık ve rahat bir yaz elbisesi', 'Kadın Elbisesi', 50, 150, 1, 'https://example.com/elbise.jpg', '2025-04-14 10:00:00', 1, 1),
(4, 'Şık ve rahat kadın bluzu', 'Kadın Bluz', 50, 200, 1, 'images-20250502-WA0263.jpg', '2025-05-02 00:00:00', 1, 1);

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `urun_fotograflari`
--

DROP TABLE IF EXISTS `urun_fotograflari`;
CREATE TABLE IF NOT EXISTS `urun_fotograflari` (
  `id` int NOT NULL AUTO_INCREMENT,
  `urun_id` int NOT NULL,
  `foto_url` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `yorumlar`
--

DROP TABLE IF EXISTS `yorumlar`;
CREATE TABLE IF NOT EXISTS `yorumlar` (
  `id` int NOT NULL AUTO_INCREMENT,
  `kullanici_id` int NOT NULL,
  `urun_id` int NOT NULL,
  `puanlama` int NOT NULL,
  `kullanici_yorumu` text NOT NULL,
  `yorum_tarihi` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
