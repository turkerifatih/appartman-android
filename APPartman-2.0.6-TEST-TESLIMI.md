# APPartman 2.0.6 — Test Teslimi

## Sürüm
- Android `versionName`: `2.0.6`
- Android `versionCode`: `20600`
- Test APK kimliği: `com.appartman.mobile.test`
- GitHub Actions: run #103 — başarılı (`Android APK`, test APK build ve artifact upload).
- Kaynak commit: `8807d7b04de587b0efdc947955228c263c60de39`

## Düzeltmeler
- İzin akışında seçilen `Telefon/APPartman` klasörü tekrar alt klasör olarak oluşturulmaz. Seçilen klasörün altında mevcut APPartman dizini bulunursa kullanılır; yoksa uygulama yeni klasör üretmek yerine açıklayıcı hata verir.
- Bağımsız Bölümler ve Hesap Hareketleri aynı SVG rapor görünümünden gerçek PDF üretir. Hesap Hareketleri artık görsel/canvas dönüşümüne dayanmaz. PDF, seçilen APPartman klasörüne (seçilmiş konum yoksa İndirilenler/APPartman) kaydedilir ve Android’in yerel belge açma mekanizmasına verilir.
- Gider kartı belge ve makbuz işlemleri birbirinden bağımsızdır. Yüklenen belge ile oluşturulan makbuz kendi buton ve durumlarını korur.
- Dosyalar kartında yüklenen gider belgesi `Belge yüklendi`, oluşturulan gelir/gider makbuzu `Makbuz hazır` etiketiyle gösterilir; ikisi varsa iki etiket birlikte görünür.

## Değiştirilen dosyalar
- `.github/workflows/android.yml`
- `APPartman-2.0.5-TEST-TESLIMI.md`
- `APPartman-2.0.6-TEST-TESLIMI.md`
- `KURULUM_VE_IMZALAMA.md`
- `README.md`
- `SURUM_NOTLARI.md`
- `native-templates/android/app/build.gradle`
- `native-templates/android/app/src/main/java/com/appartman/mobile/AppartmanNativePlugin.kt`
- `package.json`
- `scripts/prepare-native.mjs`
- `vite.config.js`
- `www/index.html`
- `www/native-bridge.js`

## Doğrulama
- JavaScript sözdizimi, paket JSON biçimi, giderdeki dört buton durumu ve bağımsız rozetler statik kontrollerle doğrulandı.
- Ortak rapor yolunun SVG’den yerel PDF üretimine gitmesi ve SAF akışında klasör oluşturmama davranışı kaynak kontrolleriyle doğrulandı.
- GitHub Actions Android test APK derlemesi ve artifact yüklemesi başarılı. APK ZIP SHA-256: `fd4b75f2e2c8c203bc91c96fc051605f2e42b50b6e5b4f0f688b3503dce1cfa8`. APK arşivinde manifest ve DEX dosyaları bulundu.
- Fiziksel Android cihazda SAF ve PDF açılış akışları denenmedi.

Kararlı `source-original/APPartman_TEST_16_2_6.html` değiştirilmedi. Onaylanan hoş geldiniz ve dosya izni pencerelerinin ana tasarımı korunmuştur. Daha önce yanlışlıkla oluşmuş iç içe klasörler uygulama tarafından silinmez; içlerinde kullanıcı dosyaları bulunabileceği için yalnızca bundan sonraki yeni klasör oluşturma hatası engellenir.