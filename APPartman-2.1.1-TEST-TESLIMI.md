# APPartman 2.1.1 — Test Teslimi

## Sürüm
- Android versionName: `2.1.1`
- Android versionCode: `21100`
- Test applicationId: `com.appartman.mobile.test`
- APK adı: `APPartman.apk`

## Önceden onaylanan düzenleme
Gider Detayı penceresinde:
- İlk satırın solunda Dosya seç / Belge görüntüle,
- İlk satırın sağında Makbuz oluştur / Makbuzu görüntüle,
- İkinci satırda tam genişlikte Kapat düğmesi.
- Üstteki iki eylem eşit genişlik ve yüksekliktedir; dosya seçilmeden ve seçildikten sonra aynı yerleşim korunur.

## 2.1.1 geliştirme paketi — Y1 / Y2 / Y3
- **Y1:** Base64 belge içerikleri dosya alanına taşınır; açılışta bütün belgeler belleğe yüklenmez. Gider eki, karar eki ve makbuz içeriği yalnızca ihtiyaç anında okunur.
- **Y2:** Yedek sınırı 250 MB'a çıkarılır. Belge dosyaları her yedeğe ait ayrı `<yedek-adı>_Belgeler` klasöründe saklanır; JSON dosyası manifest ve referansları tutar. Yedek ekranında toplam boyut gösterilir. Eski v4 yedek uyumluluğu korunur.
- **Y3:** Bozuk `apt` verisi ayrı kurtarma anahtarına kopyalanır; “Son yedekten dönmek ister misiniz?” ekranı açılır. Kurtarma tamamlanana kadar normal kayıt işlemleri engellenir. Kalıcı ham kopya oluşturulamazsa geri yükleme butonu devre dışı kalır.

## Kapsam ve koruma
- Önceden yapılmış Gider Detayı buton yerleşimi korunmuştur.
- `source-original/APPartman-2.1.0.html` kararlı kaynak kopyasına dokunulmamıştır.
- Uygulama sürüm adı ve versionCode değiştirilmemiştir.
- Geliştirmeler `development/2.1.1` dalında tutulur.

## Doğrulama durumu
- Kaynak JavaScript sözdizimi kontrolü: başarılı.
- Android/Kotlin derlemesi: yapılmadı.
- GitHub Actions: kullanıcı talebi doğrultusunda çalıştırılmadı.
- Yeni APK: üretilmedi.
- Gerçek cihaz testleri: bekliyor.

**APK tabanıyla ilgili not:** Yüklenen `APPartman-2.1.1-test.apk` içindeki Android paketi 2.1.1 teslimi olarak etiketlenmiş olsa da gömülü web uygulamasının başlığı 2.1.0 yazmaktadır. GitHub geliştirme ağacında HTML başlığı ve paket açıklaması 2.1.1 olarak hizalandı. Bu kaynak değişiklikleri henüz APK içine paketlenmemiştir; yeni APK ancak kullanıcı onayıyla sonraki aşamada üretilecektir.
