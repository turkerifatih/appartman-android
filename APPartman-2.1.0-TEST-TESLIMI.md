# APPartman 2.1.0 — Test Teslimi

## Sürüm ve derleme
- Android `versionName`: `2.1.0`
- Android `versionCode`: `21000`
- Test uygulama kimliği: `com.appartman.mobile.test`
- GitHub Actions run #107 (son kaynak kodu): **başarılı** — test APK derlendi ve artifact yüklendi.
- Derlenen kaynak commit: `4a4d1a46c9d0245ab7ab2febfc0de88011d64be3`

## Düzeltmeler
- Hesap Hareketleri PDF’sindeki tekrarlanan bina/dönem satırı kaldırıldı. Tarih, işlem, açıklama ve tutar sütunları Bağımsız Bölümler dökümündeki hizaya göre yeniden düzenlendi; toplamlar ile alt bilgi arasındaki boşluk artırıldı.
- Gider dosyası seçimi öncesinde Android klasör izni kontrol edilir. Seçilen belge uygulama arşivine ve APPartman klasörüne yazıldıktan sonra numara ve buton durumu güncellenir; yükleme/kayıt hatasında kayıt alanları ve sayaç geri alınır.
- Gider belge ve makbuz eylemleri dört durumda da birbirinden bağımsız kalır. Belge yükleme başarısızsa `Belge yüklendi` durumu ve yeni belge numarası oluşmaz.
- Kaynak HTML, `source-original/APPartman_TEST_16_2_6.html` yolundan `source-original/APPartman-2.1.0.html` yoluna **içerik değişmeden** yeniden adlandırıldı.
- Hoş geldiniz ve dosya izni pencerelerinin onaylanmış tasarımları korunmuştur.

## Değişen dosyalar
- `.github/workflows/android.yml`
- `APPartman-2.0.1-TEST-TESLIMI.md`, `APPartman-2.0.2-TEST-TESLIMI.md`, `APPartman-2.0.3-TEST-TESLIMI.md`, `APPartman-2.0.5-TEST-TESLIMI.md` (kaynak adı referansları)
- `APPartman-2.0.6-TEST-TESLIMI.md` → `APPartman-2.1.0-TEST-TESLIMI.md`
- `DUZELTME_ANALIZI.md`, `KURULUM_VE_IMZALAMA.md`, `PAKET5_DEGISIKLIK_OZETI.md`, `README.md`, `SECOND_TEST_FIXES.txt`, `SURUM_NOTLARI.md`, `THIRD_TEST_FIXES.txt`
- `source-original/APPartman_TEST_16_2_6.html` → `source-original/APPartman-2.1.0.html` (yalnızca ad değişikliği)
- `native-templates/android/app/build.gradle`, `package.json`, `scripts/prepare-native.mjs`, `vite.config.js`
- `www/index.html`, `www/native-bridge.js`

## Test ve doğrulama
- `node --check www/native-bridge.js`: başarılı.
- `node --check scripts/prepare-native.mjs`: başarılı.
- `package.json` JSON ayrıştırması: başarılı.
- Gider butonlarının dört durumu ve PDF başlık/sütun kontrolleri: 4/4 durum ve rapor düzeni kontrolü başarılı.
- `git diff --check`: başarılı.
- GitHub Actions Android test APK derlemesi (run #105): başarılı.
- İndirilen artifact SHA-256: `2102973d9495109ff10f5775a2bbeebd7fc31a3469b58960044e1a0aa7bc73e`.
- APK arşivinde Android manifesti ve DEX dosyaları bulundu. Cihaz üzerinde SAF ile gerçek dosya seçimi/PDF görünümü testi yapılmadı.
- Run #107 APK SHA-256: 4e81acb5c85ff4219a5ab2769b868dc4116937ae030f4ca678e36fe32241276b.

## 2026-12-10 – Kullanıcı saha düzeltmeleri (2.1.0)

- Raporlar üst kartları istenen sıraya alındı: sol üst Kasa, sağ üst Alacaklar bakiyesi, sol alt Tahsil edilen gelir, sağ alt Kaydedilen gider.
- Kasa hesabı tek yardımcı fonksiyonda birleştirildi: açılış bakiyesi + tüm gelir/tahsilatlar − tüm giderler. Rapor dönemi filtresi kasa toplamını değiştirmez.
- Hesap Hareketleri PDF alt sağ toplamı NET yerine KASA olarak düzenlendi; tüm kayıtların güncel kasa bakiyesi gösterilir.
- Tahsilat ve Gelir makbuzlarında bina adresi tek adres kaynağından alınır. Önceden üretilmiş eski şablonlu makbuzlar ilk görüntülemede aynı belge numarası korunarak yeni adres şablonuyla yenilenir. Gider makbuzu şablonu değiştirilmedi.
- Paylaşım ekranından vazgeçildiğinde veya Android paylaşım sağlayıcısı Share canceled / AbortError döndürdüğünde “Paylaşım iptal edilmiştir.” bilgilendirmesi gösterilir.
- Gider detayı belge/dosya eylemleri iki eşit sütunda hizalanır: belge yükleme/görüntüleme solda, makbuz oluşturma/görüntüleme sağda.
- source-original/APPartman-2.1.0.html kararlı kaynak kopyası korunmuş, yalnızca Android derlemesinde kullanılan www/index.html güncellenmiştir.
- Finansal kayıtların veri yapısı, tahsilat/gider kaydetme ve makbuz numaralandırma akışları değiştirilmemiştir.
- GitHub Actions run #110: **başarılı** (web build, Capacitor Android hazırlığı, Internal Debug APK derlemesi ve artifact yüklemesi).
- Derleme commit'i: `a9768c25590201fe8ecefe33bdd35f4d016d9e43`.
- Test APK: `APPartman.apk` · applicationId `com.appartman.mobile.test` · versionName `2.1.0-test` · versionCode `21000`.
- Test APK SHA-256: `ea93734ffe56ab7774095b10bfa3ae04f4f1b51a40553c32a3985f09ab43bd46`.
- Gerçek cihazda paylaşım iptali, eski makbuzların yenilenmesi ve dosya butonlarının görsel hizası kullanıcı tarafından son kez doğrulanmalıdır.
