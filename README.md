# APPartman 2.3.3

APPartman'ın kararlı tarayıcı testlerinden geçmiş 2.3.3 HTML kaynağını Android/iOS Capacitor projesiyle paketleyen sürümdür.

## Sürüm
- Uygulama sürümü: `2.3.3`
- Android `versionName`: `2.3.3`
- Android `versionCode`: `23003`
- Paket kimliği: `com.appartman.mobile`
- Test APK kimliği: `com.appartman.mobile.test`
- Web uygulaması: `www/index.html`
- Değiştirilmemiş teslim kaynağı: `source-original/Appartman-2.3.3.html`

## Android derleme
Gereksinimler: Node.js 22.12+, JDK 21, Android SDK ve Gradle 8.14.3.

```sh
npm install
npm run build:test
npx cap add android
npm run prepare:android
cd android
gradle --no-daemon :app:assembleInternalDebug
```

Test APK'sı GitHub Actions üzerinden `workflow_dispatch` ile `test` varyantı seçilerek de üretilebilir. Üretim APK'sı için GitHub Secrets içinde Android imzalama anahtarı bilgileri tanımlanmalıdır.

## Önemli proje dosyaları
- `capacitor.config.ts`: Capacitor uygulama kimliği ve web dizini.
- `native-templates/android`: Kotlin yerel eklentisi, Activity, manifest, FileProvider ve Gradle ayarları.
- `www/native-bridge.js`: Web/yerel köprü uygulaması.
- `scripts/prepare-native.mjs`: Yerel Android/iOS şablonlarını Capacitor projesine uygular.
- `.github/workflows/android.yml`: Android APK CI iş akışı.

## Test verileri ve belgeler
- `TEST_PLANI.md`: Test planı.
- `ORNEK-TEST-YEDEGI.json`: Sentetik test verisi.
- `KURULUM_VE_IMZALAMA.md`: Kurulum ve imzalama yönergeleri.
- `archive/releases/`: Önceki sürümlere ait teslim, analiz, düzeltme ve sürüm notları. Geçmiş kayıtları korunmuştur.

## Sürüm güvenliği
`main` dalı bu paket kapsamında değiştirilmez. Paket, mevcut `2.3.x` dalının Android/Capacitor altyapısı temel alınarak hazırlanmıştır.
