# Qatarlar.az

Abşeron elektrik qatarlarının hərəkət cədvəli: BPS (Bakı – Pirşağı – Sumqayıt) və BXS (Bakı – Xırdalan).
Sayt Azərbaycan və rus dillərindədir, telefonda proqram kimi işləyir.

## Qovluqlar

| Qovluq / fayl | Nədir |
|---|---|
| `site/` | Hazır sayt. Cloudflare Pages məhz bu qovluğu göstərir |
| `data/schedule.json` | Bütün cədvəllər (8 ədəd) |
| `data/holidays.json` | Bayram günləri. **Hər il yeniləmək lazımdır** |
| `data/status.json` | ADY saytının sonuncu yoxlanma tarixi |
| `site_src/` | Saytın görünüşü (`style.css`) və proqramı (`app.js`) |
| `scripts/fetch_ady.py` | ADY saytından cədvəli götürən proqram |
| `scripts/build.py` | Cədvəldən saytın bütün səhifələrini yığan proqram |
| `.github/workflows/update.yml` | Hər 30 dəqiqədən bir avtomatik yeniləmə |

## Necə işləyir

1. GitHub hər 30 dəqiqədən bir `fetch_ady.py` proqramını işə salır.
2. Proqram ADY saytından 8 cədvəli götürür. Cədvəl şübhəli görünsə (məsələn, çox az qatar varsa), köhnəsini saxlayır.
3. Dəyişiklik varsa, `build.py` saytı yenidən yığır və GitHub-a yazır.
4. Cloudflare Pages dəyişikliyi görüb 1–2 dəqiqəyə saytı yeniləyir.
5. ADY saytından 48 saat ərzində cədvəl götürmək alınmasa, GitHub sizə e-poçt göndərir.

## Bayram günlərini dəyişmək

GitHub-da `data/holidays.json` faylını açın, karandaş işarəsinə basın və tarixləri `"2027-03-10"` formatında əlavə edin.
Sonra **Commit changes** basın. Sayt özü yenilənəcək.

## Domeni dəyişmək

`scripts/build.py` faylında `BASE = "https://qatarlar.az"` sətrini dəyişin.
