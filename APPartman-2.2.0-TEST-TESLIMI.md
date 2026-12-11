# APPartman 2.2.0 — Test Teslimi

## Sürüm kimliği
- Uygulama sürümü: `2.2.0`
- Android `versionName`: `2.2.0`
- Android `versionCode`: `22000`
- iOS `CFBundleShortVersionString`: `2.2.0`
- iOS `CFBundleVersion`: `22000`
- Test applicationId: `com.appartman.mobile.test`
- Test sürüm etiketi: `2.2.0-test`
- APK artefaktı: `APPartman-2.2.0-test-APK`
- İndirilen APK dosya adı: `APPartman.apk`

## Bu paketin kapsamı
- O1: Rapor Alacaklar Bakiyesi, gecikme tazminatı dâhil ana sayfa Toplam Alacak ile aynı hesabı kullanır.
- O2: Rapor kartları üst sırada Tahsil Edilen Gelir / Kaydedilen Gider; alt sırada Dönem Gelir-Gider Farkı / Alacaklar Bakiyesi düzenindedir.
- O3: Paylaşım penceresinin kullanıcı tarafından iptali ortak Toast bildirimi gösterir.
- O4: Gelir, gider, tahsilat ve borçlandırma tutarları geçersiz/sıfır değerleri reddedecek şekilde doğrulanır.
- E1: Yedek ekranı son yedek tarihi, toplam boyut ve belge sayısını gösterir.
- E2: Aynı daire/tutar/tarihte tahsilat için tekrar kayıt öncesi onay istenir.
- E3: Gelir/gider, tahsilat ve borç kartı silme işlemlerinde Geri Al akışı bulunur.
- Y1/Y2/Y3: Belge depolama, yedekleme/geri yükleme ve bozuk veri kurtarma geliştirmeleri korunur.
- Gider Detayı eylem yerleşimi korunur.

## Kaynak koruması
- Önceki `development/2.1.1` dalı değiştirilmemiştir.
- Bu sürüm `development/2.2.0` dalında hazırlanmıştır.
- `source-original/APPartman-2.1.0.html` kararlı kaynak kopyasına dokunulmamıştır.

## Doğrulama durumu
- Sürüm metadataları ve dağıtım etiketleri 2.2.0 / 22000 olarak güncellendi.
- JavaScript sözdizimi kontrolü önceki kaynak düzenlemelerinde başarılıydı; bu sürüm numarası değişikliği için ayrıca derleme veya cihaz testi yapılmış sayılmaz.
- GitHub Actions henüz çalıştırılmadı.
- Android APK henüz üretilmedi.
- Gerçek cihaz testleri yeni APK kurulduktan sonra yapılmalıdır.

## Test sırası
1. Kurulum ve açılış; mevcut yedek verilerin doğruluğu.
2. O1 ve O2 rapor tutarlılığı.
3. O3 paylaşım iptali bildirimi.
4. O4 geçersiz tutar doğrulaması.
5. E1 yedek bilgileri.
6. E2 yinelenen tahsilat uyarısı.
7. E3 silme sonrası geri alma.
8. Y1 belge ekleme/açma/paylaşma ve performans.
9. Y2 yedek alma/geri yükleme ve büyük yedek.
10. Y3 yalnızca izole test verisiyle bozuk veri kurtarma.

**Önemli:** APK'nın test paket kimliği `com.appartman.mobile.test` olarak kalır. Önceki test APK'sının imzası farklıysa üzerine kurulum mümkün olmayabilir. Eski uygulamayı kaldırmadan önce uygulama içinden yedek alın ve bu yedeğin uygulama dışındaki konumda doğrulanabildiğinden emin olun. Y3 testini gerçek kullanıcı verisiyle yapmayın.
