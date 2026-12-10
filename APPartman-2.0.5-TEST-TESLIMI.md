# APPartman 2.0.5 — Test Teslimi

## Sürüm
- Android `versionName`: `2.0.5`
- Android `versionCode`: `20500`
- Test APK uygulama kimliği: `com.appartman.mobile.test`
- GitHub Actions artefaktı: `APPartman-2.0.5-test-APK`

## Son düzeltmeler
- Hesap Hareketleri ve Bağımsız Bölümler döküm düğmeleri aynı yatay PDF simgesi ve yazı tasarımını kullanır.
- İki döküm aynı SVG→PDF üretim ve Android yerel açma altyapısını kullanır. SVG yüklemesinde yedek yol ve uzun raporlarda tuval yüksekliği sınırı eklendi.
- Yüklenmiş karar/gider ekleri PDF veya görsel MIME türüyle Android `ACTION_VIEW` açıcıya iletilir. Açma işlemi arşiv dosyasını yeniden yazmaz.
- Varsayılan yerel görüntüleyici belirlenebiliyorsa doğrudan kullanılır; belirlenemiyorsa Android uygulama seçicisi açılır.
- Gider kartındaki yüklenen belge ve makbuz işlemleri bağımsız kalır. Belge numarası ile makbuz numarası ayrı alanlarda saklanır.
- Gider belgeleri ve makbuzlar dosya uzantısından bağımsız ortak `APT-GDR` sayacından yeni numara alır. Mevcut numaralar korunur; eski makbuzun ardından belge eklenirse makbuz numarası korunup ek belgeye sonraki numara atanır.
- Açılış bakiyesi kaydı artık kendiliğinden makbuz üretmez.
- Dosya izni kartında `Vazgeç` düğmesinin altındaki boşluk azaltıldı. SAF seçili kök klasörünün yolunda zaten `APPartman` varsa içine ikinci bir `APPartman` oluşturulmaz.

## Bu düzeltme paketinde değiştirilen dosyalar
- `www/index.html`
- `www/native-bridge.js`
- `native-templates/android/app/src/main/java/com/appartman/mobile/AppartmanNativePlugin.kt`

## Kontroller
- A–G statik doğrulamaları geçti.
- İki inline JavaScript bloğu, `www/native-bridge.js` ve `scripts/prepare-native.mjs` sözdizimi kontrolleri geçti.
- `package.json` JSON parse ve `git diff --check` geçti.
- GitHub Actions `assembleInternalDebug`, APK adlandırma ve artifact yükleme adımları `success` oldu. Gerçek test APK çıktısı proje tesliminin yanında verildi.
- Fiziksel Android cihazda klasör seçme ve yerel görüntüleyici testleri bu ortamda yapılamadı.

Kararlı `source-original/APPartman_TEST_16_2_6.html` dosyası değiştirilmemiştir. Hoş geldiniz penceresi tasarımı korunmuştur.