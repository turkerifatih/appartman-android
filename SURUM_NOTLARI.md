# Appartman 2.0.0 — sürüm notları

## Yeni proje

- TEST 16.2.6 HTML'sinden ayrı, Capacitor tabanlı Android/iOS proje kopyası.
- Uygulama sürümü `2.0.0`, Android sürüm kodu `20000`.
- Android yükleme paketi `APPartman.apk` adıyla üretilir; uygulama etiketi `APPartman` ve kullanıcının sağladığı simge kullanılır.
- Popup raporu oluşturan HTML'deki kapanış etiketi düzeltildi; uygulamanın JavaScript kaynağını sayfa içeriği olarak göstermesi önlendi.
- Android test ve üretim derlemeleri için ayrı `test` ve `production` varyantları.

## Dosya ve yedekleme

- Makbuz görselleri uygulama verisinden Capacitor Filesystem'e taşınır; kayıtlar dosya referansını saklar.
- Eski görselleri taşırken dosya yazımı doğrulanmadan depolamadaki içerik silinmez.
- Otomatik ve güvenlik yedeği hataları artık kullanıcıya görünür hata bildirimi verir.
- Android yedekleme köprüsü `MainActivity` içinde kaydedilir; uygulama içi saklama, MediaStore İndirilenler ve seçili klasöre SAF yazımı eklenir.
- iOS Documents ve paylaşım akışı Capacitor Filesystem/Share eklentileriyle sağlanır.
- Geri tuşu `__appBack` ve `AppartmanHandleBack` üzerinden tek akışa yönelir; açık katman/sayfa önce kapanır, ana sayfada çift basış çıkış ister.
- Üretim derlemesinde Testler girişi kapalı, test derlemesinde açık kalır.

## Taşıma notu

16.2.6'dan yeni uygulamaya veri aktarımı için eski sürümden JSON yedeği alın ve 2.0.0 içinden geri yükleyin. Bu teslimde eski uygulama kimliği ve imza sertifikası bilinmediğinden doğrudan uygulama güncellemesi garantisi verilmez.

## Doğrulama

Kaynak incelemesi yapıldı; Android derlemesi, iOS derlemesi ve gerçek cihaz testleri bu teslim ortamında çalıştırılmadı. Sonuçlar [test planında](TEST_PLANI.md) “Bekliyor” olarak işaretlidir.
