# Campus masaüstü uygulaması

## Geliştirme sırasında otomatik yenileme

`Campus-Gelistirme-Modu.bat` dosyasına çift tıklayarak kaynak sürümünü masaüstü penceresinde aç. `site.html` dosyası kaydedildiğinde pencere otomatik yenilenir; ders, görev ve notların yerel depoda kalır. `main.cjs` gibi masaüstü ana süreci dosyaları değiştiğinde uygulamayı kapatıp yeniden başlat.

## Windows'ta kurulum dosyası oluşturma

1. Node.js kurulu değilse https://nodejs.org/ adresinden LTS sürümünü kur.
2. Bu klasörde PowerShell aç.
3. `npm install` komutunu çalıştır.
4. `npm run dist` komutu `release` klasörüne Windows kurulum dosyası üretir. Kurulum dosyası masaüstü ve Başlat menüsü kısayolları oluşturur.

Uygulama verileri bilgisayardaki kullanıcı profilinde saklanır; uygulama güncellenirken kaldırılmaz. Dosyalar da uygulamanın yerel depolamasında tutulur.

## Kurulu uygulama için internet üzerinden güncelleme

Paketlenmiş uygulama açılışta GitHub Releases'ta yeni sürüm arar, güncellemeyi indirir ve yeniden başlatma isteği gösterir. Yayınlama akışı `.github/workflows/release.yml` içindedir: proje sürümünü `package.json` içinde artır, ilgili `v<version>` etiketiyle GitHub'a gönder; GitHub Actions Windows kurulumunu oluşturup Releases'a yayımlar.

Yayınlamadan önce `package.json` içindeki `YOUR_GITHUB_USERNAME` ve depo adını kendi GitHub hesabına göre ayarla. Güncelleme altyapısı herkese açık GitHub deposu bekler; uygulamaya gizli hesap token'ı gömmek güvenli değildir.
