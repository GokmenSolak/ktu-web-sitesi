# Karadeniz Teknik Üniversitesi (KTÜ) Resmi Web Sitesi Tasarım Projesi

Bu proje, **Web Tasarımı** dersi kapsamında Karadeniz Teknik Üniversitesi (KTÜ) için modern, responsive ve kurumsal kimliğe uygun olarak sıfırdan tasarlanan web sitesi uygulamasıdır.

## Grup Bilgileri
- **Grup No:** 13
- **1. Öğrenci:** Hamdi Gökmen Solak - 445230
- **2. Öğrenci:** Hikmet Mete Efe - 445236
- **3. Öğrenci:** Abdulbaki Bozbek - 445247

## Görev Dağılımı (Kim Neyi Yaptı?)
- **Hamdi Gökmen Solak (445230):** Ana sayfa (`index.html`), Hero video entegrasyonu ve kaydırmalı video arka plan geçiş efekti, açılır (dropdown) menülü kurumsal header, görsel kontrast/doku tasarımı ve responsive mimari (`css/style.css`).
- **Hikmet Mete Efe (445236):** Kurumsal & Tarihçe (`kurumsal.html`) ve Programını Bul (`programlar.html`) sayfaları, canlı arama/filtreleme JavaScript mantığı, alt sayfa etkileşimli Canvas banner efekti (`js/main.js`) ve Akademik Takvim / Kütüphane / Uluslararası bölümleri.
- **Abdulbaki Bozbek (445247):** İletişim & SSS (`iletisim.html`) sayfası, form doğrulama, ÖİDB / Haftalık Yemek Listesi / Öğrenci Kulüpleri bölümleri, KTÜ resmi veri ve bağlantı doğrulaması, görsel optimizasyon ve GitHub Pages yayını.

## Klasör ve Dosya Yapısı
```text
/
├── index.html               # Ana Sayfa (Hero Video + 5 Seçmeli Bölüm)
├── kurumsal.html            # Alt Sayfa 1: Kurumsal Tanıtım & Tarihçe
├── programlar.html          # Alt Sayfa 2: Programını Bul (Arama & Filtreleme)
├── iletisim.html            # Alt Sayfa 3: İletişim Formu, Öğrenci Hizmetleri & SSS
├── README.md                # Proje dokümantasyonu ve etik beyan
├── css/
│   └── style.css            # Harici stil dosyası (Flexbox, Grid, Responsive)
├── js/
│   └── main.js              # Etkileşim modülleri (Menü, Sayaç, Filtre, Form, Canvas, Erişilebilirlik)
├── img/
│   ├── ktu-amblem.png       # Resmi KTÜ amblemi (Header & Favicon)
│   ├── ktu-logo-yatay.png   # Resmi KTÜ 1955 yatay logosu (Footer & Kurumsal)
│   ├── kanuni-kampus.jpg    # KTÜ Merkez Kanuni Kampüsü Haritası
│   ├── hero-poster.jpg      # Hero video açılış posteri
│   ├── haber-1.svg          # Haber görseli 1
│   ├── haber-2.svg          # Haber görseli 2
│   ├── haber-3.svg          # Haber görseli 3
│   ├── tarihce-1955.svg     # 1955 Kuruluş Kanunu görseli
│   ├── hex-pattern.svg      # Açık bölümler için silik altıgen (arı peteği) doku
│   └── kampus-video-poster.jpg # Kampüs tanıtım videosu kapak görseli
└── video/
    ├── ktu-hero.mp4         # Yerel Hero tanıtım videosu (22,99 MB, 1080p H264)
    └── kampus-tanitim.mp4   # Kampüs Tanıtım Videosu (22,19 MB, 720p H264)
```

## Sayfa Yapısı ve Özellikler
- **Kurumsal Navigasyon (Tüm Sayfalarda Ortak):**
  - Üst yardımcı şerit (*Araştırma Üniversitesi, Sayılarla KTÜ, Aday Öğrenci, Mezun, Kütüphane, Farabi Hastanesi, UBYS*).
  - KTÜ resmi menü başlıklarını içeren açılır (dropdown) ana menü (*Üniversitemiz, Akademik, Araştırma, Öğrenci, Uluslararası, İletişim, BYS Giriş*). Tüm alt menüler, yönergedeki 1 ana sayfa + 3 alt sayfa kapsamını koruyarak site içi hedef bölümlere (`#id` ve `scroll-margin-top`) yönlendirilmiştir.
- **Erişilebilirlik Paneli (Tüm Sayfalarda Ortak):**
  - Sağ kenardaki sabit düğme üzerinden açılan çekmece panelde **8 Hızlı Profil** (*Az Gören, Disleksi, DEHB, Epilepsi, Renk Körlüğü, Katarakt, Yaşlı Dostu, Motor Bozukluk*) ve **Özel Ayarlar** (*Renk Körlüğü/Yüksek Kontrast/Gri Tonlama filtreleri, Koyu Mod, Mavi Işık, Resim Gizle, Yazı Boyutu, Disleksi Fontu, Metin/Satır Boşluğu, Sola Yasla, Türkçe Sesli Oku, Okuma Şeridi, Başlık/Bağlantı Vurgusu, Büyük İmleç, Animasyon Durdur*) yer alır. Tercihler `localStorage` ile sayfalar arasında korunur; harici kütüphane veya kopya kod kullanılmadan sıfırdan geliştirilmiştir.
- **Etkileşimli Alt Sayfa Bannerları & Görsel Ritim:**
  - `kurumsal.html`, `programlar.html` ve `iletisim.html` üst bannerlarında harici kütüphane kullanılmadan geliştirilen **HTML5 Canvas** animasyonu yer alır; fare imleci banner üzerinde gezindikçe 3 katmanlı geometrik sembol halkası imleci takip eder, yakındaki şekiller manyetik çekimle altın bağlantı çizgileri oluşturur ve tıklamalarda altıgen dalga efekti yayılır.
  - Açık bölümlerde silik altıgen arı peteği dokusu (`img/hex-pattern.svg`), alternatif bölümlerde yumuşak buz mavisi/gri (`#EAF0F7`) zemin ve her alt sayfada bir **koyu lacivert kurumsal vurgu şeridi** (*Kalite Komisyonu, Kütüphane, Haftalık Yemek Listesi*) kullanılarak okunabilirlik ve görsel kontrast güçlendirilmiştir.
- **`index.html` (Ana Sayfa):**
  - **Zorunlu bölümler:** Resmi KTÜ amblemli Header ve açılır menü; tam ekran döngülü Hero Video (`autoplay muted loop playsinline`, `poster="img/hero-poster.jpg"`), videoyu gölgelemeyen sade sol-alt metin yerleşimi ve aşağı kaydırdıkça *Sayılarla KTÜ* bölümünün arka planına geçip ardından kademeli kaybolan geçişli video katmanı; KTÜ 1955 yatay logolu Footer (iletişim bilgileri ve doğrulanmış resmi sosyal medya hesapları).
  - **Seçmeli bölümler (5 adet):** Hızlı Erişim Şeridi, Öne Çıkan Odak Alanları Vitrini, Sayılarla KTÜ (4 Aralık 2026 güncel resmi istatistikleri ve `IntersectionObserver` sayaç animasyonu), Haberler & Duyurular (manşet haber + ikincil haber kartları ve beyaz zemin ağırlıklı, mavi detay vurgulu kategori filtreli duyuru panosu), Kampüste Yaşam (KTÜ Merkez Kanuni Kampüsü Haritası, tam boyut önizleme ve altında yer alan **Kampüs Tanıtım Videosu** oynatıcısı).
- **`kurumsal.html` (Alt Sayfa 1 – Kurumsal Tanıtım):**
  - 1955 kuruluş tarihçesi, Misyon & Vizyon, kronolojik zaman çizelgesi, **Kalite Komisyonu ve Akreditasyon** (koyu vurgu şeridi; YÖKAK, MÜDEK, FEDEK, TEPDAD), **Mezunlarla İlişkiler** ve **KTÜ Farabi Hastanesi** tanıtım bölümleri.
- **`programlar.html` (Alt Sayfa 2 – Arama & Filtreleme):**
  - KTÜ'nün 12 fakültesindeki **61 güncel lisans programında** (KTÜ ÖİDB & 2026 YÖK Atlas verileriyle) puan türü sekmeleri (*Tümü, SAY, EA, SÖZ, DİL*), kendi içinde kaydırılabilir (scrollable) kompakt vitrin, anahtar kelime ve fakülte bazlı canlı arama/filtreleme (tüm bölümler için 2026 YKS sıralama bilgileriyle); **2026–2027 Akademik Takvim Özeti**, **Faik Ahmet Barutçu Kütüphanesi** (koyu vurgu şeridi) ve **Uluslararası İlişkiler & Erasmus+** bölümleri.
- **`iletisim.html` (Alt Sayfa 3 – Form & Soru-Cevap):**
  - KTÜ resmi iletişim kartları, JavaScript doğrulamalı iletişim formu, **Öğrenci İşleri Daire Başkanlığı (ÖİDB)**, **Haftalık Öğrenci Yemek Listesi (SKS)** (koyu vurgu şeridi), **KTÜ Öğrenci Kulüpleri** ve **Sıkça Sorulan Sorular (SSS)** akordeonu.

## Teknik Uyumluluk
- Tüm sayfalarda semantik HTML5 etiketleri (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) ve tarayıcı sekme ikonu (*Favicon*) kullanılmıştır.
- Tüm stiller tek bir harici CSS dosyasında (`css/style.css`) toplanmış; **inline CSS (`style="..."`) ve `<style>` etiketi hiç kullanılmamıştır**.
- Sayfa düzeni **CSS Flexbox ve CSS Grid** ile kurulmuş; tablet ve mobil ekranlar için (`1120px`, `980px`, `600px`, `380px`) dosyanın sonunda konumlandırılmış temiz kırılım noktaları, `overflow-x: clip` ve `overflow-wrap: anywhere` taşma korumaları ile `100svh` / `100dvh` mobil görünüm desteği eklenmiştir.

## Kullanılan Şablon / Tasarım İlhamı
- Hazır bir HTML şablonu indirilmemiş, proje sıfırdan yazılmıştır.
- İki kademeli üst menü (utility bar + dropdown menü) ve tam ekran hero video açılışında yönergede örnek gösterilen [Hacettepe Üniversitesi](https://www.hacettepe.edu.tr) ve [Johns Hopkins University](https://www.jhu.edu) ana sayfalarından tasarım ilhamı alınmıştır.

## Kullanılan Yapay Zekâ Araçları (Etik Beyan)
- **Google Gemini:** Proje klasör mimarisinin planlanması, semantik HTML5 iskeletinin, harici CSS (Flexbox/Grid, responsive kırılım noktaları, görsel kontrast/doku ve açılır menü) tasarım sisteminin, Vanilla JavaScript etkileşimlerinin (mobil menü, kaydırmalı video geçişi, sayaç animasyonu, canlı program filtreleme, form doğrulama, SSS akordeonu, alt sayfa bannerlarında imleci takip eden HTML5 Canvas geometrik ağ + tıklama dalgası efekti ve sıfırdan yazılan Erişilebilirlik Paneli) ve yardımcı vektörel SVG görsellerinin oluşturulmasında destek aracı olarak kullanılmıştır. Üretilen tüm kodlar grup üyeleri tarafından incelenmiş, KTÜ resmi verilerine göre doğrulanmış ve sunumda açıklanabilecek şekilde özümsenmiştir.
- **Claude Code & FFmpeg:** Yalnızca ana sayfadaki **Kampüs Tanıtım Videosu**nun (`video/kampus-tanitim.mp4`) düzenlenmesi, kurgulanması ve web uyumlu formata dönüştürülmesi (video editi) için kullanılmıştır; web sitesinin HTML, CSS ve JavaScript kodlarında kullanılmamıştır.

## Kullanılan Kütüphaneler
- **Google Fonts:** `Plus Jakarta Sans` ve `Playfair Display` yazı tipleri.
- **Font Awesome 6.5.2 (CDN):** Kurumsal arayüz ikonları.

## Video, Görsel ve Veri Kaynakları
- **Hero Videosu (`video/ktu-hero.mp4`):** *KTÜ | Kampüs Turu | 4K* — KTÜ TV (Karadeniz Teknik Üniversitesi Kurumsal İletişim Koordinatörlüğü Radyo/TV Birimi), [https://www.youtube.com/watch?v=asuHZ8T4mT0](https://www.youtube.com/watch?v=asuHZ8T4mT0) (Yönerge gereği YouTube'dan gömülmemiş, yerel MP4 dosyası olarak 25 MB altında projeye entegre edilmiştir).
- **Kampüs Tanıtım Videosu (`video/kampus-tanitim.mp4`):** Ana sayfadaki Kanuni Yerleşkesi bölümü için **Claude Code** ve **FFmpeg** aracı kullanılarak düzenlenmiş ve 25 MB altında (22,19 MB, 720p H.264) yerel MP4 dosyası olarak projeye entegre edilmiştir.
- **Görseller (`img/`):** Resmi KTÜ amblemi (`ktu-amblem.png`), resmi KTÜ 1955 yatay logosu (`ktu-logo-yatay.png`), KTÜ Merkez Kanuni Kampüsü Haritası (`kanuni-kampus.jpg`), videodan üretilen açılış posteri (`hero-poster.jpg`) ve haber/tarihçe vektörel SVG görselleri.
- **Resmi İstatistikler:** [sayilarla.ktu.edu.tr](https://sayilarla.ktu.edu.tr/) (Son güncelleme: 4 Aralık 2026) ve KTÜ birim verileri (12 Fakülte, 6 Enstitü, 1 Yüksekokul, 8 MYO).
- **Resmi Kurumsal Bağlantılar & Sosyal Medya:** `ktu.edu.tr`, `ktu.edu.tr/kik`, `bys.ktu.edu.tr`, `ubys.ktu.edu.tr`, `ktu.edu.tr/library`, `ktu.edu.tr/farabi`, `ktu.edu.tr/oidb`, `ktu.edu.tr/sks/yemeklistesi`, `ktu.edu.tr/digk`, `ktu.edu.tr/kalite`, `ktu.edu.tr/mezun` ve resmi `@tcktu1955` sosyal medya hesapları.
