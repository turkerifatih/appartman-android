# APPartman 2.0.5 — Test Teslimi

## Sürüm
- Android `versionName`: `2.0.5`
- Android `versionCode`: `20500`
- Test APK uygulama kimliği: `com.appartman.mobile.test`
- GitHub Actions artefaktı: `APPartman-2.0.5-test-APK`

## Değişiklikler
- Bağımsız Bölümler PDF düğmesi diğer eylemlerle aynı yüksekliğe ve yatay ikon/metin hizasına alındı.
- Bağımsız Bölümler çıktısındaki rapor başlık bandının üstüne binen yinelenen metin kaldırıldı.
- Hesap Hareketleri PDF üretimi, mevcut FileProvider tabanlı Android açma akışını kullanır; tarayıcı paketleri yerel görüntüleyici listesinden çıkarılır.
- Karar ve gider belgeleri Android yerel görüntüleyicisine FileProvider URI'siyle verilir. PDF ve PNG/JPG/WebP MIME türleri korunur.
- Karar dosya adları belge numarasını yalnızca bir kez içerir ve dosya türüne uygun uzantıyı kullanır.
- Belge sonradan yüklendiğinde mevcut gider numarası korunur. Gider belgeleri/makbuzları `APT-GDR`, gelir makbuzları `APT-GLR` serisindedir; sıra uzantıya bağlı değildir.
- Yeni açılış bakiyesi kaydedildiğinde otomatik bir gelir makbuzu oluşturulur. Var olan açılış bakiyesi tekrar kaydedildiğinde ikinci bir otomatik makbuz başlatılmaz.
- Onaylanmış karşılama ve dosya izni pencereleri ile QR yerleşimi değiştirilmedi.

## Dosyalar
- `www/index.html`
- `www/native-bridge.js`
- `native-templates/android/app/src/main/java/com/appartman/mobile/AppartmanNativePlugin.kt`
- `native-templates/android/app/src/main/AndroidManifest.xml`
- `native-templates/android/app/build.gradle`
- `scripts/prepare-native.mjs`
- `vite.config.js`
- `package.json`
- `.github/workflows/android.yml`
- `README.md`
- `KURULUM_VE_IMZALAMA.md`
- `TEST_PLANI.md`
- `SURUM_NOTLARI.md`
- Bu teslim belgesi

Kararlı `source-original/APPartman_TEST_16_2_6.html` dosyası değiştirilmemiştir.

## Doğrulama
- Otomatik kaynak/derleme kontrollerinin ve Android test APK derlemesinin sonucu bu bölümde güncellenecektir.
- Android cihaz bulunmadığından APK'nın yerel görüntüleyici seçimleri, dosya kaydı ve ekran yerleşimi gerçek cihazda ayrıca denenmelidir.
