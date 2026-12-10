# APPartman 2.0.1 — kullanıcı testleri düzeltme analizi

Bu paket, yüklenen `APPartman-2.0.0.zip`, `APPartman-2.0.1-test-APK (4).zip` ve `APPartman-2.0.0-ORNEK-TEST-YEDEGI.json` esas alınarak hazırlandı.

## Uygulanan kaynak düzeltmeleri

### 1. Android geri tuşu
- Kaynakta `window.__appBack`, `window.__APPartmanHandleBack` fonksiyonunu çağırıyordu; fakat bu fonksiyon tanımlı değildi. Bu nedenle geri tuşu her durumda işlenmemiş sayılıyordu.
- Native `backButton` dinleyicisi de dönüş değerini değerlendirmiyor, dolayısıyla Android'in varsayılan geri/çıkış davranışına geçmiyordu.
- Sayfa geçiş geçmişi eklendi. Geri sırası: açık makbuz/rapor önizlemesi → açık modal → açık menü çekmecesi → tahsilat alt ekranı → önceki sayfa → ana sayfa.
- Ana sayfada ilk geri basışı çıkış uyarısı verir; iki saniye içinde ikinci basış uygulamayı kapatır.
- Yerel JavaScript simülasyonunda önceki sayfaya dönüş, ana sayfaya dönüş ve çift basış çıkışı doğrulandı. Gerçek Android cihaz testi yine gereklidir.

### 2. Borç türü filtreleri
- Filtre seçenekleri oluşturulurken kategori ve alt tür adları normalize edilip yinelenen değerler ayıklandı.
- Ana türler bir kez, adlandırılmış alt türler ise `Demirbaş - Asansör Yenileme` biçiminde bir kez gösterilir.
- Aynı kategori/alt türü tekrar eden sentetik kayıtlarla Node.js testi yapıldı; yinelenen seçenek oluşmadı.

### 3. Daire 4 için Kasım plan kartı
- Yüklenen örnek yedekte `demo-plan-elevator` planı daire 1–4'ü kapsıyor.
- `generatedThrough` alanında daire 4 için `2026-11` bulunuyor.
- `demo-debt-0-3` kimlikli 850 TL tutarlı Kasım 2026 Demirbaş / Asansör Yenileme borç kartı da daire 4'e ait olarak mevcut.
- Dolayısıyla yüklenen örnek yedek, bildirilen eksik kart sorununu yeniden üretmiyor. Gerçek kullanıcı verisinde bu sorun doğrulanmadan borç üretim algoritmasına müdahale edilmedi.

### 4–5. Plan, tahsilat, bakiye, çizelge, rapor ve hesap hareketleri
- Kullanıcı testinde plan oluşturma, muafiyet, borç seçerek tahsilat, tutar girerek tahsilat, fazla tahsilatın bakiye olması, bakiye iadesi ve çizelgeye yansıma başarılı bildirildi.
- Raporlar, hesap hareketleri ve Dosyalar'a yansıma da başarılı bildirildi.
- Çalışan finansal akışlara gereksiz kod değişikliği yapılmadı.

### 6. Gecikme tazminatı ve fazla tahsilat
- Kaynakta genel tutar tahsilatı kaydedilmeden önce hesaplanmış fakat henüz yansıtılmamış gecikme tazminatlarının `lateFeeBreakdown` üzerinden kesinleştirilmesi; tahsilatın önce anaparaya, kalan tutarın yansıtılmış gecikme tazminatına mahsup edilmesi kodu mevcut.
- Bildirilen 15.000 TL ana para + 1.610 TL gecikme tazminatı senaryosu yüklenen örnek yedekte bulunmadığından burada tekrar üretilemedi.
- Muhasebe kayıtlarını değiştirme riski nedeniyle mahsup sırası tahminle değiştirilmedi. Cihazda aynı örnek tekrar edilerek işlem öncesi/sonrası borç, bakiye ve `lateFeePosts` kayıtları kontrol edilmelidir.

### 7. Karar ve proje kartları
- Kullanıcı tarafından sorunsuz olduğu bildirildi; değiştirilmedi.

### 8. Makbuz üretme, paylaşma, kaydetme ve QR
- Makbuz QR kodu artık SVG içinde doğrudan modül/path olarak çiziliyor; SVG içine ikinci bir data-URL görseli gömme bağımlılığı kaldırıldı.
- QR kodu, sentetik belge numarası/tarih/tutar payload'ıyla oluşturuldu ve OpenCV QR çözücüsüyle okunarak payload'ın tam metni doğrulandı.
- Makbuz PNG raster çözünürlüğü 1.5x'ten 1x'e indirildi. 1000×1164 piksel çıktı, telefon önizlemesi için yeterli taban çözünürlüktür; bu değişiklik ilk üretim süresini azaltmayı hedefler. Gerçek cihazdaki süre ölçümü bekliyor.
- Paylaşım geçici dosyası `Directory.Cache` altında oluşturulup Capacitor Share ekranına veriliyor; arşivdeki kalıcı belge kopyası `Directory.Data` alanında kalıyor.
- Gerçek Android paylaşım hedefi ve dosya kaydetme testi henüz yapılmadı.

### 9. Yedekleme ve Telefon/APPartman klasörü
- Mevcut tasarım Android'in Storage Access Framework (SAF) klasör seçicisini kullanır. İlk dışa aktarımda kullanıcı bir üst klasör seçmelidir; native kod seçilen konum altında `APPartman` klasörünü oluşturur ve URI iznini kalıcı saklar.
- Yedek önce uygulamanın özel alanına güvenli kopya olarak yazılır, ardından SAF üzerinden seçilen klasöre dışa aktarılır. Bu, Android'in tüm dosyalara erişim izni istemeden ortak depolamaya yazma yaklaşımıdır.
- Kullanıcının cihazında klasörün görünmediği bildirimi, SAF seçicinin açılması/seçimin tamamlanması ve kalıcı URI izniyle ilgili gerçek cihaz testi gerektirir. Bu teslimde Android depolama API'si varsayımla değiştirilmedi.

### 10. QR okuma
- QR path üretimi ayrı bir sentetik makbuz payload'ıyla üretildi; PNG'ye dönüştürüldü ve tam metin QR çözücüsüyle doğrulandı.
- Telefon kamerası veya üçüncü taraf QR uygulamasıyla gerçek makbuz üzerinde son kontrol bekliyor.

### 11. Makbuzun uzun hazırlanması
- SVG/PNG çıktısının raster alanı yaklaşık 2,25 kat daha küçük olacak şekilde 1.5x'ten 1x'e düşürüldü.
- QR'nin SVG path olarak çizilmesi de ara canvas/data-URL yükünü kaldırır.
- Performans kazanımı gerçek Android cihazda kronometreyle ölçülmelidir.

## Korunan dosyalar
- `source-original/APPartman-2.1.0.html` değiştirilmedi.
- `ORNEK-TEST-YEDEGI.json` değiştirilmedi.
- Uygulama sürüm adı `2.0.1`, Android `versionCode` `20100` olarak korundu.

## Bu pakette yapılan otomatik kontroller
- HTML inline JavaScript: `node --check` başarılı.
- `www/native-bridge.js`: `node --check` başarılı.
- Borç türü filtre seçenekleri için tekrar/dedup testi başarılı.
- Android geri akışı için sayfa geçmişi ve çift basış simülasyonu başarılı.
- QR kod payload'ı üretim ve çözümleme testi başarılı.
- GitHub Actions derlemesi bu yeni kaynak değişiklikleriyle henüz çalıştırılmadı.
- Gerçek Android cihaz testi henüz yapılmadı.

## 2026-12-09 – Kullanıcı cihaz testi sonrası ikinci inceleme

Kullanıcı testinde aşağıdaki sorunlar tekrarlandı: Android geri tuşu menü geçmişinde ilerlemiyor; isimlendirilmiş Ek Ödeme/Demirbaş kalemleri yanında gereksiz ana kategori görünüyor; süresiz planlar borç üretmiyor; belge paylaşımı başarısız; Telefon/APPartman yedeği oluşmuyor; Raporlar ekranı açılmıyor.

### Bu paket içinde yapılan kesin düzeltmeler
- `www/index.html` içine `native-bridge.js` Vite modül girişi eklendi. Önceki paket kaynakta bu dosya vardı fakat HTML tarafından hiç import edilmediğinden Android yerel servisleri çalıştırılmıyordu. Bu, paylaşım ve yedekleme hatalarıyla doğrudan uyumlu kök nedendir.
- Daha önce eklenmiş ikinci/çakışan Android geri tuşu IIFE'si kaldırıldı. TEST 16.2.6 içindeki mevcut `AppartmanHandleBack` ve ekran geçmişi mekanizması korundu; `__appBack` mevcut handler'a bağlandı.
- Borç kalemi filtresi, yalnızca adsız kayıt/plan bulunduğunda ana kategoriyi gösterir; isimli alt kalemler varsa yalnızca tanımlı isimleri listeler. Aynı isimli seçenekler tekilleştirilir.

### Bu paketle henüz çözüldüğü iddia edilmeyenler
- Süresiz planların borç üretmeme sorunu: cihazdaki sekiz planın gerçek yedek dosyası ve otomatik tahakkuk istatistikleri olmadan finansal üretim motorunda değişiklik yapılmadı.
- Raporlar ekranı: açılış hatası henüz cihaz loguyla teşhis edilemedi.
- QR okunabilirliği ve makbuz/ekstre üretim süresi: farklı cihazlarda doğrulama ve görüntü ölçümü bekliyor.
- Yedekleme/paylaşım: köprü importu düzeltildi; Android APK üzerinde gerçek cihaz doğrulaması zorunlu.

Kararlı kaynak `source-original/APPartman-2.1.0.html` değiştirilmemiştir. Uygulama sürüm kimliği 2.0.0 / versionCode 20000 olarak korunmuştur.

## İkinci APK saha testi sonrası ek bulgular
- Android geri tuşu çoğu adımda çalıştı; ancak gezinme geçmişinin üçüncü geri basışta ileri yönde hareket etmesi gözlendi. Bu nedenle gezinme geçmişi henüz başarılı sayılmıyor; bir sonraki cihaz testinde sayfa dizisiyle yeniden doğrulanmalı.
- Borç türü filtresi kullanıcı tarafından başarılı doğrulandı.
- Paylaşım hatası açıkça `Couldn't find meta-data for provider with authority com.appartman.mobile.test.fileprovider` mesajını verdi. Android manifestinde FileProvider tanımı ve `@xml/file_paths` meta verisi yoktu. Manifest sağlayıcısı ve cache/files izin yolları eklendi; prepare-native.mjs bu XML'i Android projesine kopyalayacak şekilde güncellendi.
- Yedekleme, kullanıcı klasör seçme iznini verip APPartman klasörünü oluşturduktan/seçtikten sonra çalıştı. Android'in Storage Access Framework güvenlik modeli nedeniyle uygulama, kullanıcı onayı olmadan ortak depolamaya kalıcı erişim alamaz. İlk kullanımda kullanıcı klasör seçimini onaylamalıdır. Uygulama, seçilen konum içinde APPartman alt klasörünü kendisi oluşturmayı hedefler; cihazın dosya seçicisi kök klasör seçimine izin vermiyorsa kullanıcı APPartman klasörünü seçicide oluşturup seçebilir.
- QR payload çevrimiçi okuyucu tarafından çözüldü; bu, içeriğin kodlandığını gösterir. Google Lens'in okuyamaması, ekrandaki QR'ın küçük gösterimi/ölçeklenmesiyle ilişkili olabilir. QR henüz tüm cihazlarda doğrulanmış sayılmıyor.
- Makbuz üretiminin yavaşlığı ve raporlar ekranı ayrıca açık hata olarak kaldı.


## 2.0.1 — ilk açılış dosya erişimi
- İlk açılışta Android için zorunlu dosya erişimi adımı eklendi.
- Kullanıcıya dosya erişiminin makbuz, hesap ekstresi, rapor ve yedekler için neden gerekli olduğu açıklanır.
- `APPartman` klasör adı kopyalama düğmesi ve Android klasör seçicisini açan İzin Ver düğmesi eklendi.
- İzin alınmadan karşılama akışı ilerlemez; seçim iptal edilirse aynı ekranda tekrar deneme sunulur.
- İzin tamamlanınca başarı bilgilendirmesi, ardından mevcut yapı/yönetici karşılama ekranı açılır.
- Yedekleme sayfasındaki klasör seçme düğmesi ve ilk kullanım açıklaması kaldırıldı; aynı klasör seçme işlevi Testler ekranında korundu.
- Android klasör seçicisi ve gerçek cihaz akışı bu kaynak paketinden sonra yeniden APK derlenerek doğrulanmalıdır.


## 2.0.1 – Dördüncü düzeltme paketi

- Android proje hazırlama betiği, `file_paths.xml` şablonu tek tek dosya yüklemesinde eksik kalsa bile güvenli varsayılan XML kaynağını otomatik üretir.
- Capacitor Share için Android `FileProvider` bildirimi ve `@xml/file_paths` meta-data tanımı hazırlama aşamasında güvenceye alınır; `cap sync` sonrasında eksikse derleme öncesi açık hata verilir.
- Makbuz/görsel paylaşımı Android cache alanından yapılmaya devam eder; FileProvider yapılandırması artık proje hazırlama adımında doğrulanır.
- İlk açılış ekranındaki `APPartman` kopyalama düğmesi Android yerel pano API'sini kullanır; web panosu ve seçerek kopyalama geri dönüşleri korunur.
- Android sürüm adı 2.0.1, versionCode 20100 olarak korunmuştur. Bu paket test amaçlıdır; gerçek cihaz doğrulaması gerektirir.


## Paket 5 / 2.0.2 ek notu

Paket 5 düzeltmeleri ve doğrulama sınırları `PAKET5_DEGISIKLIK_OZETI.md` dosyasında açıklanmıştır.
