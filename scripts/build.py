#!/usr/bin/env python3
"""data/ qovluğundakı cədvəldən saytın bütün səhifələrini site/ qovluğuna yığır.

  python scripts/build.py              # əsl sayt üçün
  python scripts/build.py --preview    # keçidlər index.html ilə bitir (yerli baxış üçün)
"""
import json, shutil, sys, hashlib, html, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, DATA, OUT = ROOT / "site_src", ROOT / "data", ROOT / "site"
BASE = "https://qatarlar.com"   # əsas domen; dəyişsə, yalnız burada dəyişin
PREVIEW = "--preview" in sys.argv

NAMES_RU = {"Bakı": "Баку", "Keşlə": "Кешля", "Koroğlu": "Кёроглу", "Bakıxanov": "Бакиханов", "Sabunçu": "Сабунчу",
            "Zabrat 1": "Забрат 1", "Zabrat 2": "Забрат 2", "Məmmədli": "Мамедли", "Pirşağı": "Пиршаги",
            "Görədil": "Гёрадиль", "Novxanı": "Новханы", "Sumqayıt": "Сумгайыт", "Dərnəgül": "Дарнагюль",
            "Biləcəri": "Биладжари", "Xırdalan": "Хырдалан"}
SLUG = {"Bakı": "baki", "Keşlə": "kesle", "Koroğlu": "koroglu", "Bakıxanov": "bakixanov", "Sabunçu": "sabuncu",
        "Zabrat 1": "zabrat-1", "Zabrat 2": "zabrat-2", "Məmmədli": "memmedli", "Pirşağı": "pirsagi",
        "Görədil": "goredil", "Novxanı": "novxani", "Sumqayıt": "sumqayit", "Dərnəgül": "dernegul",
        "Biləcəri": "bileceri", "Xırdalan": "xirdalan"}
FAR = {"BPS": "Sumqayıt", "BXS": "Xırdalan"}

TX = {
 "az": dict(site="Qatarlar", tag="Elektrik qatarlarının hərəkət cədvəli",
   home_title="Elektrik qatarlarının cədvəli: Bakı, Sumqayıt, Xırdalan | Qatarlar",
   home_desc="Abşeron elektrik qatarlarının cədvəli: Bakı – Pirşağı – Sumqayıt və Bakı – Xırdalan. Növbəti qatar və neçə dəqiqə qaldığı, iş və qeyri-iş günləri.",
   st_title="{s}: elektrik qatarı cədvəli ({d}) | Qatarlar",
   st_desc="{s} stansiyasından elektrik qatarlarının cədvəli: {d} istiqamətləri, iş və qeyri-iş günləri. Növbəti qatar və neçə dəqiqə qaldığı.",
   h_st="{s} stansiyası: qatar cədvəli", dir_h="{a} → {b} istiqaməti", work="İş günləri (bazar ertəsi – cümə)",
   non="Qeyri-iş günləri (şənbə, bazar, bayramlar)", stations="Stansiyalar", lines_h="Xətlər", r_abs="<b>ABŞERON</b> üzrə qatarlar", r_dom="<b>ÖLKƏDAXİLİ</b> qatarlar",
   intro="Bakı ətrafı elektrik qatarlarının tam cədvəli. Stansiyanızı seçin: növbəti qatarı və neçə dəqiqə qaldığını görəcəksiniz.",
   bps="Bakı–Pirşağı–Sumqayıt", bxs="Bakı–Xırdalan", bps_s="Pirşağı xətti", bxs_s="Xırdalan xətti", other="Lang", langname="Русский",
   foot="Bu, Azərbaycan Dəmir Yollarının (ADY) rəsmi saytı deyil. Məlumat mənbəyi: <a href=\"https://ticket.ady.az/\">ticket.ady.az</a>. Cədvəl sonuncu dəfə {d} tarixində yenilənib. Bayram və istirahət günlərində qeyri-iş günü cədvəli tətbiq olunur. Dəqiq məlumat üçün ADY: 1822.",
   short="{s}-dək", and_="və"),
 "ru": dict(site="Qatarlar", tag="Расписание электричек Абшерона",
   home_title="Расписание электричек Баку: Сумгайыт (Сумгаит), Хырдалан | Qatarlar",
   home_desc="Расписание пригородных электричек Абшерона: Баку – Пиршаги – Сумгайыт и Баку – Хырдалан. Ближайший поезд и сколько минут осталось, будни и выходные.",
   st_title="{s}: расписание электричек ({d}) | Qatarlar",
   st_desc="Расписание электричек со станции {s}: направления {d}, будни и выходные. Ближайший поезд и сколько минут до него.",
   h_st="Станция {s}: расписание электричек", dir_h="Направление {a} → {b}", work="Будни (понедельник – пятница)",
   non="Выходные и праздники", stations="Станции", lines_h="Линии", r_abs="Поезда по <b>АБШЕРОНУ</b>", r_dom="Поезда <b>ПО СТРАНЕ</b>",
   intro="Полное расписание пригородных электричек Баку. Выберите станцию — увидите ближайший поезд и сколько минут до него осталось.",
   bps="Баку–Пиршаги–Сумгайыт", bxs="Баку–Хырдалан", bps_s="линия Пиршаги", bxs_s="линия Хырдалан", other="Язык", langname="Azərbaycanca",
   foot="Это не официальный сайт Азербайджанских железных дорог (ADY). Источник данных: <a href=\"https://ticket.ady.az/\">ticket.ady.az</a>. Расписание обновлено {d}. В выходные и праздничные дни действует расписание выходного дня. Справки ADY: 1822.",
   short="до {s}", and_="и"),
}

e = html.escape


def N(s, L):
    return NAMES_RU.get(s, s) if L == "ru" else s


def path_for(L, station=None):
    p = ("ru/" if L == "ru" else "") + (f"stansiya/{SLUG[station]}/" if station else "")
    return p


def href(root, L, station=None):
    p = path_for(L, station)
    return root + p + ("index.html" if PREVIEW else "")


def lines_of(sched, s):
    return [ln for ln in ("BPS", "BXS") if s in sched[f"{ln}_work_fromBaku"]["s"]]


def times_list(tb, s, L):
    S = tb["s"]
    i = S.index(s)
    tail = S[-1]
    out = []
    for r in sorted(tb["tr"], key=lambda r: r[i + 1] or "99"):
        t = r[i + 1]
        if not t:
            continue
        idx = [j for j, x in enumerate(r[1:]) if x]
        if idx[-1] <= i:
            continue
        end = S[idx[-1]]
        lab = f"<small>{e(TX[L]['short'].format(s=N(end, L)))}</small>" if end != tail else ""
        out.append(f"<li>{t}{lab}</li>")
    return out


def timetable(sched, s, L):
    X = TX[L]
    h = []
    for ln in lines_of(sched, s):
        for d in ("fromBaku", "toBaku"):
            S = sched[f"{ln}_work_{d}"]["s"]
            if s == S[-1]:
                continue
            a, b = (N("Bakı", L), N(FAR[ln], L)) if d == "fromBaku" else (N(FAR[ln], L), N("Bakı", L))
            h.append(f"<h3>{e(X['dir_h'].format(a=a, b=b))}</h3>")
            for dt, lab in (("work", X["work"]), ("nonwork", X["non"])):
                tl = times_list(sched[f"{ln}_{dt}_{d}"], s, L)
                h.append(f"<p>{e(lab)} · {len(tl)}</p><ul class=\"times\">{''.join(tl)}</ul>")
    return "\n".join(h)


def station_links(sched, root, L, cur=None):
    out = []
    for ln, title in (("BPS", TX[L]["bps"]), ("BXS", TX[L]["bxs"])):
        S = sched[f"{ln}_work_fromBaku"]["s"]
        links = "".join(
            f"<a href=\"{href(root, L, s)}\"{' aria-current=\"page\"' if s == cur else ''}>{e(N(s, L))}</a>" for s in S)
        out.append(f"<h3>{e(title)}</h3><div class=\"stlinks\">{links}</div>")
    return "\n".join(out)


def page(sched, L, station, root, ver, updated):
    X = TX[L]
    other = "az" if L == "ru" else "ru"
    if station:
        dirs = sorted({x for ln in lines_of(sched, station) for x in ("Bakı", FAR[ln]) if x != station}, key=lambda x: x != "Bakı")
        d = f" {X['and_']} ".join(N(x, L) for x in dirs)
        title, desc = X["st_title"].format(s=N(station, L), d=d), X["st_desc"].format(s=N(station, L), d=d)
        h2 = X["h_st"].format(s=N(station, L))
        body = f"<h2>{e(h2)}</h2>\n{timetable(sched, station, L)}\n<h2 style=\"margin-top:28px\">{X['stations']}</h2>\n{station_links(sched, root, L, station)}"
    else:
        title, desc = X["home_title"], X["home_desc"]
        body = f"<h2>{X['stations']}</h2><p>{e(X['intro'])}</p>\n{station_links(sched, root, L)}"
    canon = BASE + "/" + path_for(L, station)
    alt = {k: BASE + "/" + path_for(k, station) for k in ("az", "ru")}
    cfg = json.dumps({"lang": L, "station": station, "root": root}, ensure_ascii=False)
    return f"""<!DOCTYPE html>
<html lang="{L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{canon}">
<link rel="alternate" hreflang="az" href="{alt['az']}">
<link rel="alternate" hreflang="ru" href="{alt['ru']}">
<link rel="alternate" hreflang="x-default" href="{alt['az']}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{canon}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#ffffff">
<link rel="manifest" href="{root}manifest.webmanifest">
<link rel="icon" href="{root}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{root}icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{root}style.css?v={ver}">
</head>
<body>
<div class="wrap" id="app">
<header>
  <div class="top"><a class="brand" href="{href(root, L)}"><svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="3" width="18" height="21" rx="5" fill="currentColor"/><rect x="10" y="7" width="12" height="7" rx="2" fill="#fff"/><circle cx="11.5" cy="19" r="1.8" fill="#fff"/><circle cx="20.5" cy="19" r="1.8" fill="#fff"/><path d="M11 24 7.5 29M21 24l3.5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><h1>{X['site']}</h1></a><a class="lang" href="{href(root, other, station)}" hreflang="{other}" lang="{other}">{'RU' if L == 'az' else 'AZ'}</a></div>
  <div class="nowline"><span class="clock" id="clock">--:--</span><span class="sub" id="today">{e(X['tag'])}</span></div>
  <div class="seg sw region" role="group">
    <button data-region="abs">{X['r_abs']}</button><button class="arr" data-swap="region" aria-label="⇄">⇄</button><button data-region="dom">{X['r_dom']}</button>
  </div>
  <div class="seg sw lines" role="group" aria-label="{X['lines_h']}">
    <button data-line="BPS"><b>BPS</b><small>{e(X['bps_s'])}</small></button><button class="arr" data-swap="line" aria-label="⇄">⇄</button><button data-line="BXS"><b>BXS</b><small>{e(X['bxs_s'])}</small></button>
  </div>
</header>
<p class="dom" id="dom" hidden></p>
<div class="ctl">
  <div class="row dirs" role="group" id="dirs"></div>
  <div class="row days" role="group" id="days"></div>
</div>
<p class="notice" id="notice" hidden></p>
<div class="gridwrap" id="gridwrap"><div class="gscroll" id="gscroll"></div></div>
<section class="info" id="info"></section>
<section class="tt">
{body}
</section>
<footer>{X['foot'].format(d=updated)}</footer>
</div>
<script>const CFG={cfg};</script>
<script src="{root}data.js?v={ver}"></script>
<script src="{root}app.js?v={ver}"></script>
</body>
</html>
"""


def icons():
    from PIL import Image, ImageDraw
    for size in (192, 512):
        k = size / 512
        im = Image.new("RGB", (size, size), "#3a9ad9")
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([136 * k, 96 * k, 376 * k, 400 * k], radius=48 * k, fill="#ffffff")
        d.rounded_rectangle([168 * k, 136 * k, 344 * k, 236 * k], radius=16 * k, fill="#3a9ad9")
        d.rectangle([136 * k, 268 * k, 376 * k, 296 * k], fill="#e2332c")
        for cx in (196, 316):
            d.ellipse([(cx - 20) * k, (330 - 20) * k, (cx + 20) * k, (330 + 20) * k], fill="#3a9ad9")
        d.line([(196 * k, 400 * k), (150 * k, 456 * k)], fill="#ffffff", width=int(20 * k))
        d.line([(316 * k, 400 * k), (362 * k, 456 * k)], fill="#ffffff", width=int(20 * k))
        im.save(OUT / f"icon-{size}.png")
    (OUT / "icon.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#3a9ad9"/>'
        '<rect x="136" y="96" width="240" height="304" rx="48" fill="#fff"/><rect x="168" y="136" width="176" height="100" rx="16" fill="#3a9ad9"/>'
        '<rect x="136" y="268" width="240" height="28" fill="#e2332c"/><circle cx="196" cy="330" r="20" fill="#3a9ad9"/><circle cx="316" cy="330" r="20" fill="#3a9ad9"/>'
        '<path d="M196 400 150 456M316 400 362 456" stroke="#fff" stroke-width="20" stroke-linecap="round"/></svg>', "utf-8")


def main():
    sched = json.loads((DATA / "schedule.json").read_text("utf-8"))
    hol = json.loads((DATA / "holidays.json").read_text("utf-8"))["days"]
    status = json.loads((DATA / "status.json").read_text("utf-8")) if (DATA / "status.json").exists() else {}
    upd = status.get("changed_at") or status.get("checked_at") or datetime.date.today().isoformat()
    y, m, d = upd[:10].split("-")
    updated = f"{d}.{m}.{y}"

    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    ads = json.loads((DATA / "ads.json").read_text("utf-8")) if (DATA / "ads.json").exists() else {"active": False}
    notice = json.loads((DATA / "notice.json").read_text("utf-8")) if (DATA / "notice.json").exists() else {"active": False}
    data_js = ("const ADS=" + json.dumps(ads, ensure_ascii=False) + ";\nconst NOTICE=" + json.dumps(notice, ensure_ascii=False) + ";\nconst DATA=" + json.dumps(sched, ensure_ascii=False, separators=(",", ":")) + ";\nconst HOLIDAYS="
               + json.dumps(hol) + ";\nconst NAMES=" + json.dumps(NAMES_RU, ensure_ascii=False) + ";\n")
    (OUT / "data.js").write_text(data_js, "utf-8")
    for f in ("app.js", "style.css"):
        shutil.copy(SRC / f, OUT / f)
    ver = hashlib.md5((data_js + (SRC / "app.js").read_text("utf-8") + (SRC / "style.css").read_text("utf-8")).encode()).hexdigest()[:8]

    stations = list(dict.fromkeys(sched["BPS_work_fromBaku"]["s"] + sched["BXS_work_fromBaku"]["s"]))
    urls = []
    for L in ("az", "ru"):
        for s in [None] + stations:
            rel = path_for(L, s)
            depth = rel.count("/")
            root = "../" * depth if depth else "./"
            (OUT / rel).mkdir(parents=True, exist_ok=True)
            (OUT / rel / "index.html").write_text(page(sched, L, s, root, ver, updated), "utf-8")
            urls.append(BASE + "/" + rel)

    (OUT / "manifest.webmanifest").write_text(json.dumps({
        "name": "Qatarlar — elektrik qatarlarının cədvəli", "short_name": "Qatarlar",
        "start_url": "./", "scope": "./", "display": "standalone", "background_color": "#ffffff", "theme_color": "#ffffff",
        "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
                  {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]},
        ensure_ascii=False, indent=1), "utf-8")
    (OUT / "sw.js").write_text(
        f"// Offline rejim: son açılan səhifələr internet olmadan da görünür\nconst C='qatarlar-{ver}';\n"
        "self.addEventListener('install',e=>self.skipWaiting());\n"
        "self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));\n"
        "self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;\n"
        " e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)))});\n", "utf-8")
    (OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n", "utf-8")
    (OUT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"<url><loc>{u}</loc><lastmod>{upd[:10]}</lastmod></url>\n" for u in urls) + "</urlset>\n", "utf-8")
    (OUT / "404.html").write_text(
        f'<!DOCTYPE html><html lang="az"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        f'<title>Səhifə tapılmadı | Qatarlar</title><body style="font:17px system-ui;padding:40px;text-align:center">'
        f'<h1>Səhifə tapılmadı</h1><p><a href="/">Qatarlar ana səhifəsi</a> · <a href="/ru/">Главная страница</a></p></body></html>', "utf-8")
    icons()
    print(f"Hazırdır: {len(urls)} səhifə, versiya {ver}")


if __name__ == "__main__":
    main()
