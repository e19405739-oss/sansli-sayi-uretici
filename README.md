# 🎱 Şanslı Sayı Üretici
> Fiziksel top çekimi animasyonu ile şansınızı test edin, kolonlarınızı oluşturun.

[![Live Demo](https://img.shields.io/badge/Canlı%20Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://sansli-sayi-uretici.netlify.app)
[![License: MIT](https://img.shields.io/badge/Lisans-MIT-yellow.svg?style=for-the-badge)](LICENSE)

---

## ✨ Özellikler

*   🎮 **3 Farklı Oyun Modu**: Sayısal Loto (6/90), Şans Topu (5/34 + 1/14), On Numara (10/80) desteği.
*   🎬 **Fiziksel Çekim Animasyonu**: CSS tabanlı, topların havada zıplama, çarpışma ve sonuçlanma hissini veren akıcı animasyonlar.
*   📋 **Kolay Paylaşım**: Üretilen sayıları tek tıkla panoya kopyalama veya `.txt` dosyası olarak indirme.
*   🕰️ **Geçmiş Kayıtları**: Tarayıcı `localStorage` kullanılarak çekim geçmişiniz saklanır, sayfa yenilense bile kaybolmaz.
*   📱 **Tam Uyumlu (Responsive)**: Masaüstü, tablet ve mobil cihazlarda sorunsuz çalışır.
*   ⚡ **Saf ve Hızlı**: Harici kütüphane veya framework yok; sadece HTML, CSS ve Vanilla JS.

---

## 🛠️ Teknolojiler

| Teknoloji | Kullanım Amacı |
| :--- | :--- |
| **HTML5** | Anlamsal yapı ve erişilebilirlik |
| **CSS3** | Flexbox/Grid layout, Keyframe animasyonları, CSS Variables |
| **Vanilla JavaScript (ES6+)** | Mantık, DOM manipülasyonu, `localStorage` yönetimi |

---

## 🚀 Kurulum ve Çalıştırma

Proje derleme veya bağımlılık kurma gerektirmez. Sadece statik dosyalardır.

```bash
# 1. Depoyu klonlayın
git clone https://github.com/kullanici-adiniz/sansli-sayi-uretici.git

# 2. Klasöre gidin
cd sansli-sayi-uretici

# 3. index.html dosyasını tarayıcınızda açın
# (VS Code "Live Server" eklentisi ile açmanız önerilir)
```

> **Not:** `localStorage` güvenlik politikaları nedeniyle `file://` protokolü yerine `http://` veya `https://` (Live Server) üzerinden test edilmesi gerekir.

---

## 📂 Proje Yapısı

```text
sansli-sayi-uretici/
├── index.html          # Ana yapı ve oyun seçimi
├── style.css           # Tüm stiller, animasyonlar ve temalar
├── app.js              # Oyun mantığı, animasyon kontrolü, storage
└── README.md           # Bu dosya
```

---

## 🎮 Kullanım

1.  **Oyun Seçin**: Üst kısımdan "Sayısal Loto", "Şans Topu" veya "On Numara" butonlarından birine tıklayın.
2.  **Çekim Yapın**: **"Şansımı Dene"** butonuna basın. Toplar havalanacak, dönecek ve sonuçlar belirecektir.
3.  **Sonuçları Alın**: Üretilen numaralar alt kısımda listelenecektir.
4.  **Kaydedin**: **Kopyala** ile panoya alıp forma yapıştırın ya da **İndir** ile `sansli-sayilar.txt` dosyası olarak bilgisayarınıza kaydedin.
5.  **Geçmişi Görün**: "Geçmiş" bölümünden önceki çekimlerinize bakın veya temizleyin.

---

## 📄 Lisans

Bu proje **MIT Lisansı** ile lisanslanmıştır. Detaylar için [`LICENSE`](LICENSE) dosyasına bakınız.

---

<div align="center">
  <sub>Keyifli çekimler, bol şans! 🍀</sub>
</div>
