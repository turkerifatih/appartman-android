# APPartman 2.3.3 – Test teslimi

## Sürüm
- Android versionName: `2.3.3`
- Android versionCode: `23003`
- Paket adı: `com.appartman.mobile`
- Test APK artefaktı: `APPartman-2.3.3-test-APK`
- Üretim APK artefaktı: `APPartman-2.3.3-production-APK`

## Bu sürümde hedeflenen düzenlemeler
- Üst başlık alanı yükseltildi; apartman adı için alan açıldı.
- Sayfa geri düğmesi başlık alanında dikey olarak ortalandı.
- Küçük metinler için okunabilirlik tabanları eklendi; dar ve kısa ekranlarda başlık ölçüsü ayrıca ayarlandı.
- Android geri tuşu akışı, mevcut katman > önceki ekran > ana ekran çift basışla çıkış mantığı korunarak kontrol edilecek.
- Dosya erişim izni ilk açılışta değil, ilk dışa aktarma/kaydetme gerektiğinde istenecek.
- Kullanıcı telefonun ana dizininde `APPartman` klasörünü oluşturup bu klasörü seçerek izin verecek.
- İzin verildikten sonra uygulama `Yedekler`, `Makbuzlar` ve `Belgeler` alt klasörlerini gerektiğinde kendisi oluşturacak.
- Launcher ikonu `assets/appartman-icon.png` üzerinden Android kaynaklarına aktarılacak.

## Cihazda zorunlu testler
1. Önceki test imzalı uygulamayı kaldırın (yeni imza anahtarıyla imzalanan APK üzerine kurulamaz).
2. APK'yı kurun; ilk açılışta dosya erişim izni penceresi çıkmamalı.
3. İlk makbuz/PDF veya yedek kaydında dosya seçici açılmalı.
4. Telefon ana dizininde `APPartman` klasörü oluşturup seçin; izin kalıcı saklanmalı.
5. Kaydetme sonrası `APPartman/Yedekler`, `APPartman/Makbuzlar` ve/veya `APPartman/Belgeler` alt klasörlerini kontrol edin.
6. Alt sayfalarda Android geri tuşu önce açık pencereyi, sonra önceki ekranı kapatmalı.
7. Ana ekranda ilk geri basış çıkış uyarısı, 2 saniye içinde ikinci basış uygulamadan çıkış sağlamalı.
8. Klavye açıkken başlık ve modal alanları Android durum çubuğunun altına taşmamalı.
9. Uzun apartman adı, dar ekran ve küçük ekran yüksekliğinde metin taşmaları kontrol edilmeli.
10. Android ana ekranında APPartman ikonu görünmeli.

## Doğrulama notu
Bu teslim kaynak ve yapılandırma güncellemesidir. Gerçek Android cihaz davranışı ve APK imzası, GitHub Actions çıktısı kurulduktan sonra ayrıca doğrulanmalıdır.
