# APPartman Android 2.0.1 — test teslimi

## Bu pakette
- İlk Android açılışında zorunlu dosya erişimi karşılama ekranı.
- Dosya erişimi gerekçeleri, kopyalanabilir `APPartman` klasör adı ve İzin Ver düğmesi.
- İzin verilmeden uygulama kurulum akışı ilerlemez; seçim iptal edilirse tekrar deneme yapılır.
- İzin tamamlanınca aynı ölçülerde başarı bilgilendirmesi ve ardından mevcut yapı/yönetici Hoş Geldiniz ekranı açılır.
- Yedekleme ekranından klasör seçme düğmesi ve ilk kullanım açıklaması kaldırıldı.
- Aynı klasör seçme işlevi Testler ekranında korundu.
- Android `versionName`: `2.0.1`; `versionCode`: `20100`.
- `source-original/APPartman-2.1.0.html` değiştirilmedi.

## Cihazda test edilecekler
1. Temiz kurulumda dosya erişimi ekranı ilk açılışta zorunlu görünmeli.
2. `APPartman` kopyala düğmesi panoya doğru metni yazmalı.
3. İzin Ver, Android klasör seçicisini açmalı.
4. Kullanıcı APPartman klasörünü seçip izin verdiğinde klasör erişimi kalıcı olmalı.
5. İzin iptal edilirse uygulama kurulumuna geçilememeli.
6. İzin sonrası başarı penceresi, ardından yapı/yönetici Hoş Geldiniz ekranı görünmeli.
7. Yedekleme sayfasında klasör seçme düğmesi görünmemeli; Testler sayfasında bulunmalı.
8. Makbuz, hesap ekstresi ve JSON yedeği APPartman klasörüne yazılmalı.

Bu teslim kaynak kod paketidir. Bu çalışma ortamında Android SDK ile APK derlemesi yapılmadı; GitHub Actions üzerinden yeni APK oluşturulmalı ve gerçek cihazda doğrulanmalıdır.


## 2.0.1 – Dördüncü düzeltme paketi

- Android proje hazırlama betiği, `file_paths.xml` şablonu tek tek dosya yüklemesinde eksik kalsa bile güvenli varsayılan XML kaynağını otomatik üretir.
- Capacitor Share için Android `FileProvider` bildirimi ve `@xml/file_paths` meta-data tanımı hazırlama aşamasında güvenceye alınır; `cap sync` sonrasında eksikse derleme öncesi açık hata verilir.
- Makbuz/görsel paylaşımı Android cache alanından yapılmaya devam eder; FileProvider yapılandırması artık proje hazırlama adımında doğrulanır.
- İlk açılış ekranındaki `APPartman` kopyalama düğmesi Android yerel pano API'sini kullanır; web panosu ve seçerek kopyalama geri dönüşleri korunur.
- Android sürüm adı 2.0.1, versionCode 20100 olarak korunmuştur. Bu paket test amaçlıdır; gerçek cihaz doğrulaması gerektirir.
