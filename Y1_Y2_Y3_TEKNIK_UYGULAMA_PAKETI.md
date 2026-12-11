# APPartman 2.1.2 — Y1 / Y2 / Y3 teknik uygulama paketi

Bu belge, 2.1.2 geliştirme dalında Y1, Y2 ve Y3 başlıkları için kabul edilen teknik kapsamı, uygulama sırasını ve doğrulama ölçütlerini tanımlar. Bu commit planlama ve test kapsamını kaynak ağacına ekler; tek başına bu özelliklerin kodda tamamlandığı veya APK'da doğrulandığı anlamına gelmez.

## Koruma ve kapsam sınırları

- Kullanıcı onaylı kararlı kaynaklar değiştirilmez; geliştirme yalnızca `development/2.1.2` dalında ilerler.
- Mevcut kayıtlar, belgeler, makbuzlar, projeler ve sayaçlar migration sırasında korunur.
- Test/üretim yapılandırmalarının ayrıştırılması veya değiştirilmesi bu paketin kapsamında değildir.
- Eski yedek dosyaları desteklenmeye devam eder; yeni yedek biçimi eski dosyaları geçersiz kılmaz.
- Hiçbir hata yolu kullanıcı verisini varsayılan/boş veriyle sessizce değiştiremez.

## Y1 — Belge yönetiminde bellek kullanımının iyileştirilmesi

### Mevcut sorun
Belge görsellerinin Base64/data URL biçiminde uygulama durumuna (state) ve kalıcı JSON kaydına taşınması; açılışta belgelerin topluca okunması ve `JSON.stringify(S)` ile tüm durumun kopyalanması bellek ve işlemci yükünü artırır. Büyük makbuz arşivlerinde WebView bellek tüketimi ve açılış/kaydetme süresi büyüyebilir.

### Önerilen uygulama
1. Makbuz, belge ve görsel ikili içeriklerini uygulama özel dosya alanında gerçek dosyalar olarak sakla. Android tarafında mevcut Capacitor Filesystem/native köprü yapısını kullan; platforma özgü dosya erişim ayrıntılarını köprü arkasında tut.
2. Ana veri kaydında Base64 yerine kararlı dosya kimliği/yolu, MIME türü, dosya adı, boyut, oluşturulma zamanı ve mümkünse SHA-256 özeti gibi metadata tut.
3. Belge içeriğini yalnızca görüntüleme, paylaşma veya dışa aktarma gerektiğinde oku. Liste ekranlarında küçük metadata/önizleme kullan; tüm arşivi açılışta belleğe yükleme.
4. Eski `receiptImageData` ve benzeri Base64 alanları için geriye uyumlu, tekrarlanabilir migration uygula:
   - Önce eski veriyi değiştirmeden güvenli geçici dosyaya yaz.
   - Yazılan dosyayı boyut ve hash ile doğrula.
   - Ancak doğrulama başarılıysa kaydı dosya referansına çevir.
   - Başarısızlıkta eski Base64 içeriğini ve kaydı koru; kullanıcıya anlaşılır hata göster.
   - Migration yarıda kesilirse tekrar çalıştırıldığında aynı dosyayı çoğaltmadan devam et.
5. Eski yedekten geri yüklenen Base64 belgeleri de aynı doğrulama akışından geçirilir. Dosya bulunamazsa boş görsel üretme; eksik belge durumunu görünür kıl.

### Kabul ölçütleri
- Açılışta bütün belge Base64 içerikleri state içine yüklenmez.
- Belge listesi metadata ile açılır; tek belge seçildiğinde içerik talep üzerine okunur.
- Migration sonrası her belgenin dosyası açılabilir ve metadata referansı doğru dosyaya gider.
- Yazma/alan yetersizliği/uygulamanın kapanması senaryolarında eski içerik kaybolmaz.
- Migration ikinci kez çalıştırıldığında yinelenen belge oluşmaz.

## Y2 — Yedekleme ve geri yükleme kapasitesinin geliştirilmesi

### Mevcut sorun
Büyük yedeklerde bellek içinde tek parça JSON/Base64 oluşturma, dosya seçici veya köprü tarafındaki sabit boyut sınırları ve belge içeriklerinin eksik kapsanması yedekleme/geri yükleme güvenilirliğini düşürebilir.

### Önerilen uygulama
1. Yedek biçimini açıkça sürümlendir. Manifest içinde uygulama/yedek biçimi sürümü, oluşturulma zamanı, veri bölümleri, dosya listesi, boyutlar ve bütünlük özetleri bulunsun.
2. Yedek kapsamına ana uygulama verisi, daireler, borçlar, tahsilatlar, gelir/giderler, projeler, belgeler, makbuz dosyaları ve kalıcı belge/makbuz sıra sayaçları dahil edilsin.
3. Büyük yedeklerde sabit 25 MB benzeri istemci sınırlarına bağlı kalma. Dosya akışını/akışlı yazma-okuma yaklaşımını kullan; tüm dosyaları aynı anda Base64'e çevirip bellekte tutma. Android SAF hedefi ve uygulama özel alanı aynı doğrulama kurallarını kullansın.
4. Yedek tamamlandığında dosya boyutunu ve SHA-256 bütünlük özetlerini doğrula. Başarısız veya yarım kalan dosyayı başarılı yedek olarak listeleme.
5. Geri yükleme öncesi mevcut veri ve belge deposunun güvenlik kopyasını oluştur ve doğrula. Yeni yedeği önce geçici alana aç, manifest/şema/dosya özetlerini doğrula, ardından kontrollü ve mümkünse atomik geçiş yap.
6. Eski yedek biçimleri için sürüme göre uyarlayıcı (adapter) kullan. Bilinmeyen veya desteklenmeyen sürümü açık hata ile reddet; eski yedek dosyasını değiştirme.
7. Geri yükleme tamamlanınca daire/proje sayıları, belge dosyaları ve sayaçlar kontrol edilsin. İşlem başarısızsa mevcut veri korunarak önceki duruma dönülsün.

### Kabul ölçütleri
- Büyük boyutlu yedek oluşturma ve geri yükleme sabit bir 25 MB istemci sınırına takılmaz.
- Yedek; belgeleri, makbuzları ve kalıcı sayaçları eksiksiz kapsar.
- Bir byte değişikliği, eksik dosya veya kesilmiş yedek bütünlük kontrolünde yakalanır.
- Bozuk yedek mevcut verinin üzerine yazılmaz.
- Geri yükleme öncesi güvenlik kopyası oluşturulmadan mevcut veri değiştirilmez.
- Önceki desteklenen yedek biçimleri içe aktarılabilir; desteklenmeyen sürüm kullanıcıya açıkça bildirilir.

## Y3 — Bozuk verinin sessizce sıfırlanmasının önlenmesi

### Mevcut sorun
Açılışta JSON ayrıştırma veya şema doğrulaması başarısız olduğunda boş varsayılan state'e geçilmesi, mevcut kullanıcı verisinin bozuk veriyle karıştırılmasına ve kayıtların sessizce kaybolmuş gibi görünmesine neden olabilir.

### Önerilen uygulama
1. Açılışta veri kaynağını ayrıştırmadan önce ham içeriği koru. Ayrıştırma hatasında mevcut anahtarın üzerine boş state yazma.
2. Şema doğrulamasını sürümlü ve alan bazlı yap. Eksik/yanlış tipte alanları otomatik varsayılanla doldurmak yalnızca güvenli ve açıkça tanımlanmış migration kuralıysa mümkün olsun.
3. Hatalı ana veri kaydını karantinaya al veya değişmez kurtarma kopyası oluştur; hata zamanı, veri sürümü ve teknik hata ayrıntısını logla. Loglara belge içerikleri, kişisel bilgiler veya tam yedek JSON'u yazma.
4. Kullanıcıya kurtarma ekranı sun: yeniden dene, sağlam yedekten geri yükle veya teknik tanılama kaydını dışa aktar. Kullanıcı onayı olmadan sıfırlama yapma.
5. Migration işlemlerini kopya üzerinde yürüt; doğrulama tamamlanmadan canlı kaydı değiştirme. Migration başarısızsa önceki kayıt kullanılabilir kalmalı.
6. Son sağlam yedek/son başarılı açılış anlık görüntüsünü geri dönüş noktası olarak tut. Geri dönüşte hangi tarihli kopyanın kullanılacağı kullanıcıya gösterilsin.
7. Hatalı tek bir belge kaydı tüm uygulama verisini sıfırlamasın; mümkünse kaydı izole et ve kalan kayıtları kurtarılabilir tut.

### Kabul ölçütleri
- Bozuk JSON, eksik alan, yanlış veri tipi ve bilinmeyen şema sürümünde ham veri korunur.
- Hata halinde boş state otomatik olarak kalıcı depoya yazılmaz.
- Kullanıcıya sıfırlama yerine kurtarma seçenekleri ve hata bildirimi sunulur.
- Migration başarısız olduğunda canlı kayıt aynı kalır.
- Tanılama logu teknik olarak yeterlidir ancak belge/kişisel veri içeriği taşımaz.
- Son sağlam yedekten dönüş, kullanıcı onayıyla yapılır.

## Uygulama sırası ve bağımlılıklar

1. **Y3 koruma katmanı:** Ham veriyi koruma, şema doğrulama, karantina ve güvenli migration altyapısı.
2. **Y1 dosya deposu:** Metadata modeli ve doğrulamalı Base64 → dosya migration'ı. Y3 koruma katmanı olmadan eski belge içeriği silinmez.
3. **Y2 yedekleme:** Yeni manifest/format, büyük dosya akışı, bütünlük kontrolü, eski biçim adaptörleri ve güvenli geri yükleme.
4. **Entegrasyon doğrulaması:** Y1 dosya referanslarının yedekte doğru paketlenmesi ve geri yüklemede tekrar doğru dosya deposuna çıkarılması.
5. **Android cihaz testi:** Uygulama kapanması, depolama doluluğu, SAF izin iptali, büyük arşiv, bozuk JSON, bozuk yedek ve eski yedek senaryoları.

## Test senaryoları

| Kod | Senaryo | Beklenen sonuç |
|---|---|---|
| Y1-01 | Eski kayıtta Base64 makbuz var | Dosyaya taşınır, hash doğrulanır, referans güncellenir |
| Y1-02 | Migration sırasında depolama hatası | Eski Base64 ve kayıt korunur; hata gösterilir |
| Y1-03 | Aynı migration ikinci kez çalışır | Yinelenen dosya/belge oluşmaz |
| Y1-04 | Büyük belge arşivi açılır | Tüm belge byte'ları belleğe yüklenmez |
| Y1-05 | Dosya referansı boşa düşer | Boş görsel yerine eksik belge uyarısı |
| Y2-01 | Büyük yedek oluşturulur | Sabit 25 MB sınırına takılmadan tamamlanır |
| Y2-02 | Yedek dosyası kesilir/değiştirilir | Bütünlük doğrulaması başarısız olur |
| Y2-03 | Geri yükleme öncesi güvenlik kopyası | Mevcut veri ve belge deposu korunur |
| Y2-04 | Eski biçimli yedek yüklenir | Uyumlu adapter ile içe aktarılır |
| Y2-05 | Desteklenmeyen yedek sürümü yüklenir | Açık hata; mevcut veri değişmez |
| Y2-06 | Geri yükleme ortasında uygulama kapanır | Eski veri kullanılabilir kalır; işlem tekrar denenebilir |
| Y3-01 | LocalStorage/JSON bozuk | Ham veri korunur; otomatik boş kayıt yazılmaz |
| Y3-02 | Zorunlu alan eksik/yanlış tip | Şema hatası raporlanır; güvenli migration yoksa kurtarma ekranı açılır |
| Y3-03 | Migration hata verir | Canlı veri değişmeden kalır |
| Y3-04 | Tek belge kaydı bozuk | Belge izole edilir; diğer veriler korunur |
| Y3-05 | Sağlam yedekten dönüş | Kullanıcı onayı alınır ve geri dönüş doğrulanır |
| Y3-06 | Tanılama dışa aktarılır | Kişisel/ belge içeriği loga dahil edilmez |

## Teslim notu

Bu belge ve test maddeleri geliştirme paketinin kapsamını sabitler. Y1/Y2/Y3 kod uygulaması, otomatik test sonuçları, GitHub Actions APK derlemesi ve gerçek cihaz doğrulaması ayrı ayrı tamamlanıp raporlanmadan bu başlıklar tamamlandı olarak işaretlenmemelidir.
