# APPartman 2.0.4 — Test Teslimi

## Değişiklikler
1. İlk açılış karşılama kartı kompakt yüksekliğe alındı; ekran ortasında kalır. Dosya izin penceresi ayrı ve mevcut yüksekliğinde tutuldu.
2. Makbuz QR kodu 184'ten 176 birime indirildi; x/y konumu alanın ortasına göre ayarlandı ve dış çerçeve içinde kenar boşluğu bırakıldı.
3. Hesap Hareketleri > Döküm Al artık PNG önizleme üretmez; PDF çıktısı üretir.
4. Bağımsız Bölümler > PDF, Hesap Hareketleri ile aynı PDF oluşturma/kaydetme/açma yoluna bağlandı.
5. İki PDF butonu aynı `gg-pdf` görsel sınıfını kullanır.

## Android PDF akışı
- Web katmanı mevcut SVG raporu PNG ara görseline dönüştürür.
- Native Android katmanı PNG'yi A4 dikey PDF sayfalarına böler.
- Kullanıcının daha önce seçtiği `Telefon/APPartman` SAF klasörüne kaydeder. Seçilmiş klasör yoksa Downloads/APPartman MediaStore hedefini kullanır.
- PDF, FileProvider `content://` URI'siyle ACTION_VIEW/chooser üzerinden açılır. Tarayıcıya yönlendirme yapılmaz.
- Cihazda PDF görüntüleyici yoksa Android dosyayı kaydetmiş olabilir ancak açma adımı başarısız olur; gerçek cihazda test edilmelidir.

## Sabah kontrol listesi
1. GitHub Actions `APPartman-2.0.4-test-APK` artefaktının başarılı oluştuğunu doğrulayın.
2. İlk açılış karşılama kartının kısa ve ortalı olduğunu, izin kartının aynı kaldığını kontrol edin.
3. Makbuz QR kodunun beyaz alan içinde ortalı ve kenarlardan boşluklu olduğunu kontrol edin.
4. Hesap Hareketleri > Döküm Al: PDF oluşmalı, Telefon/APPartman klasörüne kaydolmalı ve Android PDF uygulama seçicisi açılmalı.
5. Bağımsız Bölümler > PDF: aynı akış ve aynı buton tasarımı olmalı.
6. Uzun raporlarda sayfa geçişlerini, son sayfanın kesilmediğini ve Türkçe karakterleri kontrol edin.
7. Önceki mali kayıtlar ve yedekleme işlevleri değişmemiş olmalı.

## Sürüm
- versionName: `2.0.4`
- versionCode: `20400`
- Test artifact: `APPartman-2.0.4-test-APK`

Bu kaynak paketi APK derlemesi veya gerçek cihaz testi yerine geçmez. 2.0.4 kararlı sürüm ilan edilmeden önce yukarıdaki cihaz kontrolleri tamamlanmalıdır.
