# APPartman 2.0.4

Android ve iOS için Capacitor tabanlı yeni proje kopyasıdır. Kaynak HTML, `source-original/APPartman_TEST_16_2_6.html` altında aynen saklanır; uygulama kopyası `www/index.html` dosyasındadır.

## Sürüm

- Uygulama sürümü: `2.0.4`
- Android `versionCode`: `20400`
- Android uygulama kimliği: `com.appartman.mobile`
- Test APK kimliği: `com.appartman.mobile.test` (`2.0.4-test`)
- Telefonda görünen uygulama adı: `APPartman`
- APK dosya adı: `APPartman.apk`
- Android simgesi `assets/appartman-icon.png` kaynağına doğrudan bağlı özel drawable'dır; siyah köşe alanları transparandır.
- Launcher etiketi iki ortalı satırda `APP` / `artman` olarak görünür; yükleyicide uygulama adı `APPartman` kalır.
- Hakkında ekranında “Fatih Türkeri tarafından” bilgisi yer alır.

## Örnek test yedeği

`ORNEK-TEST-YEDEGI.json`, 8 sentetik daire; tahsilat, gelir/gider, borç, otomatik aidat ve iki otomatik ek ödeme planı; karar ve projeler içerir. Gerçek kişi veya apartman verisi içermez. Yedekten yüklemek mevcut uygulama kayıtlarının yerine geçer; önce kendi kayıtlarınızı yedekleyin.

## Geliştirme

Node.js 22, Android Studio/SDK 36 ve JDK 21 gerekir. Bağımlılıkları kurup Android test APK'sını hazırlayın:

```sh
npm install
npm run cap:sync:test
cd android
./gradlew :app:assembleInternalDebug
```

Windows PowerShell'de son komut `.\gradlew.bat :app:assembleInternalDebug` olur.

Üretim web paketini hazırlamak için `npm run build:production`, test menüsünü içeren paket için `npm run build:test` kullanılır. iOS platformu macOS ve Xcode gerektirir:

```sh
npm run build:test
npm run prepare:ios
```

`prepare:android` ve `prepare:ios`, Capacitor platform iskeletini oluşturup bu depodaki yerel eklemeleri uygular. Android ve iOS yerel proje klasörleri üretim adımıdır; kaynak depoda tekrar üretilir.

## Dosyalar ve geçiş

- Makbuz görselleri Capacitor Filesystem'in uygulama veri alanına yazılır. Kalıcı uygulama kaydında görsel içeriği yerine göreli dosya adı/referansı tutulur.
- İlk açılışta eski `receiptImageData` alanları dosyaya yazılır. Dosya yazımı başarılı olduktan sonra yalnızca referans yerel kayda bırakılır. Yazım başarısızsa eski içerik korunur ve uyarı gösterilir.
- Önceki 16.2.6 uygulamasından taşımak için eski uygulamada **Yedekle / Yedekten Al → Şimdi Yedek Oluştur** ile JSON yedeği çıkarın; 2.0.4'te **Yedekten Geri Yükle** ile seçin. Bu, paket kimliği veya WebView depolama kökeni farklı olsa da kayıtları aktarır. Eski HTML'nin otomatik olarak başka uygulamanın özel alanını okuması mümkün değildir.
- Android’de dosya erişimi ilk açılışta istenmez. Kullanıcı ilk kez makbuz, ekstre, yedek veya belge dosyası işlemi başlattığında açıklamalı izin penceresi açılır. Kullanıcı Android dosya seçicisinde `APPartman` klasörünü oluşturup seçer; uygulama kalıcı klasör erişimini saklar. Genel “Tüm dosyalara erişim” izni istenmez. Yedekleme ekranında ayrıca klasör seçme düğmesi bulunmaz; yeniden seçme işlevi yalnızca Testler alanında tutulur.
- iOS yedekleri Documents alanına yazılır ve sistem paylaşım ekranıyla Dosyalar'a kaydedilebilir/paylaşılabilir.
- Android hesap hareketleri dökümü ve bağımsız bölümler listesi A4 PDF olarak `Telefon/APPartman` klasörüne kaydedilir; Android varsayılan PDF görüntüleyicisi `ACTION_VIEW` ile açılır (varsayılan seçilmemişse Android uygulama seçicisi gösterilir).

## Derleme seçenekleri

| Amaç | Web paketi | Android görev adı |
|---|---|---|
| Test APK | `npm run build:test` | `:app:assembleInternalDebug` |
| Üretim APK | `npm run build:production` | `:app:assembleProductionRelease` |

Üretim APK'sı için aşağıdaki imzalama sırları gerekir. Test APK'sı debug anahtarıyla imzalanır. Release APK'sı yerel olarak test edilmeden dağıtım için hazır kabul edilmemelidir.

## Kaynak ve teslim belgeleri

- [Sürüm notları](SURUM_NOTLARI.md)
- [Kurulum ve imzalama](KURULUM_VE_IMZALAMA.md)
- [Test planı ve doğrulama durumu](TEST_PLANI.md)
- [Kullanıcı testleri düzeltme analizi](DUZELTME_ANALIZI.md)
- [GitHub Actions iş akışları](.github/workflows)

Bu 2.0.4 kaynak teslimi için yeni APK henüz oluşturulmadı. GitHub Actions ile test APK'sı derlenmeli ve ilk dosya işleminde ilk açılış karşılama penceresi, dosya izni ve görsel düzenlemeler gerçek Android cihazında doğrulanmalıdır. iOS derlemesi ve imzalı üretim APK'sı ayrıca yapılmalıdır.


## 2.0.1 – Dördüncü düzeltme paketi

- Android proje hazırlama betiği, `file_paths.xml` şablonu tek tek dosya yüklemesinde eksik kalsa bile güvenli varsayılan XML kaynağını otomatik üretir.
- Capacitor Share için Android `FileProvider` bildirimi ve `@xml/file_paths` meta-data tanımı hazırlama aşamasında güvenceye alınır; `cap sync` sonrasında eksikse derleme öncesi açık hata verilir.
- Makbuz/görsel paylaşımı Android cache alanından yapılmaya devam eder; FileProvider yapılandırması artık proje hazırlama adımında doğrulanır.
- İlk açılış ekranındaki `APPartman` kopyalama düğmesi Android yerel pano API'sini kullanır; web panosu ve seçerek kopyalama geri dönüşleri korunur.
- Android sürüm adı 2.0.1, versionCode 20100 olarak korunmuştur. Bu paket test amaçlıdır; gerçek cihaz doğrulaması gerektirir.

- [APPartman 2.0.4 test teslimi](APPartman-2.0.4-TEST-TESLIMI.md)


## 2.0.4 PDF ve görünüm düzenlemeleri
- İlk karşılama kartı kompakt yüksekliğe döndürüldü ve ekran ortasında konumlandırıldı.
- Makbuz QR alanı küçültülerek kenarlarda boşluk bırakıldı.
- Hesap Hareketleri dökümü ve Bağımsız Bölümler PDF çıktısı aynı PDF dışa aktarma akışını kullanır.
- Android yerel katmanı SVG raporunu PNG ara görüntüsü üzerinden A4 PDF sayfalarına dönüştürür, APPartman klasörüne kaydeder ve varsayılan PDF görüntüleyicisini doğrudan açar; varsayılan yoksa Android uygulama seçicisi gösterilir.
- PDF açma davranışı cihazda yüklü PDF uygulamasına bağlıdır; gerçek cihaz testi gereklidir.
