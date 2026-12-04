# Qatarlar.az

Abşeron elektrik qatarlarının hərəkət cədvəli: BPS (Bakı – Pirşağı – Sumqayıt) və BXS (Bakı – Xırdalan).
Sayt Azərbaycan, rus və ingilis dillərindədir, telefonda proqram kimi işləyir. Bu, ADY-nin rəsmi saytı deyil.

## Qovluqlar

| Qovluq / fayl | Nədir |
|---|---|
| `site/` | Hazır sayt. Cloudflare Pages məhz bu qovluğu göstərir |
| `data/schedule.json` | Bütün cədvəllər (8 ədəd) |
| `data/holidays.json` | Bayram günləri. **Hər il yeniləmək lazımdır** |
| `data/ads.json` | Reklam zolağının mətni, müddəti və linki |
| `data/status.json` | Cədvəlin sonuncu yenilənmə tarixi |
| `site_src/` | Saytın görünüşü (`style.css`) və proqramı (`app.js`) |
| `scripts/fetch_ady.py` | Yadda saxlanmış ADY səhifələrindən cədvəli oxuyan proqram |
| `scripts/build.py` | Cədvəldən saytın bütün səhifələrini yığan proqram |
| `.github/workflows/update.yml` | Hər yükləmədən sonra saytı avtomatik yığan iş |

## Cədvəl dəyişəndə

1. ADY saytında (ticket.ady.az) lazımi xətti, günü və istiqaməti açın.
2. **Ctrl + S** basın, "Веб-страница, один файл" (.mhtml) seçib yadda saxlayın.
3. GitHub-da **Add file → Upload files** ilə faylı əsas qovluğa yükləyin, **Commit changes** basın.
4. GitHub cədvəli oxuyub saytı yeniləyəcək, Cloudflare 2–3 dəqiqəyə yerləşdirəcək.

ADY saytı avtomatik yoxlamanı blokladığı üçün (403) cədvəl hələlik belə, əl ilə yenilənir.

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

## Domeni dəyişmək

`scripts/build.py` faylında `BASE = "https://qatarlar.com"` sətrini dəyişin.
