# APPartman 2.2.0 — Test planı

**Sürüm:** `2.2.0` · **Android versionCode:** `22000` · **Test paketi:** `com.appartman.mobile.test` · **Artefakt:** `APPartman-2.2.0-test-APK`

## 2.2.0 doğrulama sırası

1. Kurulum ve açılış: uygulama açılıyor mu; daireler ve mevcut veriler doğru mu?
2. O1: Ana sayfa Toplam Alacak ile rapor Alacaklar Bakiyesi, gecikme tazminatı dâhil eşit mi?
3. O2: Rapor kartlarının üst/alt sıra düzeni ve dönem gelir-gider farkı doğru mu?
4. O3: Paylaşım iptalinde modal yerine Toast gösteriliyor mu?
5. O4: Gelir, gider, tahsilat ve borçlandırmada boş, sıfır, negatif ve geçersiz tutarlar reddediliyor mu?
6. E1: Silme işlemlerinden sonra Geri Al seçeneği gelir mi; gelir, gider, tahsilat ve borç kartı doğru şekilde geri yüklenir mi?
7. E2: Aynı daire/tutar/tarihte ikinci tahsilatta onay soruluyor mu?
8. E3: (Bu sürüm kapsamındaki ayrı bir test değildir; silme/geri alma kontrolleri E1 altında yürütülür.)
9. Y1: Belgeler/makbuzlar ekleniyor, açılıyor ve paylaşılıyor mu; çok belgede performans nasıl?
10. Y2: Normal yedekleme/geri yükleme, 25 MB üzeri yedek ve ek belgeler doğru çalışıyor mu?
11. Y3: Yalnızca izole test verisinde bozuk veri kurtarma ekranı geliyor mu; veri sessizce sıfırlanmıyor mu?

**Güvenlik:** Y3 senaryosunu gerçek kullanıcı verisiyle denemeyin. Önce uygulama içinden yedek alın ve yedeğin uygulama dışındaki konumda açılabildiğini doğrulayın.

---

## 9 Aralık 2026 — yeni kaynak düzeltme paketi

Aşağıdaki otomatik kaynak kontrolleri bu teslimde yapıldı:
- [x] Inline JavaScript ve `www/native-bridge.js` sözdizimi kontrolü.
- [x] Borç türü filtre seçeneklerinde kategori/alt tür yinelenme testi.
- [x] Geri sayfa geçmişi ve ana sayfada çift basış çıkış simülasyonu.
- [x] Makbuz QR payload'ının görüntüden çözülerek doğrulanması.

Henüz yapılmadı:
- [ ] Bu yeni commit için GitHub Actions test APK derlemesi.
- [ ] Yeni APK'nın Android telefona kurulması.
- [ ] Gerçek cihazda geri tuşu, paylaşım, dosyaya kaydetme, SAF yedek klasörü ve makbuz süresi testleri.
- [ ] 15.000 TL ana para + 1.610 TL gecikme tazminatı senaryosunun tekrar edilmesi.

**Örnek yedek bulgusu:** Yüklenen `ORNEK-TEST-YEDEGI.json` içinde `demo-plan-elevator` planının `unitIds` ve `generatedThrough` alanları daire 4'ü Kasım 2026'ya kadar kapsıyor; `demo-debt-0-3` borç kartı da daire 4 için 850 TL olarak mevcut. Bu nedenle 3. madde mevcut örnek yedekle yeniden üretilemedi. Ayrıntı `DUZELTME_ANALIZI.md` içindedir.

# Test planı ve doğrulama durumu

## Yeni düzeltme sonrası CI

Yeni kullanıcı test düzeltmelerinin test APK'sı GitHub Actions'ta başarıyla derlendi. Telefon üzerinde işlev testi henüz yapılmadı.

- Android test APK derlemesi: Başarılı — [GitHub Actions çalışması](https://github.com/turkerifatih/appartman-android/actions/runs/48310967324).
- Artefakt: `APPartman-2.0.1-test-APK` (içinde `APPartman.apk`, 4,4 MiB; 30 gün saklanır).
- CI derlemesi, cihaz kurulumu veya gerçek işlev testi anlamına gelmez.
- [ ] Telefona kurulumda launcher simgesinin kullanıcı tarafından sağlanan bina simgesi olduğunu doğrula.
- [ ] Hakkında ekranında “Fatih Türkeri tarafından” metninin bulunduğunu doğrula.
- [ ] Örnek test yedeğini içe aktar; 8 daire, tahsilatlar, gelir/giderler, projeler ve otomatik plan kayıtlarını kontrol et.
- [ ] Önceki hatalı örnek yedek verisi uygulamada duruyorsa yeni sürüm açılışında ana sayfanın içerikle görüntülendiğini doğrula.
- [ ] Uygulama tarihine göre Aralık 2026 otomatik borç kartlarının oluştuğunu ve tekrar açılışta yinelenmediğini doğrula.
- [ ] Plan Düzenle’de aynı otomatik planın daire kartlarını ayrı ayrı işaretleyip seçimin kart bazında kaldığını doğrula.
- [ ] Plan Düzenle, Plan Arşivi, Borç Düzenle ve Borçlandırma Arşivi tür filtrelerinde `Ek Ödeme - ...` / `Demirbaş - ...` seçeneklerinin ana türün yanında listelendiğini; her alt türün ayrı süzüldüğünü doğrula.
- [ ] Borç Düzenle ekranında yıl, ay, tür ve daire filtrelerinin birlikte çalıştığını doğrula.
- [ ] Ana ekranda, Borçlandırma menüsünde ve alt sayfalarda geri sırasını kontrol et; ana ekranda iki geri basışında çıkışı doğrula.
- [ ] Hesap Hareketleri > Döküm al seçili filtreye göre rapor görseli açsın; kaydetme ve paylaşma seçenekleri çalışsın.
- [ ] Hesap Özeti, Hesap Ekstresi, makbuz ve Dosyalar bölümündeki PDF/görsellerin paylaşım ekranını açtığını ve seçilen klasörde göründüğünü doğrula.
- [ ] Üretilen makbuz QR kodunu başka bir telefonla okut; APPartman belge numarası, tarih ve tutar metninin okunduğunu doğrula.
- [ ] Hesaplanmış gecikme tazminatı varken genel tutar tahsilatı kaydet; ödeme önce anaparaya, artan tutar tazminata mahsup olsun ve gereksiz bakiye oluşmasın.
- [ ] İlk yedeklemede SAF hedef seçicinin açıldığını, Telefon kökünde APPartman klasörü oluşturduğunu ve JSON dosyasının Dosyalar uygulamasında göründüğünü doğrula.
- [ ] SAF klasörü seçildiğinde oluşturulan otomatik yedeklerin ve makbuz/karar belgelerinin ortak klasöre kopyalandığını doğrula.
- [ ] Yedekleme listesinde uygulama ve SAF kopyalarının göründüğünü; listede olmayan JSON için cihaz dosya seçicinin açıldığını doğrula.
- [ ] Uygulama verilerinin uygulama özel alanında, dışa aktarılan kopyaların SAF klasöründe kaldığını doğrula.
- [ ] Launcher etiketinin `APP` ve `artman` olarak iki ortalı satırda göründüğünü doğrula.
- iOS, imzalı üretim APK'sı ve gerçek cihaz testleri: Henüz yapılmadı.

## Yerel dosyalar ve geçiş

- [ ] Önceki 16.2.6'dan JSON yedeği al; daire, tahsilat, borç, plan, proje ve makbuzları 2.0.1'e geri yükle.
- [ ] `receiptImageData` bulunan eski kayıtları ilk açılışta Filesystem'e taşı; uygulamayı kapatıp açınca önizlemelerin kaldığını doğrula.
- [ ] Filesystem yazma hatasını taklit et; eski localStorage içeriğinin korunduğunu ve uyarı çıktığını doğrula.
- [ ] Kalıcı kayıtta makbuz görselinin Base64 içeriği yerine dosya adı/referans kaldığını doğrula.
- [ ] Geri yüklenen yedekte bulunan makbuzların da taşındığını ve açıldığını doğrula.

## Android dosya erişimi ve yedek

- [ ] APK manifestinde `MANAGE_EXTERNAL_STORAGE` ve “Tüm dosyalara erişim” izni olmadığını doğrula.
- [ ] Otomatik ve güvenlik yedeği başarı/hata senaryolarında kullanıcı bildirimi alındığını doğrula.
- [ ] Yedek uygulama alanına yazılsın; uygulama içinden listelensin, okunsun ve geri yüklensin.
- [ ] SAF ile seçilen Telefon/APPartman klasörüne JSON ve PNG yazılsın; yeniden açılışta klasör izninin kullanılabildiğini doğrula.
- [ ] SAF klasör seçimi, kalıcı URI izni ve hedefe yedek yazımı test edilsin; izin iptalinde hata bildirilsin.
- [ ] Depolama dolu, hedef salt okunur ve yedek bozuk senaryoları denenip mevcut kayıtların korunduğu doğrulansın.
- [ ] Release varyantında Testler menüsünün olmadığı, test APK'sında test menüsü ve sistem kontrollerinin bulunduğu doğrulansın.
- [ ] Android geri tuşu açık modal, seçim penceresi, iç sayfa ve ana sayfada; ana sayfada iki basışla sınansın.
- [ ] `AppartmanNative` eklentisinin `MainActivity` tarafından kaydedildiği APK üzerinde doğrulansın.

## iOS

- [ ] Makbuz Filesystem Documents/Data alanında saklansın; paylaşım sayfası üzerinden Dosyalar'a kaydedilsin.
- [ ] Yedek Documents klasörüne yazılsın, listelensin, okunsun ve sistem paylaşım ekranından dışa aktarılsın.
- [ ] Uygulama yeniden başlatıldıktan sonra makbuzlar ve yedekler açılabilsin.
- [ ] Üretim derlemesinde Testler girişinin görünmediği doğrulansın.

## Dağıtım

- [ ] Android imzalı release APK'nın sertifika SHA-256 parmak izi kaydedilsin.
- [ ] Eski uygulamanın paket kimliği ve imzasıyla güncelleme uyumu kontrol edilsin.
- [ ] iOS imzalama, arşiv ve gerçek cihaz kurulumu yapılmadan iOS dağıtıma hazır işaretlenmesin.

## İkinci cihaz turu – 2026-12-09
- [ ] Android geri tuşu: Borç Düzenle → Borçlandırma → Borçlandır → Ana sayfa → çift basışla çıkış.
- [ ] Ek Ödeme / Demirbaş filtresi: isimlendirilmiş kalem varsa ana kategori görünmemeli; her isim bir kez görünmeli.
- [ ] Süresiz planlar: kullanıcı yedeği alınarak otomatik tahakkuk; her plan ve daire için oluşan kart/atlanan nedenleri kontrol edilmeli.
- [ ] Makbuz paylaşımı Android paylaşım sayfasını açmalı.
- [ ] Telefon/APPartman klasörü ilk kullanımda seçilmeli/oluşturulmalı; JSON yedek dosyası dosya yöneticisinden görülmeli ve geri yüklenmeli.
- [ ] QR farklı bir telefonun kamerasıyla okunmalı.
- [ ] Raporlar sekmesi açılmalı; açılmazsa WebView hata kaydı alınmalı.
- [ ] Makbuz ve hesap ekstresi oluşturma süreleri ayrı ayrı ölçülmeli.

## İkinci APK saha testi ek sonuçları
- Borç kalemi filtreleri: kullanıcı tarafından başarılı doğrulandı.
- Android geri tuşu: kısmen başarılı; üçüncü geri basışta yanlış yönde gezinme bildirildi. Yeniden test gerekli.
- Android paylaşım: başarısız; FileProvider authority metadata eksikliği saptandı. Üçüncü düzeltme paketinde eklendi.
- Yedekleme: kullanıcı klasör izni verip APPartman klasörünü oluşturduktan/seçtikten sonra çalıştı. İlk kullanımda SAF klasör izni zorunludur.
- QR: çevrimiçi okuyucu çözdü, Google Lens çözmedi; cihaz uyumluluğu ve fiziksel boyut testi açık.
- Makbuz yavaşlığı ve Raporlar ekranı: açık.


## 2.0.1 — yeni kurulum ve dosya erişimi testleri
1. Uygulama verisi temizlenmiş test kurulumunda ilk açılışta dosya erişimi ekranı görünmeli.
2. Ekranın logo, Hoş geldiniz başlığı, kart eni ve boyu mevcut karşılama penceresiyle aynı olmalı.
3. Kopyala düğmesi panoya tam olarak `APPartman` yazmalı.
4. İzin Ver Android klasör seçicisini açmalı; kullanıcı klasör erişimini onaylamadan devam edememeli.
5. Seçim iptal edilirse zorunlu ekran kapanmamalı ve tekrar denenebilmeli.
6. İzin sonrası başarı bilgilendirmesi gösterilmeli; Devam ile mevcut yapı/yönetici Hoş Geldiniz ekranı açılmalı.
7. Yedekleme ekranında klasör seçme düğmesi ve ilk kullanım açıklaması bulunmamalı.
8. Testler ekranında klasör izni/oluşturma test düğmesi bulunmalı ve aynı yerel seçiciyi açmalı.
9. İlk izin sonrası makbuz, hesap ekstresi, rapor ve yedek dosyalarının APPartman klasörüne yazıldığı cihazda doğrulanmalı.


## 2.0.1 – Dördüncü düzeltme paketi

- Android proje hazırlama betiği, `file_paths.xml` şablonu tek tek dosya yüklemesinde eksik kalsa bile güvenli varsayılan XML kaynağını otomatik üretir.
- Capacitor Share için Android `FileProvider` bildirimi ve `@xml/file_paths` meta-data tanımı hazırlama aşamasında güvenceye alınır; `cap sync` sonrasında eksikse derleme öncesi açık hata verilir.
- Makbuz/görsel paylaşımı Android cache alanından yapılmaya devam eder; FileProvider yapılandırması artık proje hazırlama adımında doğrulanır.
- İlk açılış ekranındaki `APPartman` kopyalama düğmesi Android yerel pano API'sini kullanır; web panosu ve seçerek kopyalama geri dönüşleri korunur.
- Android sürüm adı 2.0.1, versionCode 20100 olarak korunmuştur. Bu paket test amaçlıdır; gerçek cihaz doğrulaması gerektirir.


## Paket 5 — APPartman 2.0.2-test cihaz doğrulaması

1. Raporlar alt sekmesine dokun: rapor ekranı açılmalı; dönem filtresi ay/yıl/tüm zamanlar arasında değişmeli.
2. Borçlandırma > Borç Düzenle: açık borç kartları varsayılan filtrede görünmeli.
3. Filtre kategorileri Aidat, Ek Ödeme, Demirbaş, Yakıt sırasını izlemeli; alt türler tekil olmalı.
4. Makbuz oluştur: QR kod büyük, çerçeveli ve ortalı olmalı; Google Lens ve ikinci QR okuyucu ile denenmeli.
5. Android geri: alt ekrandan bir üst ekrana; ana sayfada ilk basışta uyarı, ikinci basışta çıkış.
6. Temiz kurulum gerekmeden dosya erişimi akışı: ilk makbuz/yedek/ekstre işleminde izin penceresi; Vazgeç işlemi iptal etmeli, uygulama çalışmaya devam etmeli; tekrar deneyip izin verince işlem tamamlanmalı.
7. Makbuz paylaş: Android paylaşım sayfası açılmalı ve görsel başka bir uygulamaya gönderilebilmeli.
8. Gider ve karar defterine dosya ekleme: izin yoksa önce izin penceresi, izin verilirse dosya eklenmeli.

Not: Temiz kurulumda ilk açılış ekranının klasik Hoş Geldiniz ekranı olduğu ayrıca kontrol edilmeli. Kararlı HTML dosyası test için de düzenlenmemelidir.


## APPartman 2.0.3 — önceki görsel düzenleme doğrulaması

1. Temiz kurulumda uygulama açılır; klasik “Hoş geldiniz / Yapı ve Yönetici Bilgilerini Gir” penceresi görünür. “Daha sonra” seçimi uygulamayı kullanmayı engellemez.
2. Dosya işlemi yapılana kadar dosya erişim penceresi açılmaz. Makbuz/ekstre/yedek/belge işlemi başlatıldığında izin penceresi açılır.
3. İzin penceresinin kartı dikey ortalıdır; “Vazgeç” altındaki boşluk üst boşlukla dengelidir. Vazgeç yalnızca o dosya işlemini iptal eder.
4. İzin verildiğinde APPartman klasör erişimi saklanır ve dosya işlemi sürer.
5. Tahsilat makbuzu QR kutusu makbuz çerçevesi içinde, az miktarda küçültülmüş ve hizalı görünür.
6. Yedekleme ekranında metinler önceki sürüme göre hafifçe büyümüştür; dar ekranlarda taşma veya üst üste binme olmaz.
7. İlk açılış penceresi ve dosya izni penceresinin logo genişliği, kart eni ve genel görsel dili korunur.

Not: Bu kontrollerin kaynak kod ve masaüstü statik testleri, gerçek Android cihaz görünümünün yerine geçmez.


## APPartman 2.0.4 — PDF ve karşılama doğrulaması
- [ ] İlk açılış Yapı ve Yönetici Bilgileri penceresi eski kompakt boyutunda ve ekran ortasında.
- [ ] Dosya izni penceresi boyutu ve çalışan izin akışı değişmedi.
- [ ] Makbuz QR kodu kendi beyaz alanında ortalı; dört kenarda birkaç piksel boşluk var.
- [ ] Hesap Hareketleri > Döküm Al, PNG değil PDF oluşturuyor.
- [ ] PDF Telefon/APPartman klasörüne kaydoluyor.
- [ ] Android varsayılan PDF uygulaması doğrudan açılıyor; varsayılan yoksa Android uygulama seçicisi geliyor.
- [ ] Bağımsız Bölümler > PDF aynı işlevi ve aynı buton tasarımını kullanıyor.
- [ ] Çok uzun raporlar A4 sayfalara bölünüyor; son satır kesilmiyor.
- [ ] Türkçe karakterler, para tutarları ve tarih biçimleri doğru.
- [ ] Eski mali kayıtlar ve yedekleme/geri yükleme davranışı etkilenmedi.

## APPartman 2.0.5 — PDF, yerel belge görüntüleme ve numaralar
- [ ] Bağımsız Bölümler PDF butonu diğer eylemlerle aynı hizada; ikon yazının yanında.
- [ ] Bağımsız Bölümler PDF'sinde yinelenen silik başlık görünmüyor.
- [ ] Hesap Hareketleri dökümü A4 PDF olarak Telefon/APPartman'a kaydoluyor; Android yerel PDF görüntüleyici açılıyor, tarayıcı açılmıyor.
- [ ] Karar ve gider PDF/görselleri Android yerel belge görüntüleyicilerinde açılıyor.
- [ ] Karar numaralı dosya adı tek numara ve doğru uzantı içeriyor; yinelenen dosya adı hatası yok.
- [ ] Giderde belge ve makbuz eylemleri dört durumun hepsinde bağımsız çalışıyor.
- [ ] PNG/JPG/PDF gider belgeleri ve makbuzlar aynı APT-GDR sırasını kullanıyor; eski belge numaraları değişmiyor.
- [ ] Yeni açılış bakiyesi yalnızca bir APT-GLR makbuzu üretiyor; yeniden giriş veya görüntüleme yeni makbuz üretmiyor.
- [ ] Karşılama, dosya izni pencereleri ve QR görünümü önceki onaylı tasarımlarında kalıyor.

 
## APPartman 2.1.1 — Y1 / Y2 / Y3 yüksek öncelikli geliştirmeler

### Y1 — Belge belleği ve tembel yükleme
- [ ] Eski Base64 belge/makbuz kayıtları ilk açılışta uygulama dosya alanına taşınır; işlem tamamlanmadan eski kayıt silinmez.
- [ ] Taşıma sonrası localStorage ve uygulama belleğinde Base64 yerine dosya referansları kalır.
- [ ] Uygulama açılışında tüm belge ve makbuzların içeriği okunmaz.
- [ ] Gider belgesi, karar eki ve makbuz yalnızca görüntüleme/paylaşma anında tekil olarak okunur.
- [ ] Aynı kayıtta hem gider eki hem makbuz varsa ikisi de ayrı ayrı taşınır.
- [ ] Dosya yazma hatasında eski Base64 kayıt korunur; uygulama belgeyi kaybolmuş gibi göstermemelidir.
- [ ] Kayıtta hem geçerli dosya referansı hem Base64 varsa Base64 bellekte bırakılmaz; referans yolu kullanılarak dosya tekrar güvenli yazılır.
- [ ] APPartman klasörü sonradan seçildiğinde eski belge referansları tek tek yayımlanır; topluca belleğe alınmaz.
- [ ] Yeniden başlatma sonrası belge ve makbuzların açıldığı doğrulanır.

### Y2 — Büyük yedek ve ayrı belge klasörü
- [ ] 25 MB geri yükleme sınırı 250 MB olarak uygulanır; sınır aşımı kullanıcıya açıkça bildirilir.
- [ ] Yedek ekranında son başarılı yedeğin toplam boyutu gösterilir; belge dosyalarının boyutu da toplama dâhildir.
- [ ] Her yedek için `<yedek-adı>_Belgeler` klasörü oluşturulur; JSON içinde Base64 yerine belge manifesti ve dosya referansları bulunur.
- [ ] Android uygulama özel yedek alanında ve seçilmiş Telefon/APPartman klasöründe JSON ile belge klasörünün birlikte bulunduğu doğrulanır.
- [ ] Uygulama içi yedek listesinden geri yüklemede belge dosyaları uygulama belge alanına geri kopyalanır.
- [ ] Belgeli yedek geri yükleme başarısız olursa mevcut uygulama verisi değiştirilmez.
- [ ] Eski sürüm 4 JSON yedekleri geri yüklenebilir; eski Base64 belgeler kontrollü biçimde dosya alanına taşınır.
- [ ] 25 MB üzerindeki, çok belgeli yedek oluşturma ve geri yükleme gerçek Android cihazda denenir.
- [ ] Android yerel yedek listesinden okunan dosyalarda da 250 MB sınırı uygulanır.
- [ ] Yedek klasörü sonradan seçildiğinde özel alandaki JSON ve belge klasörleri birlikte kopyalanır; manifestteki ek sayısı ile aktarılan dosya sayısı karşılaştırılır.

### Y3 — Bozuk veriyi koruma ve kurtarma
- [ ] `apt` anahtarı geçersiz JSON içerdiğinde ham içerik `appartman_corrupt_apt_recovery_v1` anahtarına kopyalanır.
- [ ] Açılışta “Son yedekten dönmek ister misiniz?” kurtarma ekranı gösterilir.
- [ ] Kurtarma tamamlanana kadar normal kayıt ve otomatik yedekleme işlemleri engellenir.
- [ ] Kullanıcı yedek seçmeden bozuk anahtarın üzerine boş veri yazılmaz.
- [ ] Geri yükleme başarısız olursa atomik geri alma bozuk önceki içeriği korur.
- [ ] Ham veri ayrı anahtara kalıcı kopyalanamazsa “Yedekten Dön” devre dışı kalır; kullanıcıya depolama alanı açıp yeniden başlatması bildirilir.
- [ ] Bozuk mevcut `apt` verisi varken eski v4 yedek geri yüklenirken belge taşıma yordamı bozuk mevcut anahtarı okumaya çalışmaz.
- [ ] Kurtarma tamamlandığında uygulama yeniden açılır; daire, tahsilat, borç, belge ve makbuzlar doğrulanır.
- [ ] Ham kurtarma anahtarı başarılı geri yükleme sonrasında da ayrı kopya olarak korunur.

### Paket doğrulama durumu
- [x] Kaynak kodunda JavaScript sözdizimi kontrolü yapıldı.
- [ ] Android/Kotlin derlemesi yapılmadı.
- [ ] GitHub Actions çalıştırılmadı (kullanıcı talebi).
- [ ] Yeni APK üretilmedi.
- [ ] Gerçek Android cihazda Y1/Y2/Y3 işlev testleri yapılmadı.


## APPartman 2.1.1 — O1 / O2 / O3 / O4 / E1 / E2 / E3 geliştirmeleri

### O1 — Alacak bakiyesi tutarlılığı
- [ ] Gecikme tazminatı kapalıyken ana sayfa Toplam Alacak ve rapor Alacaklar Bakiyesi eşit.
- [ ] Gecikme tazminatı açıkken tahakkuk etmiş tutarlar iki ekrana da aynı şekilde dâhil edilir.
- [ ] Önceden yansıtılmış ve tahsil edilmiş gecikme tazminatı iki ekranda da mükerrer sayılmaz.
- [ ] Birden fazla daire ve borç türü bulunan örnek veriyle karşılaştırma yapılır.

### O2 — Rapor kartları
- [ ] Üst sıra Tahsil Edilen Gelir ve Kaydedilen Gider olarak görünür.
- [ ] Alt sıra sol Dönem Gelir-Gider Farkı, sağ Alacaklar Bakiyesi olarak görünür.
- [ ] Aylık, yıllık ve tüm zamanlar filtrelerinde gelir-gider farkı seçili rapor döneminden hesaplanır.
- [ ] Kasa bakiyesi dönemsel fark yerine kullanılmaz; kasa ve dönem farkı birbirine karışmaz.
- [ ] Mevcut rapor kartı tasarımı ve mobil yerleşim korunur.

### O3 — Paylaşım iptali
- [ ] Android paylaşım penceresi kullanıcı tarafından kapatıldığında modal uyarı açılmaz.
- [ ] “Paylaşım iptal edilmiştir” mesajı ortak Toast bildirimi olarak görünür.
- [ ] Gerçek paylaşım hataları hata mesajı olarak gösterilmeye devam eder.

### O4 — Tutar doğrulama
- [ ] Gelir ve gider kaydında boş, sıfır, negatif ve çözümlenemeyen tutarlar reddedilir.
- [ ] Tahsilat ve borçlandırma tutarlarında aynı doğrulama uygulanır.
- [ ] Türkçe sayı biçimleri (ör. 1.250,50) ve noktalı ondalık girişler doğru çözülür.
- [ ] Kuruş hassasiyeti iki basamakla korunur; geçersiz değer 0'a dönüşmez.
- [ ] Mevcut kayıtların ve raporların hesaplama sonuçları değişmez.

### E1 — Yedek bilgi satırı
- [ ] Yedek ekranında son başarılı yedek tarihi, toplam boyutu ve belge sayısı gösterilir.
- [ ] JSON ve ayrı belge dosyalarının toplam boyutu hesaplamaya dâhildir.
- [ ] Eski yedek bilgisinde belge sayısı alanı yoksa ekran hata vermeden mevcut kayıt sayısını kullanır.
- [ ] Yeni yedek alındığında tarih, boyut ve belge sayısı güncellenir.

### E2 — Çift tahsilat uyarısı
- [ ] Aynı daire, aynı tutar ve aynı tarihte daha önce tahsilat varsa “Yine de kaydetmek istiyor musunuz?” sorusu gösterilir.
- [ ] Kullanıcı vazgeçerse yeni tahsilat oluşmaz.
- [ ] Kullanıcı onaylarsa ikinci kayıt bilinçli olarak oluşturulur.
- [ ] Farklı daire, tutar veya tarihteki kayıtlar gereksiz uyarı üretmez.
- [ ] İptal edilmiş tahsilatlar aktif mükerrer kontrolünü tetiklemez.

### E3 — Silme sonrası geri alma
- [ ] Gelir/gider kaydı silindikten sonra “Geri al” bildirimi gösterilir.
- [ ] Bildirim süresi içinde geri alındığında kayıt ve ilişkili iade kaydı geri gelir.
- [ ] Borç kartı silme işleminde geri al seçeneği silinen dönem kartı değişikliklerini geri yükler.
- [ ] Tahsilat kaydı silme akışında geri al seçeneği kaydı eski sırasına ekler.
- [ ] Geri alma başarısız olursa kullanıcıya açık hata bildirimi verilir.
- [ ] Bildirim süresi dolduğunda kayıt silinmiş olarak kalır.

### Paket doğrulama durumu
- [x] Kaynak değişiklikleri sonrası inline JavaScript sözdizimi kontrolü (3 inline script bloğu başarıyla parse edildi).
- [ ] Android/Kotlin derlemesi yapılmadı.
- [ ] GitHub Actions çalıştırılmadı (kullanıcı talebi).
- [ ] Yeni APK üretilmedi.
- [ ] Gerçek Android cihaz testleri bekliyor.


## APPartman 2.2.1 — O1 / O2 / E1 doğrulaması

- [ ] O1: Ana sayfa Toplam Alacak ile Raporlar Alacaklar Bakiyesi aynı ortak hesap fonksiyonundan gelir; gecikme tazminatı dâhildir ve iki tutar eşittir.
- [ ] O2: Üst sıra Tahsil Edilen Gelir / Kaydedilen Gider; alt sıra sol Dönem Gelir-Gider Farkı / sağ Alacaklar Bakiyesi. Önceki kart tasarımı ve dönem gelir-gider hesaplaması korunur.
- [ ] E1: Başarılı yedeklemeden sonra son yedek tarihi, JSON + ayrı belgelerin toplam boyutu ve belge sayısı güncellenir; uygulama kapatılıp açıldığında son başarılı yedek bilgisi korunur.
- [ ] Android 2.2.1 test APK kurulur; O1/O2/E1 gerçek cihaz testleri tamamlanır.


## APPartman 2.2.1 — O1 / O2 / E1 doğrulaması

- [ ] O1: Ana sayfa Toplam Alacak ile Raporlar Alacaklar Bakiyesi aynı ortak hesap fonksiyonundan gelir; gecikme tazminatı dâhildir ve iki tutar eşittir.
- [ ] O2: Üst sıra Tahsil Edilen Gelir / Kaydedilen Gider; alt sıra sol Dönem Gelir-Gider Farkı / sağ Alacaklar Bakiyesi. Önceki dönem gelir-gider hesabı ve kart tasarımı korunur.
- [ ] E1: Gelir silindiğinde Geri Al ile kayıt geri gelir.
- [ ] E1: Gider silindiğinde Geri Al ile kayıt geri gelir.
- [ ] E1: Yeni oluşturulmuş tahsilat silindiğinde Geri Al ile tahsilat ve hesap hareketi tutarlı biçimde geri gelir.
- [ ] E1: Borç kartı silindiğinde Geri Al ile kart/plan dönemi geri gelir.
- [ ] E1: Geri alma kaydedilemezse kullanıcıya hata gösterilir ve veri tutarsız bırakılmaz.
- [ ] Not: Eski yedekten gelen tahsilat kaydına özgü Dosyalar/makbuz kalıntısı vakası bu sürüm kapsamı dışındadır; sonraki sürümde yeniden test edilecektir.


## APPartman 2.2.2 — GitHub Actions #123 tabanlı doğrulama
- [ ] Ana sayfa Alacak, Raporlar Alacaklar Bakiyesiyle eşit; gecikme tazminatı dâhil.
- [ ] Hesap Hareketleri yıl filtresi varsayılan Tüm yıllar.
- [ ] Gelir/gider silme ve tahsilat geri alma işlemlerinde onay kutulu ortak onay penceresi.
- [ ] Onay sonrası Geri Al bildirimiyle işlem ve ilgili bakiyeler geri yükleniyor.
