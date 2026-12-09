# Appartman 2.0.0

Android ve iOS için Capacitor tabanlı yeni proje kopyasıdır. Kaynak HTML, `source-original/APPartman_TEST_16_2_6.html` altında aynen saklanır; uygulama kopyası `www/index.html` dosyasındadır.

## Sürüm

- Uygulama sürümü: `2.0.0`
- Android `versionCode`: `20000`
- Android uygulama kimliği: `com.appartman.mobile`
- Test APK kimliği: `com.appartman.mobile.test` (`2.0.0-test`)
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
- Önceki 16.2.6 uygulamasından taşımak için eski uygulamada **Yedekle / Yedekten Al → Şimdi Yedek Oluştur** ile JSON yedeği çıkarın; 2.0.0'da **Yedekten Geri Yükle** ile seçin. Bu, paket kimliği veya WebView depolama kökeni farklı olsa da kayıtları aktarır. Eski HTML'nin otomatik olarak başka uygulamanın özel alanını okuması mümkün değildir.
- Android yedeklerin uygulama içi güvenlik kopyasını tutar ve kullanıcı seçtiğinde `Telefon/APPartman` klasörüne SAF üzerinden dışa aktarır. Geri yükleme listesi bu klasördeki yedekleri de gösterir; başka bir konumdaki JSON dosyası sistem dosya seçiciden alınabilir. Makbuz ve karar ekleri uygulama alanında saklanır; yedek klasörü seçilince taşınabilir kopyaları aynı hedefe aktarılır. Genel “Tüm dosyalara erişim” izni istenmez.
- iOS yedekleri Documents alanına yazılır ve sistem paylaşım ekranıyla Dosyalar'a kaydedilebilir/paylaşılabilir.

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

Android test APK'sı CI üzerinde başarıyla oluşturuldu; bu, gerçek cihaz testi yapıldığı anlamına gelmez. iOS derlemesi ve imzalı üretim APK'sı henüz yapılmadı.
