# APPartman 2.1.1 — O1 / O2 / O3 / O4 / E1 / E2 / E3 teknik uygulama paketi

## O1 — Alacak bakiyesi tutarlılığı
- Rapor ekranındaki Alacaklar Bakiyesi hesabına st(u).debt ile birlikte lateFeeBreakdown(u).total eklenir.
- Böylece ana sayfadaki Toplam Alacak ve rapor göstergesi gecikme tazminatı açıkken aynı toplamı kullanır.
- Raporun diğer dönemsel gelir/gider hesapları değiştirilmez.

## O2 — Rapor kartlarının yeniden düzenlenmesi
- Üst sıra: Tahsil Edilen Gelir, Kaydedilen Gider.
- Alt sıra: sol Dönem Gelir-Gider Farkı, sağ Alacaklar Bakiyesi.
- Dönem farkı seçili rapor satırlarından gelir eksi gider olarak hesaplanır.
- Kasa bakiyesi bu dört karttan çıkarılır; kasa hesaplama fonksiyonu ve diğer rapor bileşenleri korunur.
- Mevcut report-grid ve report-card tasarımı kullanılır.

## O3 — Paylaşım iptal bildirimi
- Paylaşım iptali appAlert yerine appToast ile gösterilir.
- İptal dışındaki paylaşım hataları mevcut hata bildirimi davranışını korur.

## O4 — Tutar doğrulama
- Eski num() yordamı iç kayıtların ve geçmiş verilerin okunması için değiştirilmez.
- Kullanıcı girişi için parseStrictAmount() eklenir.
- Gelir/gider, hızlı tahsilat, tutar girerek tahsilat ve borçlandırma formlarında boş, geçersiz ve sıfır/negatif tutarlar reddedilir.
- Geçerli tutar iki ondalık basamağa yuvarlanır; mevcut kuruş hesaplamaları korunur.
- Tamsayı kuruş veri modeline geçiş bu pakette yapılmamıştır; mevcut kayıt şemasını değiştirmemek için ayrı bir mimari çalışma olarak bırakılmıştır.

## E1 — Yedek ekranı bilgi satırı
- Son başarılı yedek tarihi, toplam yedek boyutu ve belge sayısı saklanır.
- Toplam boyut JSON ile ayrı belge dosyalarının bayt toplamını içerir.
- Yedek ekranında bu üç bilgi birlikte gösterilir.
- Eski yerel metadata kaydında belge sayısı yoksa mevcut belge kayıtlarından geriye dönük hesaplanır.

## E2 — Çift tahsilat onayı
- Aktif tahsilatlarda aynı daire, aynı tutar ve aynı gün eşleşmesi kontrol edilir.
- Eşleşme varsa “Yine de kaydetmek istiyor musunuz?” onayı gösterilir.
- İptal yeni kayıt oluşturmaz; onay tekrar kaydına izin verir.
- Tek seferlik dahili onay işareti kalıcı tahsilat kaydına yazılmaz.
- Bu kontrol tahsilat kayıtları içindir; genel gelir/gider hareketlerinde daire kimliği bulunmadığından uygulanmaz.

## E3 — Silme sonrası geri alma
- Gelir/gider kaydı silindiğinde kayıt ve ilişkili iade verisi için Geri Al seçeneği sunulur.
- Tahsilat kaydı silme akışında silinen kayıt eski sırasına geri eklenebilir.
- Borç kartı silme işleminde debtEdits ve debtPlans önceki durumuna döndürülür.
- Geri alma, mevcut save() doğrulamasını kullanır; kayıt başarısızsa kullanıcıya hata gösterilir.
- Bildirim süresi appToast bileşeninin mevcut eylemli bildirim süresidir.

## Korunan önceki düzenlemeler
- Y1/Y2/Y3 kaynak geliştirmeleri.
- 2.1.1 Gider Detayı buton yerleşimi.
- Kararlı kaynak kopyası ve source-original ağacı.

## Test kapsamı
Ayrıntılı manuel kontrol listesi TEST_PLANI.md içinde O1–O4 ve E1–E3 başlıkları altında bulunur.

## Teslim durumu
- Kaynak dosya güncellendi.
- Inline JavaScript sözdizimi kontrolü başarılıdır (3 inline script bloğu parse edildi); gerçek işlev testleri ayrıca doğrulanmalıdır.
- GitHub Actions çalıştırılmadı.
- Yeni APK üretilmedi.
- Android cihaz testleri bekliyor.
