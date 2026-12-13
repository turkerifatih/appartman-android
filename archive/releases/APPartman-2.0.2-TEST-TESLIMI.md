# APPartman Android 2.0.2 — test teslimi

## Bu pakette
- Dosya erişimi ilk açılışta değil, dosya işlemi başlatıldığında istenir.
- İzin penceresinde Vazgeç seçeneği vardır; kullanıcı dosya işlemini iptal edip uygulamayı kullanmaya devam edebilir.
- Raporlar sekmesinin açılmama ve Borç Düzenle filtresinin kayıtları gizleme hataları giderildi.
- QR kod büyütüldü ve çerçevelendi; Android geri akışı sadeleştirildi.
- İlk Android açılışında zorunlu dosya erişimi karşılama ekranı.
- Dosya erişimi gerekçeleri, kopyalanabilir `APPartman` klasör adı ve İzin Ver düğmesi.
- Vazgeç seçilirse yalnızca dosya işlemi iptal edilir; uygulamanın diğer bölümleri kullanılmaya devam eder.
- İzin tamamlanınca aynı ölçülerde başarı bilgilendirmesi ve ardından mevcut yapı/yönetici Hoş Geldiniz ekranı açılır.
- Yedekleme ekranından klasör seçme düğmesi ve ilk kullanım açıklaması kaldırıldı.
- Aynı klasör seçme işlevi Testler ekranında korundu.
- Android `versionName`: `2.0.2`; `versionCode`: `20200`.
- `source-original/APPartman-2.1.0.html` değiştirilmedi.

## Cihazda test edilecekler
1. Temiz kurulumda dosya erişimi ekranı ilk dosya işleminde isteğe bağlı görünmeli.
2. `APPartman` kopyala düğmesi panoya doğru metni yazmalı.
3. İzin Ver, Android klasör seçicisini açmalı.
4. Kullanıcı APPartman klasörünü seçip izin verdiğinde klasör erişimi kalıcı olmalı.
5. Vazgeç seçilirse yalnızca dosya işlemi iptal edilmeli; uygulama kullanılmaya devam edilebilmeli.
6. İzin sonrası başlatılan dosya işlemi devam etmeli.
7. Yedekleme sayfasında klasör seçme düğmesi görünmemeli; Testler sayfasında bulunmalı.
8. Makbuz, hesap ekstresi ve JSON yedeği APPartman klasörüne yazılmalı.

Bu teslim kaynak kod paketidir. Bu çalışma ortamında Android SDK ile APK derlemesi yapılmadı; GitHub Actions üzerinden yeni APK oluşturulmalı ve gerçek cihazda doğrulanmalıdır.


## 2.0.2 – Dördüncü düzeltme paketi

- Android proje hazırlama betiği, `file_paths.xml` şablonu tek tek dosya yüklemesinde eksik kalsa bile güvenli varsayılan XML kaynağını otomatik üretir.
- Capacitor Share için Android `FileProvider` bildirimi ve `@xml/file_paths` meta-data tanımı hazırlama aşamasında güvenceye alınır; `cap sync` sonrasında eksikse derleme öncesi açık hata verilir.
- Makbuz/görsel paylaşımı Android cache alanından yapılmaya devam eder; FileProvider yapılandırması artık proje hazırlama adımında doğrulanır.
- İlk açılış ekranındaki `APPartman` kopyalama düğmesi Android yerel pano API'sini kullanır; web panosu ve seçerek kopyalama geri dönüşleri korunur.
- Android sürüm adı 2.0.2, versionCode 20200 olarak korunmuştur. Bu paket test amaçlıdır; gerçek cihaz doğrulaması gerektirir.


## Paket 5 — yeni testler
- Raporlar ekranına geçiş ve rapor dönemi seçimi.
- Borç Düzenle varsayılan filtresinde açık borç kartlarının görünmesi.
- Filtre kategorilerinin Aidat, Ek Ödeme, Demirbaş, Yakıt sıralaması.
- QR kodun Google Lens ve bağımsız QR okuyucularla okunması.
- Android geri tuşunun katman/üst ekran/ana sayfa/çift basış sırası.
- Makbuz, yedek, hesap özeti/ekstre/döküm ve ek belge işlemlerinde izin penceresi; Vazgeç ve İzin Ver davranışları.
- Android makbuz paylaşımının FileProvider üzerinden açılması.
