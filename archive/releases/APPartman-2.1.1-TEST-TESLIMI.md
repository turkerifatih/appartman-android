# APPartman 2.1.1 — Test Teslimi

## Sürüm
- Android versionName: `2.1.1`
- Android versionCode: `21100`
- Test applicationId: `com.appartman.mobile.test`
- APK adı: `APPartman.apk`

## Kullanıcı talebi
Gider Detayı penceresinde:
- İlk satırın solunda Dosya seç / Belge görüntüle,
- İlk satırın sağında Makbuz oluştur / Makbuzu görüntüle,
- İkinci satırda tam genişlikte Kapat düğmesi.

Her iki üst eylem aynı genişlikte ve aynı yükseklikte olacak. Dosya yüklenmeden ve yüklendikten sonraki görünüm aynı yerleşimi koruyacak.

## Kapsam ve koruma
- Yalnızca gider detayındaki eylem HTML yerleşim sarmalayıcısı ve CSS güncellendi.
- Dosya seçme, belge görüntüleme, makbuz oluşturma/görüntüleme, veri kayıtları ve numaralandırma işlevleri değiştirilmedi.
- Gelir/tahsilat makbuzları, gider makbuzu içeriği, raporlar ve diğer ekranlara dokunulmadı.
- `source-original/APPartman-2.1.0.html` kararlı kaynak kopyası değiştirilmedi.

## Doğrulama
GitHub Actions Android test APK derlemesi tamamlandığında run ve artifact bilgileri eklenecek. Gerçek cihazda üç gider detayı durumu ayrıca kontrol edilmelidir:
1. Henüz dosya seçilmemiş ve makbuz oluşturulmamış.
2. Belge yüklenmiş, makbuz oluşturulmamış.
3. Belge ve makbuz oluşturulmuş.
