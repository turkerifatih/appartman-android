# Kurulum ve imzalama

## Kimlik ve eski kurulum

Bu proje `com.appartman.mobile` uygulama kimliğiyle başlar. Eski APK'nın uygulama kimliği ve imza sertifikası bilinmiyor. Eski uygulamanın üzerine güncelleme yayımlamadan önce ikisini de karşılaştırın. Değerler farklıysa eski uygulamanın üzerine kurulum mümkün olmayabilir; eski uygulamadan JSON yedeği alıp yeni uygulamaya geri yükleyin. Yeni kimliği ilk dağıtımdan önce sabitleyin.

## Release keystore

Bir Android release anahtarı güvenli bir yerde oluşturun ve çevrimdışı yedeğini alın. Alias `appartman` olacak şekilde önceki sürüm planındaki sabitleri kullanın. `.jks`/`.keystore` dosyasını Git'e eklemeyin; `.gitignore` bu tür dosyaları dışarıda bırakır.

GitHub deposunda **Settings → Secrets and variables → Actions** altında şu Actions secrets değerlerini tanımlayın:

- `ANDROID_KEYSTORE_BASE64`: JKS dosyasının Base64 metni
- `ANDROID_KEYSTORE_PASSWORD`: Keystore parolası
- `ANDROID_KEY_ALIAS`: `appartman`
- `ANDROID_KEY_PASSWORD`: Anahtar parolası

Üretim iş akışı JKS'yi çalışma alanında geçici olarak oluşturur, Gradle release imzalamasında kullanır ve GitHub'a yüklemez. Secrets eksikse release görevi hatalı sonuçlanmalıdır; debug imzalı APK'yı üretim APK'sı diye dağıtmayın. Sertifikanın SHA-256 parmak izini ayrıca güvenli kayda alın.

## Yerel release derlemesi

PowerShell örneği (değerleri terminal oturumunda verin; dosyaya veya depoya kaydetmeyin):

```powershell
$env:ANDROID_KEYSTORE_PATH = 'C:\secure\appartman-release.jks'
$env:ANDROID_KEYSTORE_PASSWORD = '...'
$env:ANDROID_KEY_ALIAS = 'appartman'
$env:ANDROID_KEY_PASSWORD = '...'
npm run build:production
npm run prepare:android
cd android
gradle :app:assembleProductionRelease
```

Gerçek parolaları komut geçmişinde bırakmamak için güvenli bir secret manager/CI kullanın.

## iOS

iOS için macOS, Xcode, Apple Developer hesabı, Apple Distribution sertifikası ve provisioning profile gerekir. İmzalama materyali yalnızca Xcode/CI secret store içinde tutulmalı; depoya eklenmemelidir. `CFBundleShortVersionString` `2.1.0`, `CFBundleVersion` `21000` olmalıdır. Files uygulamasında görünür Documents içeriği için kurulum betiği `UIFileSharingEnabled` ve `LSSupportsOpeningDocumentsInPlace` anahtarlarını ekler.


## APPartman 2.3.3 – sabit imza anahtarı

Test ve üretim APK'ları aynı yeni imza anahtarıyla imzalanır. Böylece sonraki 2.3.x test paketleri mevcut 2.3.3 kurulumunun üzerine güncellenebilir.

GitHub deposunda (Settings > Secrets and variables > Actions) şu repository secrets tanımlanmalıdır:
- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Anahtar dosyası ve parola bilgileri depoya yüklenmemelidir. Bunlar kullanıcı tarafından çevrimdışı ve güvenli iki ayrı yerde saklanmalıdır. Bu anahtar kaybedilirse aynı uygulama kimliğiyle imzalı güncelleme üretmek mümkün olmayabilir.

İlk kurulumda önceki sürüm farklı anahtarla imzalanmışsa Android üzerine kurulum yapmaz; eski uygulamayı kaldırıp 2.3.3'ü kurun. Sonraki paketler aynı anahtarla imzalanacaktır.
