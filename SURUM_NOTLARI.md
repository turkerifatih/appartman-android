# APPartman 2.2.2 — #123 tabanlı düzeltmeler

- Başlangıç commit'i: GitHub Actions #123 (`3385e4a59c9b46c8355971e63b159d6b05ea6f31`). TEST 16.2.6 kararlı kaynak dalı temel alınmamıştır.
- Ana sayfa alacak tutarı, her daire için anapara borcu + gecikme tazminatı toplamı üzerinden hesaplanır; Raporlar ile aynı tutarı göstermelidir.
- Hesap Hareketleri yıl filtresi varsayılanı Tüm yıllar olarak ayarlanmıştır.
- Gelir/gider silme ve tahsilat geri alma onayları, onay kutulu ortak onay penceresini kullanır. Onaydan sonra mevcut Geri Al bildirimiyle işlem geri yüklenebilir.

## Test
- [ ] Ana sayfa Alacak ve Raporlar Alacaklar Bakiyesi aynı olmalı; gecikme tazminatı dâhil olmalı.
- [ ] Hesap Hareketleri ilk açılışında Yıl = Tüm yıllar olmalı.
- [ ] Gelir silme, gider silme, tahsilat geri alma: onay kutusu işaretlenmeden işlem gerçekleşmemeli.
- [ ] Onay sonrası Geri Al bildirimi ilgili kayıtları ve bakiyeleri geri yüklemeli.

---

# APPartman 2.2.1 — O1 / O2 / E1 düzeltmeleri

- O1: Ana sayfa Toplam Alacak ve Raporlar Alacaklar Bakiyesi tek bir ortak hesap fonksiyonuna bağlandı. Gecikme tazminatı toplamın içindedir; iki ekranın farklı hesaplama yolu kullanması engellendi.
- O2: Rapor kartları istenen iki satırlı düzende korunur: üstte Tahsil Edilen Gelir / Kaydedilen Gider; altta solda Dönem Gelir-Gider Farkı / sağda Alacaklar Bakiyesi. Önceki dönem hesabı ve mevcut kart tasarımı değiştirilmedi.
- E1: Son başarılı yedek bilgisinin kaydı; JSON ve ayrı belge dosyalarının toplam boyutu ile belge sayısının gösterimi sağlamlaştırıldı. Belge sayacı aynı belge kaydını tekrar saymaz.
- Android versionName: 2.2.1; versionCode: 22100. iOS sürüm alanları da 2.2.1 / 22100 olarak güncellendi.

## Doğrulama

Kaynak değişiklikleri 2.2.1 dalına uygulanmıştır. GitHub Actions derlemesi ve gerçek cihaz testleri ayrıca doğrulanmalıdır.

---

# APPartman 2.2.0 — O1 / O2 / O3 / O4 / E1 / E2 / E3

- O1: Rapor Alacaklar Bakiyesi, ana sayfadaki Toplam Alacak ile aynı gecikme tazminatı toplamını kullanır.
- O2: Rapor kartları üst sırada Tahsil Edilen Gelir / Kaydedilen Gider; alt sırada Dönem Gelir-Gider Farkı / Alacaklar Bakiyesi düzenine alınır. Fark seçili rapor dönemindeki gelir eksi giderdir.
- O3: Paylaşım penceresinin kullanıcı tarafından iptali modal yerine ortak Toast bildirimi gösterir; gerçek paylaşım hataları hata bildirimi olarak kalır.
- O4: Gelir, gider, tahsilat ve borçlandırma tutarları katı biçimde doğrulanır; geçersiz veya sıfır tutar sessizce 0'a dönüşmez. İç veri hesaplamalarında kullanılan eski num() yordamı değiştirilmemiştir.
- E1: Yedek ekranı son yedek tarihini, JSON ve ayrı belgeler dâhil toplam boyutu ve belge sayısını gösterir.
- E2: Aynı daire/tutar/tarihte tahsilat varsa kullanıcıdan açık onay istenir. Onaylanan tekrar kayıt açıkça kaydedilir; iç kontrol işareti yedek verisine yazılmaz.
- E3: Gelir/gider kaydı, tahsilat ve borç kartı silme akışlarında kısa süreli Geri Al bildirimi bulunur.

## Korunan önceki düzenlemeler
- Y1/Y2/Y3 kaynak geliştirmeleri ve Gider Detayı eylem yerleşimi korunmuştur.
- source-original altındaki kararlı kaynak kopyasına dokunulmamıştır.

## Kontrol ve bekleyen işler
- Kaynak kodu güncellendi; bu dosya uygulanan kapsamı ve test beklentilerini kaydeder.
- Inline JavaScript sözdizimi kontrolü başarılıdır (3 inline script bloğu parse edildi); uygulama işlev testleri ayrıca yapılmalıdır.
- GitHub Actions çalıştırılmadı; yeni APK üretilmedi.
- Gerçek Android cihaz testleri bekliyor.

# APPartman 2.2.0 — Y1 / Y2 / Y3 yüksek öncelikli geliştirmeler

- Y1: Belge ve makbuz Base64 içerikleri uygulama dosya alanına taşınır. Uygulama açılışında tüm belgeler hydrate edilmez; belge/gider eki/karar eki/makbuz içeriği yalnızca görüntüleme veya paylaşma sırasında tekil okunur. Kalıcı kayıtta dosya referansları tutulur.
- Y2: Yedek formatı v5'e çıkarılır; eski v4 yedekler kabul edilir. 25 MB sınırı 250 MB olur. Her yedeğin ekleri `<yedek-adı>_Belgeler` klasöründe ayrı dosyalar olarak saklanır; JSON manifesti orijinal uygulama dosya referanslarını ve ek dosya adlarını tutar. Yedek ekranında JSON ve ayrı eklerin toplam boyutu gösterilir.
- Y3: Okunamayan `apt` verisinin ham içeriği `appartman_corrupt_apt_recovery_v1` anahtarında korunur. Açılışta kurtarma ekranı gösterilir; kurtarma tamamlanmadan kayıt ve otomatik yedekleme engellenir.
- Önceki Gider Detayı eylem yerleşimi korunmuştur.
- Bu dalda Actions çalıştırılmamış, Android derlemesi ve gerçek cihaz testleri yapılmamıştır.

# APPartman 2.2.0 — Gider detayı buton yerleşimi

- Gider detayı penceresinde dosya/belge eylemi sol üstte, makbuz oluşturma/görüntüleme eylemi sağ üstte aynı satırda ve eşit yükseklikte gösterilir.
- Kapat düğmesi bu iki eylemin altında, tam genişlikte tek satırda gösterilir.
- Dosya seçilmemiş, dosya seçilmiş ve makbuz oluşturulmuş durumlarda aynı yerleşim korunur.
- Yalnızca görünüm yerleşimi değiştirildi. Dosya seçme, belge açma, makbuz üretme, kayıt, belge/makbuz numaralandırma ve veri işleme fonksiyonları değiştirilmedi.
- Kararlı kaynak HTML `source-original/APPartman-2.1.0.html` değiştirilmedi; Android uygulama kopyasında yalnızca gider detay eylem yerleşimi güncellendi.
- Android versionName `2.2.0`, versionCode `22000`.

---

# APPartman 2.1.0 — Yerel PDF ve gider eylemleri

- Hesap Hareketleri PDF'si tekrar başlıksız, sabit tarih/işlem/açıklama/tutar sütunlarıyla Bağımsız Bölümler dökümüne göre düzenlenir; iki döküm de ortak SVG→PDF yolunu kullanır.
- Dosya izninde hedef APPartman seçilir; uygulama seçilen klasörün içine otomatik bir alt klasör oluşturmaz.
- Gider belge seçimi öncesinde klasör izni kontrol edilir; yükleme uygulama arşivine ve APPartman klasörüne tamamlanmadan numara veya buton durumu değişmez. Belge ve makbuz işlemleri birbirinden bağımsız kalır.
- Android sürümü 2.1.0 / versionCode 21000 olarak güncellendi.
- Ayrıntı ve doğrulama [2.1.0 test tesliminde](APPartman-2.1.0-TEST-TESLIMI.md) tutulur.

---
# APPartman 2.0.2 — Paket 5 test düzeltmeleri

- Dosya erişimi artık uygulama açılışında zorunlu istenmez; ilk yedekleme/geri yükleme, sıfırlama, makbuz, hesap özeti/ekstre/döküm veya belge ekleme/paylaşma işleminde açıklamalı izin penceresi açılır.
- İzin penceresinde Hoş Geldiniz başlığı ve zorunlu kurulum uyarısı yoktur; İzin Ver ve çerçevesiz Vazgeç seçenekleri bulunur. Vazgeç, yalnızca başlatılan dosya işlemini iptal eder.
- Raporlar ekranındaki sekme başlatma hatası giderildi; rapor dönemi varsayılanı tanımlandı ve Raporlar navigasyonu açıkça bağlandı.
- Borç Düzenle ekranında tüm kartları gizleyen hatalı `Tümü` filtresi varsayılanı `all` olarak düzeltildi.
- Borç türü filtreleri Aidat, Ek Ödeme, Demirbaş, Yakıt sırasına alındı.
- Makbuz QR kodu büyütüldü, sol alt alanda ortalandı ve beyaz sessiz alan/çerçeve eklendi.
- Android geri tuşu özel geçmiş yığını yerine tek ve öngörülebilir akışa indirildi: açık pencere, ilgili üst ekran, ana sayfa, ana sayfada çift basışla çıkış.
- Önceki paketteki FileProvider/cache paylaşım düzeltmesi korundu.
- Android versionName `2.0.2`, versionCode `20200` olarak güncellendi.

Bu paket kaynak kodu ve statik kontroller açısından hazırlanmıştır. Android APK derlemesi GitHub Actions üzerinde, gerçek cihaz davranışları ise yeni APK ile ayrıca doğrulanmalıdır. `source-original/APPartman-2.1.0.html` kararlı kaynak kopyası değiştirilmemiştir.

---

# APPartman 2.0.1 — sürüm notları

## 2.0.1 test düzeltmeleri
- İlk Android açılışında zorunlu dosya erişimi karşılama adımı eklendi.
- Kullanıcıya dosya erişiminin gerekçeleri maddeler hâlinde açıklanır; `APPartman` klasör adı kopyalanabilir.
- Android klasör seçicisi üzerinden izin verildiğinde APPartman klasörü seçilen konumda hazırlanır.
- İzin tamamlandıktan sonra aynı tasarım ölçülerindeki başarı bilgilendirmesi ve mevcut yapı/yönetici karşılama ekranı gösterilir.
- Yedekleme ekranından klasör seçme düğmesi ve ilk kullanım açıklaması kaldırıldı; klasör seçimi Testler alanında tutuldu.
- Android versionName `2.0.1`, versionCode `20100` olarak güncellendi.

## 9 Aralık 2026 — kullanıcı testleri düzeltme paketi

- Android geri tuşu için eksik sayfa geçmişi/geri işleyicisi eklendi; modal ve çekmece kapanışı, önceki menüye dönüş ve ana sayfada çift basışla çıkış akışı bağlandı.
- Android native `backButton` dinleyicisi artık işlenmeyen geri olayında `App.exitApp()` çağırıyor.
- Borç türü filtrelerinde kategori/alt tür normalizasyonu ve yinelenen seçenek temizliği yapıldı.
- Makbuz QR kodu SVG path olarak çiziliyor; QR payload'ı otomatik çözücü testiyle doğrulandı.
- Makbuz paylaşımında geçici dosya Cache alanına taşındı; kalıcı makbuz arşivi Data alanında tutulmaya devam ediyor.
- Makbuz raster çıktısı 1x taban çözünürlüğe indirildi; cihaz performans ölçümü bekliyor.
- Daire 4 plan kartı ve gecikme tazminatı mahsup senaryosu için örnek yedekle tekrar üretim analizi `DUZELTME_ANALIZI.md` içinde açıklandı.

Bu düzeltmelerin ardından GitHub Actions ve gerçek Android cihaz testleri henüz çalıştırılmadı. Önceki başarılı Actions artefaktı bu düzeltmeleri içermez.


## Son kullanıcı testlerinden sonraki kaynak düzeltmeleri

- Borç türü filtreleri alt türleri aynı satırda `Demirbaş - Asansör Yenileme` biçiminde ve ayrı seçenekler olarak listeler.
- Borç Düzenle ekranına yıl filtresi eklendi.
- Plan Düzenle seçimleri artık aynı planın daire kartlarını topluca işaretlemez.
- Android geri akışı alt menülerde önce üst katmana döner; ana ekranda çift geri ile çıkış uyarısı verir.
- Örnek test yedeğine 4. dairenin Kasım plan kartları, adlandırılmış tahsilat ve muafiyet örneği eklendi.
- Hesap Hareketleri dökümü “Döküm al” adıyla, hesap özeti/ekstresiyle aynı PNG önizleme ve paylaşım akışına taşındı.
- Makbuz ve ek belge paylaşımı Capacitor paylaşım ekranına bağlandı; kaydetme/ paylaşma artık ayrı işlemler.
- Genel tahsilat öncesi hesaplanan gecikme tazminatı otomatik kesinleştirilir ve anapara sonrası tahsilat artanına mahsup edilir.
- Makbuz QR görselinin çözünürlüğü artırıldı.

Bu kaynak düzeltmeleri GitHub Actions çalışması 48310967324 ile test APK'sına derlendi. Telefon üzerinde gerçek paylaşım, QR ve tahsilat testi henüz yapılmadı. Önceki Actions APK'ları bu değişiklikleri içermez.

## Bu güncelleme

- Android launcher simgesi artık manifestte doğrudan `assets/appartman-icon.png` görselinden üretilen, Capacitor varsayılanlarından bağımsız `appartman_launcher` kaynağını kullanıyor. Görselin siyah köşe alanları transparandır.
- Hakkında ekranındaki “Fatih Türkeri tarafından” geliştirici bilgisi geri eklendi.
- Yedek içe aktarma denemeleri için örnek veri yedeği eklendi. Tüm adlar, daireler ve hareketler sentetiktir; örnek binanın adı “ÖRNEK · Güneş Apartmanı”dır.
- Örnek yedekteki hatalı birim tarih alanı düzeltildi; eski hatalı zaman damgaları açılışta ay biçimine taşınıyor.
- Android yedekleme SAF ile seçilen Telefon/APPartman klasörüne yazılıyor ve listeleniyor; başka konumdaki JSON dosyası sistem dosya seçiciden yüklenebiliyor.
- Geri yükleme öncesi güvenlik yedeği tamamlanana kadar geri yükleme bekliyor. Launcher etiketi `APP` ve `artman` olmak üzere iki satır gösteriliyor.

## Yeni proje

- TEST 16.2.6 HTML'sinden ayrı, Capacitor tabanlı Android/iOS proje kopyası.
- Uygulama sürümü `2.0.1`, Android sürüm kodu `20100`.
- Android yükleme paketi `APPartman.apk` adıyla üretilir; uygulama etiketi `APPartman`dır.
- Popup raporu oluşturan HTML'deki kapanış etiketi düzeltildi; JavaScript kaynağının sayfa içeriği olarak görünmesi önlendi.
- Android test ve üretim derlemeleri için ayrı `internal` ve `production` varyantları.

## Dosya ve yedekleme

- Makbuz görselleri uygulama verisinden Capacitor Filesystem'e taşınır; kayıtlar dosya referansını saklar.
- Eski görselleri taşırken dosya yazımı doğrulanmadan depolamadaki içerik silinmez.
- Otomatik ve güvenlik yedeği hataları artık kullanıcıya görünür hata bildirimi verir.
- Android yedekleme köprüsü `MainActivity` içinde kaydedilir; özel kurtarma kopyası ile seçili Telefon/APPartman klasörüne SAF yazımı eklenir.
- iOS Documents ve paylaşım akışı Capacitor Filesystem/Share eklentileriyle sağlanır.
- Geri tuşu `__appBack` ve `AppartmanHandleBack` üzerinden tek akışa yönelir; açık katman/sayfa önce kapanır, ana sayfada çift basış çıkış ister.
- Üretim derlemesinde Testler girişi kapalı, test derlemesinde açık kalır.

## Taşıma notu

16.2.6'dan yeni uygulamaya veri aktarımı için eski sürümden JSON yedeği alın ve 2.0.1 içinden geri yükleyin. Örnek test yedeği mevcut kayıtların yerine geçer; denemeden önce kendi verilerinizi ayrıca yedekleyin. Bu teslimde eski uygulama kimliği ve imza sertifikası bilinmediğinden doğrudan uygulama güncellemesi garantisi verilmez.

## Doğrulama

Android test APK'sı son yedekleme ve örnek veri düzeltmeleriyle CI üzerinde başarıyla derlendi. Cihaz testi, iOS derlemesi ve imzalı dağıtım APK'sı yapılmış sayılmaz; ayrıntılar [test planında](TEST_PLANI.md) tutulur.


## 2.0.1 – Dördüncü düzeltme paketi

- Android proje hazırlama betiği, `file_paths.xml` şablonu tek tek dosya yüklemesinde eksik kalsa bile güvenli varsayılan XML kaynağını otomatik üretir.
- Capacitor Share için Android `FileProvider` bildirimi ve `@xml/file_paths` meta-data tanımı hazırlama aşamasında güvenceye alınır; `cap sync` sonrasında eksikse derleme öncesi açık hata verilir.
- Makbuz/görsel paylaşımı Android cache alanından yapılmaya devam eder; FileProvider yapılandırması artık proje hazırlama adımında doğrulanır.
- İlk açılış ekranındaki `APPartman` kopyalama düğmesi Android yerel pano API'sini kullanır; web panosu ve seçerek kopyalama geri dönüşleri korunur.
- Android sürüm adı 2.0.1, versionCode 20100 olarak korunmuştur. Bu paket test amaçlıdır; gerçek cihaz doğrulaması gerektirir.


# APPartman 2.0.3 — son görsel düzenleme paketi

- İlk açılışta mevcut klasik “Hoş geldiniz” yapı/yönetici bilgilendirme penceresi, ana ekran ilk kez çizildikten sonra zamanlanarak gösterilir. Pencere, dosya erişim izni akışından bağımsızdır.
- Dosya erişim penceresi yalnızca korumalı dosya işlemi istendiğinde açılmaya devam eder; izin akışının kapsamı ve “Vazgeç” davranışı değiştirilmemiştir.
- İzin penceresinde kartın dikey yerleşimi ortalanıp üst/alt boşluklar dengelenmiştir; “Vazgeç” altındaki gereksiz boşluk azaltılmıştır. Logo, kart eni ve renk dili korunmuştur.
- İlk Hoş Geldiniz penceresindeki açıklama metni biraz koyulaştırılmıştır.
- Makbuz QR kodu 190 birimden 184 birime indirilmiş, x konumu çerçeve içine alınmıştır; QR alanının beyaz zemini ve çerçevesi korunmuştur.
- Yedekleme ekranındaki başlık, açıklama, istatistik, kart ve işlem düğmesi yazıları küçük artışlarla büyütülmüştür; mevcut kart düzeni ve renkleri korunmuştur.
- Android `versionName` `2.0.3`, `versionCode` `20300` olarak güncellenmiştir. Vite çalışma zamanı sürüm bilgisi, iOS hazırlama betiği ve GitHub Actions artefakt adı da aynı sürüme eşitlenmiştir.
- `source-original/APPartman-2.1.0.html` kararlı kaynak kopyası değiştirilmemiştir.

Bu paket kaynak adayıdır. Gerçek cihazda ilk açılış, dosya izni, makbuz QR hizası ve yedekleme ekranı kontrol edilmeden 2.0.3 kararlı sürüm ilan edilmemelidir.


# APPartman 2.0.5 — PDF ve belge iş akışı
- Bağımsız Bölümler PDF eylemi diğer düğmelerle aynı yükseklikte hizalandı; PDF ikonu etiketin yanına taşındı.
- Bağımsız Bölümler PDF raporundaki tekrarlanan soluk başlık kaldırıldı.
- Hesap Hareketleri PDF'si mevcut native `PdfDocument` hattında kaydedilir. Yerel görüntüleyici seçimi tarayıcı uygulamalarını dışarıda bırakır.
- Karar ve gider PDF/görselleri FileProvider URI'si ile Android yerel görüntüleyicisine açılır.
- Karar belge dosya adları numara + uzantı biçimindedir; belge numarası yinelenmez.
- Gider numarası belge sonradan eklenirken korunur; numara sırası uzantı türüne göre ayrılmaz.
- Yeni açılış bakiyesi kaydı bir kez `APT-GLR` gelir makbuzu üretir.
- Android sürüm adı `2.0.5`, versionCode `20500` olarak güncellendi.
- Detaylar ve doğrulama sonuçları [2.0.5 test tesliminde](APPartman-2.0.5-TEST-TESLIMI.md) izlenir.


# APPartman 2.0.4 — PDF ve karşılama düzenlemesi
- Android `versionName` `2.0.4`, `versionCode` `20400` olarak güncellendi.
- İlk açılış Yapı ve Yönetici Bilgileri penceresi eski kompakt yüksekliğine döndürüldü; dikey ortalandı. Dosya izin penceresinin boyutu korunmuştur.
- Makbuz QR kodu 176 birim boyuta indirildi ve kendi alanında kenar boşluklarıyla ortalandı.
- Hesap Hareketleri > Döküm Al ve Bağımsız Bölümler > PDF aynı PDF dışa aktarma işlevini kullanır.
- Android yerel PDF üretimi A4 dikey sayfa düzeninde çok sayfalı çıktı oluşturur; seçili Telefon/APPartman klasörüne kaydeder ve FileProvider üzerinden PDF uygulaması seçim ekranını açar.
- PDF uygulamasının otomatik açılması cihazdaki uygulamalara ve Android varsayılanlarına bağlıdır. Bu nedenle gerçek cihazda doğrulanmalıdır.
