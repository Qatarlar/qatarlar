# Qatarlar.az

Abşeron elektrik qatarlarının hərəkət cədvəli: BPS (Bakı – Pirşağı – Sumqayıt) və BXS (Bakı – Xırdalan – Sumqayıt; 28.12.2026-dən Sumqayıta qədər, ondan əvvəl Xırdalanda bitir).
Sayt Azərbaycan, rus və ingilis dillərindədir, telefonda proqram kimi işləyir. Bu, ADY-nin rəsmi saytı deyil.

## Qovluqlar

| Qovluq / fayl | Nədir |
|---|---|
| `site/` | Hazır sayt. Cloudflare Pages məhz bu qovluğu göstərir |
| `data/schedule.json` | Bütün cədvəllər (8 ədəd) |
| `data/holidays.json` | Bayram günləri. **Hər il yeniləmək lazımdır** |
| `data/intercity.json` | Ölkədaxili və beynəlxalq qatarlar (qatarlar.com/olkedaxili/) |
| `data/ads.json` | Reklam zolağının mətni, müddəti və linki |
| `data/status.json` | Cədvəlin sonuncu yenilənmə tarixi |
| `site_src/` | Saytın görünüşü (`style.css`) və proqramı (`app.js`) |
| `scripts/fetch_ady.py` | Yadda saxlanmış ADY səhifələrindən cədvəli oxuyan proqram |
| `scripts/build.py` | Cədvəldən saytın bütün səhifələrini yığan proqram |
| `.github/workflows/update.yml` | Hər yükləmədən sonra saytı avtomatik yığan iş |

## Cədvəl dəyişəndə

1. **ticket.ady.az/az/yeni-hereket-cedveli** səhifəsini açın.
2. «Abşeron dairəvi hərəkət cədvəli» PDF-ini açın və **⬇** ilə endirin.
3. GitHub-da **Add file → Upload files** ilə PDF-i yükləyin, **Commit changes** basın.
4. Robot 8 cədvəli oxuyur, köhnəsi ilə müqayisə edir və yalnız dəyişəni yeniləyir. Şübhəli cədvəl (az qatar, vaxtlar ardıcıl deyil) qəbul olunmur, köhnəsi qalır. PDF faylı oxunandan sonra özü silinir.

Köhnə üsul da işləyir: ADY səhifələrini Ctrl + S ilə .mhtml kimi saxlayıb yükləmək.

## Ölkədaxili və beynəlxalq qatarlar

GitHub-da `data/intercity.json` faylını açın, karandaş işarəsinə basın:
- `"updated"`: məlumatın son yoxlandığı gün, məsələn `"2026-12-05"`;
- `"trips"`: reyslər, hər biri belədir: `["Haradan", "yola düşmə", "Haraya", "çatma"]`. Qatar növbəti gün çatırsa, saatın qarşısına `+` yazın (`"+08:41"`), çatma vaxtı təxminidirsə, `≈` yazın (`"≈12:00"`);
- `"stops"`: dayanacaqlar;
- yeni marşrut: mövcud marşrutlardan birini kopyalayıb dəyişin, sonra onun adını `"soon"` (tezliklə) siyahısından silin.

Yeni stansiyanın rus və ingilis adlarını `scripts/build.py` faylında `NAMES_RU` və `NAMES_EN` siyahılarına əlavə edin, yoxsa ad Azərbaycanca göstərilir.
Sonra **Commit changes** basın.

## Reklamı dəyişmək

GitHub-da `data/ads.json` faylını açın, karandaş işarəsinə basın:
- `"active"`: `true` olsa, reklam zolağı görünür, `false` olsa, gizlənir;
- `"seconds"`: reklam pəncərəsi neçə saniyə açıq qalsın;
- `"link"`: reklamçının saytı (boş qala bilər);
- `"az"`, `"ru"` və `"en"`: zolağın (`strip`), başlığın (`title`), mətnin (`text`) və düymənin (`button`) yazıları.

Sonra **Commit changes** basın.

## Bayram günlərini dəyişmək

GitHub-da `data/holidays.json` faylını açın, karandaş işarəsinə basın və tarixləri `"2027-03-10"` formatında əlavə edin.
Sonra **Commit changes** basın. Sayt özü yenilənəcək.

## Dəyişikliyi əvvəlcə demo-da yoxlamaq

`demo` qolu var. Ora edilən dəyişiklik yalnız **https://demo.qatarlar.pages.dev** ünvanında görünür, qatarlar.com dəyişmir.
1. Əvvəl `demo` qolunu `main` ilə bərabərləşdirin, yoxsa demo köhnə cədvəli göstərə bilər.
2. Dəyişikliyi `demo` qoluna yükləyin, 1–2 dəqiqə sonra demo ünvanında baxın.
3. Hər şey qaydasındadırsa, eyni dəyişikliyi `main` qoluna keçirin, onda qatarlar.com yenilənəcək.

Cloudflare demo səhifələrini Google-a göstərmir (noindex), amma linki bilən hər kəs aça bilər.

## Şriftlər və sürət

Şriftlər (Inter) saytın özündədir: `site_src/fonts/`. Google Fonts işlədilmir, çünki səhifənin açılmasını ləngidirdi.
Şrifti yenidən yaratmaq lazım olsa: `python3 scripts/make_fonts.py /usr/share/fonts/opentype/inter`.
Brauzer keşi qaydaları `scripts/build.py` faylında yazılır (`site/_headers`): şriftlər və versiyalı fayllar 1 il, reklam şəkilləri 1 gün saxlanılır.

## Domeni dəyişmək

`scripts/build.py` faylında `BASE = "https://qatarlar.com"` sətrini dəyişin.

## Reklamçı əlavə etmək (1 ay = 10 manat)

1. Reklamçının malının şəklini al (eni 1200, hündürlüyü 600 piksel yaxşıdır; .jpg).
2. GitHub-da **data/ads** qovluğuna gir → **Add file → Upload files** → şəkli yüklə (adında boşluq və Azərbaycan hərfi olmasın, məsələn `cörek` yox, `corek1.jpg`).
3. **data/ads.json** faylını aç → ✏️ qələm:
   - `ads` siyahısındakı nümunəni düzəlt: `"active": true`, `"from"` — başlanğıc tarixi, `"to"` — son tarix (1 ay: təxminən 30 gün), `"image": "ads/corek1.jpg"`, `"link"` — reklamçının WhatsApp linki (`https://wa.me/99450XXXXXXX`) və ya saytı.
   - `az`, `ru`, `en` mətnlərini yaz: zolaq (`strip`) 30–35 hərf, başlıq (`title`) 30 hərfə qədər, mətn (`text`) 2–3 qısa cümlə.
   - **Commit changes**.
4. Son tarixdən sonra reklam özü gizlənir və yenə «Bu yerdə sizin reklamınız ola bilər» görünür.
5. Bütün aktiv reklamlar növbə ilə göstərilir, sayı məhdud deyil. Pullu reklam olanda hər öz mal hər pullu reklamdan 2 dəfə az göstərilir, «Reklamınız burada» yazısı isə gizlənir.

## Öz malını reklam etmək

1. Malın şəklini **data/ads** qovluğuna yüklə (məsələn `mal2.jpg`).
2. **data/ads.json** faylında `ads` siyahısına reklam əlavə et, `"own": true` yaz və `"link": ""` boş saxla. Onda düymə yuxarıdakı `"whatsapp"` nömrəsinə aparır, `"wa"` sətri WhatsApp-da hazır mesaj olur.
3. Yalnız öz malların gedəndə «Bu yerdə sizin reklamınız ola bilər» yazısı da növbəyə qoşulur.
4. Mal satılanda həmin reklamda `"active": false` yaz və **Commit changes** bas.

Reklam üçün WhatsApp nömrəsi `data/ads.json` faylında `"whatsapp"` sətrindədir, istənilən vaxt dəyişmək olar.
