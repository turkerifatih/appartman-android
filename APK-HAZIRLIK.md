# APPartman 2.3.3 – APK derleme dalı

Bu dal yalnızca 2.3.3 test paketini hazırlamak ve APK üretmek içindir. `main` ve diğer sürüm dallarına dokunulmaz.

## Gerekli dosyalar

Aşağıdaki dosyaları/klasörleri bu dalın kök dizinine yükleyin:

- `base/APPartman-base.apk` – mevcut Android taban APK
- `web/index.html` – 2.3.3 web arayüzü
- `scripts/repack.py` – web dosyasını APK'ya işleyen betik
- `version.json` – sürüm bilgileri

ZIP dosyasını tek parça halinde değil, içindeki dosyaları belirtilen yollarına göre yükleyin. `.github/workflows/build-apk.yml` dosyası bu dalda hazırdır; üzerine yazmayın.

## APK üretimi

Gerekli dosyalar yüklendiğinde bu dala yapılan ilgili dosya değişiklikleri otomatik olarak derlemeyi başlatır. İsterseniz GitHub > Actions > APPartman 2.3.3 APK derle > Run workflow yoluyla da elle başlatabilirsiniz.

Başarılı derleme sonunda Actions çalışmasının Artifacts bölümünde `APPartman-2.3.3-test-APK` bulunur.

## İmza hakkında

Bu aşamada kalıcı imza anahtarı veya GitHub Secrets kullanılmaz. Her derlemede yalnızca test amacıyla geçici bir anahtar üretilir. Bu nedenle bu APK, daha önce farklı anahtarla imzalanmış kurulu uygulamanın üzerine güncelleme olarak yüklenmeyebilir. Gerekirse uygulama içinden yedek alın, eski test kurulumunu kaldırın ve yeni APK'yı kurun. Bu yöntem mağaza/yayın sürümü için uygun değildir.

## Sürüm bilgisi

Sürüm adı ve kodu `version.json` dosyasından alınır. Manifestteki mevcut versionName ile yeni versionName aynı karakter uzunluğunda olmalıdır.
