# Test planı ve doğrulama durumu

Android test varyantı GitHub Actions üzerinde başarıyla derlendi ve APK artefaktı yüklendi. Bu, cihaz üzerinde kurulum veya davranış testi yapıldığı anlamına gelmez; “Bekliyor” maddeleri başarı olarak yorumlanmamalıdır.

## CI derleme sonucu

- Android test APK derlemesi: Başarılı — [GitHub Actions çalışması](https://github.com/turkerifatih/appartman-android/actions/runs/48272597747).
- Üretilen artefakt: `APPartman-2.0.0-test-APK`; içinde `APPartman.apk` (yaklaşık 4,0 MiB, 30 gün saklama).
- iOS, imzalı üretim APK'sı ve gerçek cihaz testleri: Henüz çalıştırılmadı.

## Yerel dosyalar ve geçiş

- [ ] Önceki 16.2.6'dan JSON yedeği al; daire, tahsilat, borç, plan, proje ve makbuzları 2.0.0'a geri yükle.
- [ ] `receiptImageData` bulunan eski kayıtları ilk açılışta Filesystem'e taşı; uygulamayı kapatıp açınca önizlemelerin kaldığını doğrula.
- [ ] Filesystem yazma hatasını taklit et; eski localStorage içeriğinin korunduğunu ve uyarı çıktığını doğrula.
- [ ] Kalıcı kayıtta makbuz görselinin Base64 içeriği yerine dosya adı/referans kaldığını doğrula.
- [ ] Geri yüklenen yedekte bulunan makbuzların da taşındığını ve açıldığını doğrula.

## Android dosya erişimi ve yedek

- [ ] APK manifestinde `MANAGE_EXTERNAL_STORAGE` ve “Tüm dosyalara erişim” izni olmadığını doğrula.
- [ ] Otomatik ve güvenlik yedeği başarı/hata senaryolarında kullanıcı bildirimi alındığını doğrula.
- [ ] Yedek uygulama alanına yazılsın; uygulama içinden listelensin, okunsun ve geri yüklensin.
- [ ] MediaStore ile `Downloads/APPartman` içine JSON ve PNG yazılsın; Android 10+ cihazlarda izin diyaloğu olmadan çalıştığını doğrula.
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

