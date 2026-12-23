# LifeAtlas

**Türkçe** · [English](docs/en.md) · [Русский](docs/ru.md)

Küçük işletmeler ve serbest çalışanlar için çevrimdışı borç ve alacak defteri. Tek bir HTML dosyasıyla çalışır. Hesap açmanız veya sunucu kurmanız gerekmez.

**[LifeAtlas’ı indir (.zip)](https://github.com/20plou00-sys/lifeatlas/archive/refs/heads/main.zip)** · [Sürüm notları](CHANGELOG.md) · [Katkıda bulun](CONTRIBUTING.md) · [MIT](LICENSE)

> **0.1.0 sürümünün arayüzü Rusçadır.** Aşağıdaki tablo, ilk kaydınızı oluştururken kullanacağınız düğmeleri gösterir.

![LifeAtlas demo ekranı. Örnek kayıtlar Kazakistan tengesi cinsinden gösteriliyor.](docs/demo.jpg)

## İlk kaydınızı oluşturun

1. ZIP dosyasını açın. İçindeki **index.html** dosyasını tarayıcınızda çalıştırın.
2. **Демо** düğmesiyle örnek kayıtları inceleyin. Kendi kayıtlarınızı girmeden önce **Выйти из демо** ile çıkın.
3. Para birimini **TRY** olarak seçin. **Мне должны** ile alacaklarınızı, **Я должен** ile borçlarınızı görüntüleyin.
4. **Новая запись** düğmesine basın. Bir takma ad, tutar ve vade tarihi girin. **Сохранить** ile kaydedin.

Örneğin bir müşteri 3.500 TL tutarındaki borcunun 1.000 TL’sini ödediğinde, ilgili satırı açıp ödeme alanına `1000` yazın. **Записать платёж** düğmesine bastığınızda kalan tutar 2.500 TL olur. Vade geçtiğinde yalnızca kalan tutar gecikmiş olarak görünür.

| Ekrandaki ifade | Anlamı |
| --- | --- |
| Скоро | Bugün ve sonraki yedi gün içinde vadesi gelenler |
| Просрочено | Vadesi geçmiş kayıtlar |
| Закрыто | Tamamı ödenmiş kayıtlar |
| Отменить последний платёж | Son girilen ödemeyi geri al |
| Печать / PDF | Tek kaydı yazdır veya PDF olarak kaydet |
| Скачать копию | Tüm kayıtları JSON olarak yedekle |
| Импорт | Mevcut defteri yedekle değiştir |

## Verileriniz nerede?

Kayıtlar bu tarayıcının yerel depolama alanında tutulur. Uygulama veri göndermez. TRY, EUR, USD, KZT ve RUB bakiyeleri ayrı hesaplanır. Filtreler listeyi değiştirir. Üstteki toplamlar seçilen para birimi ve işlem yönündeki tüm kayıtları kapsar.

> **Kayıtlar ve yedekler şifrelenmez.** Dosyayı taşımadan, tarayıcı verilerini silmeden veya sürümü güncellemeden önce yedek alın. İçe aktarma tüm defteri değiştirir. Kimlik veya kart bilgisi girmeyin.

Bu sürüm tek kişinin tuttuğu bir defterdir. Para transferi, kredi tahsisi, karşı taraf onayı ve elektronik imza özellikleri yoktur.

## Geliştirme

[Kurulum ve testler](CONTRIBUTING.md) · [Güvenlik ve veri koruma](SECURITY.md) · [Hata bildir](https://github.com/20plou00-sys/lifeatlas/issues/new/choose)

Yalnızca kurgusal örnekler paylaşın. Gerçek müşteri kayıtlarını ve yedeklerinizi GitHub’a yüklemeyin.
