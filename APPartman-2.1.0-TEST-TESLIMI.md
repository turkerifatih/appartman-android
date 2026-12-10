# APPartman 2.1.0 — Test Teslimi

## Sürüm
- Android `versionName`: `2.1.0`
- Android `versionCode`: `21000`
- Test uygulama kimliği: `com.appartman.mobile.test`
- Kaynak HTML adı: `source-original/APPartman-2.1.0.html` (dosya yeniden adlandırıldı; içeriği değişmedi)

## Bu paketteki düzeltmeler
- Hesap Hareketleri PDF’sinden yinelenen bina/hesap dönemi alt başlığı kaldırıldı. Tarih, işlem, açıklama ve tutar sütunları Bağımsız Bölümler PDF’sindeki satır/başlık hizasını izler.
- Gider belgesi dosya seçimi ortak Android dosya arşivleme hattına bağlandı. Belge uygulama dosya alanına ve seçilen APPartman klasörüne yazılıp kayıt tamamlandıktan sonra numara ve buton durumu güncellenir. Okuma/yazma hatasında kayıt alanları ve belge sayacı geri alınır.
- Dosya seçme izni dosya seçiciden önce denetlenir; belge yükleme başarılı olmadıkça “Dosya seç” ve makbuz eylemi arayüzde kalır.
- Var olan iki bağımsız PDF dışa aktarma ve yerel Android görüntüleyici davranışı korundu.

## Doğrulama
- Sürüm numarası Android, iOS hazırlama betiği, Vite yapılandırması ve CI artifact adında `2.1.0` olarak ayarlandı.
- Kaynak kod kontrolleri ve Android Actions sonucu bu teslim notu tamamlanırken yürütülüyor; sonuçlar tamamlandığında buraya eklenecek.
- Fiziksel Android cihaz testi yapılmadıkça SAF dosya seçimi ve PDF’nin gerçek cihazdaki görünümü doğrulanmış sayılmayacaktır.

## Bu sürümde değişen dosyalar
- `.github/workflows/android.yml`
- `APPartman-2.1.0-TEST-TESLIMI.md` ve sürüm/kurulum belgeleri
- `source-original/APPartman_TEST_16_2_6.html` → `source-original/APPartman-2.1.0.html` (yalnızca yeniden adlandırma)
- `native-templates/android/app/build.gradle`, `package.json`, `scripts/prepare-native.mjs`, `vite.config.js`
- `www/index.html`, `www/native-bridge.js`

Hoş geldiniz ve dosya erişim izni pencerelerinin onaylanmış tasarımı korunmuştur.