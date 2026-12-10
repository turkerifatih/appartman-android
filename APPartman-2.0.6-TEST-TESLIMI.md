# APPartman 2.0.6 — Test Teslimi

## Sürüm
- Android `versionName`: `2.0.6`
- Android `versionCode`: `20600`
- Test APK kimliği: `com.appartman.mobile.test`
- GitHub Actions artefaktı: `APPartman-2.0.6-test-APK`

## Düzeltmeler
- İzin akışında mevcut `Telefon/APPartman` klasörü doğrudan kullanılır. Seçili klasör veya onun altında mevcut APPartman klasörü bulunmazsa uygulama artık ikinci klasör oluşturmak yerine açıklayıcı hata verir.
- Bağımsız Bölümler ve Hesap Hareketleri aynı SVG rapor yapısını Android WebView yazdırma adaptörüyle doğrudan PDF olarak üretir; ara PNG/canvas dönüşümü kaldırıldı. PDF seçili APPartman klasörüne (klasör yoksa İndirilenler/APPartman) kaydedilir ve Android yerel PDF açıcıya verilir.
- Dosyalar ekranında makbuz üretimi `Makbuz hazır`, yüklenmiş gider eki `Belge yüklendi` rozetini ayrı gösterir. İkisi birlikteyse iki rozet de görünür.
- Gider detayında belge eylemi ve makbuz eylemi ayrı durumdan türetilir. Her işlemden sonra detay yeniden çizilir; belge/makbuz butonları diğer eylemden bağımsız kalır.

## Değiştirilen dosyalar
- `www/index.html`
- `www/native-bridge.js`
- `native-templates/android/app/src/main/java/com/appartman/mobile/AppartmanNativePlugin.kt`
- `native-templates/android/app/build.gradle`
- `package.json`
- `vite.config.js`
- `scripts/prepare-native.mjs`
- `.github/workflows/android.yml`
- `README.md`
- `KURULUM_VE_IMZALAMA.md`
- Bu teslim belgesi

## Doğrulama

- JavaScript syntax, package JSON, four expense action states, two independent badges, direct SVG-to-PDF route, and no-create SAF fallback static checks passed.\n- Android GitHub Actions build result: pending.\n- Physical Android test: not performed in this environment; CI checks do not replace on-device verification.

Kararlı `source-original/APPartman_TEST_16_2_6.html` dosyası değiştirilmemiştir. Hoş geldiniz ve dosya izni pencerelerinin onaylı ana tasarımı korunmuştur.