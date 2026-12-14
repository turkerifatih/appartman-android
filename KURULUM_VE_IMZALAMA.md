# APPartman 2.3.4 – kurulum ve imzalama

## Uygulama kimliği
- Application ID: `com.appartman.mobile`
- Android `versionName`: `2.3.4`
- Android `versionCode`: `23004`

Uygulama kimliği ve imza sertifikası, mevcut kurulu APPartman sürümüyle aynı kalmalıdır. Bu pakette yeni bir imza anahtarı üretilmez.

## Mevcut GitHub imza anahtarını kullanma

GitHub deposunda daha önce tanımladığınız Actions secrets değerlerini koruyun. Yeni anahtar oluşturmayın ve mevcut secret değerlerini değiştirmeyin:

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Keystore dosyasını, parolaları veya alias bilgisini Git deposuna eklemeyin. İş akışı mevcut anahtarı geçici olarak derleme ortamına alır ve APK'yı aynı anahtarla imzalar. Böylece 2.3.4, aynı uygulama kimliği ve sertifika ile imzalanmış önceki sürümün üzerine kurulabilir.

## GitHub Actions ile APK üretme

1. Depoda `2.3.x` dalını açın.
2. **Actions → Android APK** iş akışını seçin.
3. **Run workflow** düğmesine basın.
4. Test için `test`, dağıtım için `production` varyantını seçin.
5. `test` varyantı Android'in standart debug anahtarıyla imzalanır; özel release keystore gerekmez.
6. `production` varyantı mevcut GitHub imza anahtarını kullanır.
7. İş akışı tamamlandığında üretilen `APPartman-2.3.4-...-APK` artifact'ini indirin.

`production` varyantı mevcut GitHub imza anahtarını kullanır. Secret değerlerinden biri eksikse derleme başarısız olmalıdır; imzasız veya farklı anahtarla imzalanmış APK'yı güncelleme olarak dağıtmayın.

## Yerel derleme

Gereksinimler: Node.js 22+, JDK 21, Android SDK ve Gradle 8.14.3.

```bash
npm install
npm run build:test
npx cap add android
npm run prepare:android
cd android
gradle --no-daemon :app:assembleInternalDebug
```

Üretim derlemesi için `npm run build:production` ve `:app:assembleProductionRelease` kullanılır. Yerel release derlemesinde mevcut keystore bilgileri güvenli ortam değişkenleriyle sağlanmalıdır.

## Android dosya erişimi

Android'de ilk dosya işlemi sırasında sistem klasör seçicisi açılır. Telefonun **Dahili depolama** ana dizinini seçip erişim izni verin. Uygulama bu dizinde `Appartman` klasörünü; onun içinde `Makbuzlar`, `Yedekler` ve `Belgeler` klasörlerini otomatik oluşturur. Verilen erişim kalıcı olarak saklanır.

## iOS

iOS derlemesi için macOS ve Xcode gerekir. `CFBundleShortVersionString` `2.3.4`, `CFBundleVersion` `23004` olarak ayarlanır. İmzalama materyali yalnızca Xcode veya CI secret store içinde tutulmalıdır.
