# Campus

Kişisel, koyu temalı öğrenci çalışma alanı. Derslerini, görevlerini, haftalık programını, notlarını ve ders dosyalarını tek bir Windows masaüstü uygulamasında düzenle.

## Özellikler

- Kendi derslerini ve çalışacağın kavramları ekle, düzenle ve ara.
- Ödev ve görevlerini son tarihleriyle takip et.
- Haftalık ders programını gün, saat ve konum bilgileriyle oluştur.
- Kişisel notlarını yaz, ara ve düzenle.
- Dosyalarını uygulamaya yükle; bu cihazda sakla ve gerektiğinde indir.
- Görev, ders, not ve program verileri yerel uygulama profilinde saklanır.
- Uygulama, GitHub Releases'ta yayınlanan yeni sürümleri kontrol edip indirme sonrası kurulum seçeneği gösterir.

Başlangıçta örnek ders veya kişisel bilgi bulunmaz; içerikleri kullanıcı kendisi girer.

## Windows'ta kullanma

1. `release/Campus Setup 1.0.1.exe` kurulum dosyasını indir ve çalıştır.
2. Kurulum adımlarını tamamla.
3. Campus'u Başlat menüsünden veya masaüstü kısayolundan aç.

## Geliştirme

Node.js 24 LTS veya uyumlu bir sürümü kurduktan sonra proje klasöründe:

```powershell
npm ci
npm start
```

`site.html` kaydedildiğinde geliştirme penceresi otomatik yenilenir.

Kurulum paketi oluşturmak için:

```powershell
npm run dist
```

Çıktı `release/` klasörüne yazılır.

## Yeni sürüm yayımlama

1. Özelliği geliştir ve `package.json` içindeki sürüm numarasını artır (ör. `1.0.1` → `1.0.2`).
2. Değişiklikleri `main` dalına gönder.
3. Yeni sürüm etiketi oluşturup gönder:

```powershell
git tag v1.0.2
git push origin v1.0.2
```

GitHub Actions Windows kurulumunu oluşturup GitHub Releases'ta yayımlar. Kurulu Campus yeni sürümü açılışta kontrol eder; indirme tamamlanınca yeniden başlatıp güncellemeyi kurma seçeneği sunar.

## Güncelleme notu

1.0.0 sürümü otomatik güncelleme desteği içermez. Bu depodan yayınlanan ilk 1.0.1 sürümünü bir kez elle kurmak gerekir. Sonraki sürümler uygulama içinden güncellenebilir.

## Lisans

Bu proje için henüz bir açık kaynak lisansı seçilmemiştir.
