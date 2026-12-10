# APPartman 2.0.2-test — Paket 5 değişiklik özeti

## Kullanıcı testinden çıkan düzeltmeler

- **Raporlar açılmıyor:** `reportPeriod` değişkeni kullanılmadan önce tanımlı değildi. Rapor ekranı çizilirken oluşan hata sekmenin ana sayfada kalmasına neden oluyordu. Varsayılan `month` değeri tanımlandı; alt navigasyondaki Raporlar düğmesi `openReports()` üzerinden açıkça bağlandı.
- **Borç kartları görünmüyor:** Borç Düzenle ekranına girildiğinde filtre değeri `Tümü` olarak atanıyordu; filtre eşleştiricisi yalnızca `all` özel değerini tanıyordu. Varsayılan `all` yapıldı. Bu düzeltme borç üretim/tahsilat hesaplarına dokunmaz.
- **Filtre sırası:** Aidat, Ek Ödeme, Demirbaş, Yakıt sabitlendi; alt türler kendi kategorileri altında sıralanır.
- **QR:** 170 birimlik küçük alan, 190 birime büyütüldü; sol sütunda ortalandı, beyaz sessiz alan ve koyu çerçeve eklendi.
- **Geri tuşu:** Sayfa geçmişini 40 adıma kadar biriktiren özel navigasyon kaldırıldı. Açık katman > belirli alt sayfa > ana sayfa > ana sayfada çift basış çıkış sırası kullanılır.
- **Dosya erişimi:** İlk açılışta izin istenmez. Dosya işlemi başlatıldığında izin modalı açılır. Vazgeç yalnızca o işlemi iptal eder; uygulamanın diğer bölümleri kullanılabilir.
- **Paylaşım:** Dördüncü pakette eklenen Android FileProvider yapılandırması ve cache tabanlı paylaşım korunmuştur.

## Korunan alanlar

- `source-original/APPartman-2.1.0.html` değiştirilmemiştir.
- Borç üretme, tahsilat, gecikme cezası ve bakiye iadesi hesaplarına müdahale edilmemiştir.
- Android uygulama kimliği `com.appartman.mobile.test` korunmuştur.

## Doğrulama sınırı

HTML/JavaScript statik kontrolü ve filtre mantığı otomatik test edilebilir. Gerçek Android geri tuşu, klasör izin penceresi, QR Lens uyumluluğu, dosya paylaşımı ve ekran akışı APK üzerinde cihaz testi gerektirir.
