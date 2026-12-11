# APPartman 2.1.1 — Y1 / Y2 / Y3 teknik uygulama paketi

## Kapsam
Bu belge Y1/Y2/Y3 yüksek öncelikli teknik kapsamını açıklar. O1/O2/O3/O4 ve E1/E2/E3 için ek teknik kapsam O1_O2_O3_O4_E1_E2_E3_TEKNIK_UYGULAMA_PAKETI.md dosyasındadır. Önceden onaylanan Gider Detayı buton yerleşimi korunur.

## Y1 — Belge yönetiminde bellek kullanımı
- Native bridge, uygulama açılışında belge referanslarını Base64 içerikle hydrate etmez.
- Eski Base64 alanları dosya alanına taşınırken başarılı yazımdan sonra bellekteki Base64 alanı kaldırılır; localStorage'da dosya referansı tutulur.
- Tekil belge okuma yordamı, gider eki (`docDataRef`), karar eki (`ref`) ve makbuz (`receiptImageRef`) için kullanılır.
- Gider eki, karar eki ve makbuz yalnızca görüntüleme/paylaşma/önizleme gerektiğinde okunur.
- Bir kayıtta birden fazla belge alanı bulunması hâlinde her alan ayrı taşınır.
- APPartman klasörü sonradan seçildiğinde mevcut belge referansları sırayla dışa aktarılır; bütün belgeler eşzamanlı belleğe yüklenmez.
- Ekran tasarımları değiştirilmez; mevcut buton ve durum etiketleri referans alanlarını da dikkate alır.

## Y2 — Yedekleme ve geri yükleme
- Yedek biçim sürümü 5'tir; doğrulayıcı eski sürüm 4 yedekleri de kabul eder.
- JSON geri yükleme sınırı 250 MB'tır.
- Her yedek için `<yedek-adı>_Belgeler` adında ayrı bir ek klasörü oluşturulur.
- Android'de ekler uygulama özel yedek alanına ve seçili Telefon/APPartman SAF klasörüne yazılır.
- Yedek klasörü sonradan seçilirse özel alandaki yedek JSON dosyalarıyla eşleşen belge klasörleri de SAF alanına kopyalanır; manifestteki ek sayısı kopyalanan dosya sayısıyla doğrulanır.
- JSON içindeki `data.documents` manifesti, her ekin uygulama içi hedef yolunu, yedek klasöründeki dosya adını, MIME türünü ve yaklaşık bayt boyutunu içerir. Belge Base64 içerikleri JSON'a gömülmez.
- Geri yüklemede manifestteki ekler önce uygulama dosya alanına kopyalanır; sonra uygulama verisi atomik olarak yazılır.
- Eski v4 yedekler manifest içermiyorsa mevcut Base64 taşıma yolu üzerinden uyumlu biçimde işlenir.
- Yedek ekranında JSON boyutu ile ayrı eklerin toplam boyutu birlikte gösterilir.

## Y3 — Bozuk verinin korunması
- `apt` anahtarı JSON olarak okunamazsa ham içerik `appartman_corrupt_apt_recovery_v1` anahtarına kopyalanır.
- Açılışta “Son yedekten dönmek ister misiniz?” kurtarma penceresi gösterilir.
- Kurtarma tamamlanana kadar normal kayıt, otomatik yedek ve güvenlik yedeği işlemleri engellenir.
- Kurtarma sırasında geçersiz/boş varsayılan veri eski içeriğin üzerine yazılmaz.
- Eski v4 yedekten belge taşıması, geçersiz mevcut `apt` anahtarını okumadan ayrık geri yükleme adayı üzerinde çalışır.
- Geri yükleme başarısız olursa mevcut depolama anahtarları atomik geri alma ile korunur; ham kurtarma kopyası silinmez.
- Ham verinin ayrı anahtara kalıcı kopyalanamadığı durumda geri yükleme engellenir; orijinal bozuk kayıt yanlışlıkla üzerine yazılmaz.

## Değiştirilen kaynak dosyaları
- `www/index.html`
- `www/native-bridge.js`
- `native-templates/android/app/src/main/java/com/appartman/mobile/AppartmanNativePlugin.kt`
- `TEST_PLANI.md`
- `SURUM_NOTLARI.md`
- `APPartman-2.1.1-TEST-TESLIMI.md`

## Kontrol ve bekleyen işler
- Inline JavaScript sözdizimi kontrolü: başarılı.
- Native bridge JavaScript sözdizimi kontrolü: başarılı.
- Kotlin derlemesi: yapılmadı.
- GitHub Actions: kullanıcı talebi nedeniyle çalıştırılmadı.
- Yeni APK: üretilmedi.
- Android cihaz testleri: bekliyor. Özellikle çok belgeli yedek, 25 MB üstü yedek, SAF klasöründen eklerin geri alınması, bozuk localStorage ve eski v4 yedek senaryoları gerçek cihazda doğrulanmalıdır.
