# APPartman 2.3.4

APPartman 2.3.4 Android uygulama kaynak paketi. Uygulama arayüzü `www/index.html` dosyasındadır; Android yerel dosya işlemleri Capacitor köprüsü ve Kotlin eklentisi üzerinden yürütülür.

## Sürüm kimliği
- Sürüm: `2.3.4`
- Android versionName: `2.3.4`
- Android versionCode: `23004`
- Application ID: `com.appartman.mobile`
- Web kaynak: `www/index.html`
- Değiştirilmemiş sürüm kaynağı: `source-original/Appartman-2.3.4.html`

## Android derleme
Gereksinimler: Node.js 22+, JDK 21, Android SDK ve Gradle 8.14.3.

```bash
npm install
npm run build:test
npx cap add android
npm run prepare:android
cd android
gradle --no-daemon :app:assembleInternalDebug
```

Üretim APK'sı için `npm run build:production` ve `:app:assembleProductionRelease` kullanılır. İmzalama anahtarı dosyası ve parolaları Git deposuna konulmaz; GitHub Actions Secrets üzerinden sağlanır.

## Android dosya erişimi
İlk dosya işleminde Android sistem klasör seçicisi açılır. Kullanıcı telefonun dahili depolama alanını seçip erişim izni verdiğinde uygulama kökünde `Appartman` klasörü ve `Makbuzlar`, `Yedekler`, `Belgeler` alt klasörleri oluşturulur. Uygulama bu izni kalıcı olarak saklar.

## GitHub Actions
`.github/workflows/android.yml` dosyası `2.3.x` dalında APK üretimini destekler. `workflow_dispatch` ile `test` veya `production` varyantı seçilebilir.
