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
NAMES_EN = {"Bakı": "Baku", "Keşlə": "Keshla", "Koroğlu": "Koroglu", "Bakıxanov": "Bakikhanov", "Sabunçu": "Sabunchu",
            "Zabrat 1": "Zabrat 1", "Zabrat 2": "Zabrat 2", "Məmmədli": "Mammadli", "Pirşağı": "Pirshagi",
            "Görədil": "Goradil", "Novxanı": "Novkhani", "Sumqayıt": "Sumgait", "Dərnəgül": "Darnagul",
            "Biləcəri": "Bilajari", "Xırdalan": "Khirdalan"}
# Ölkədaxili və beynəlxalq qatarların stansiyaları
NAMES_RU.update({"Gəncə": "Гянджа", "Qəbələ": "Габала", "Goran": "Горан", "Yevlax": "Евлах", "Ləki": "Лаки",
                 "Ağdaş": "Агдаш", "Tbilisi": "Тбилиси", "Ağstafa": "Агстафа", "Böyük Kəsik": "Беюк-Кесик",
                 "Qardabani": "Гардабани", "Balakən": "Балакен", "Qazax": "Газах", "Ağdam": "Агдам"})
NAMES_EN.update({"Gəncə": "Ganja", "Qəbələ": "Gabala", "Goran": "Goran", "Yevlax": "Yevlakh", "Ləki": "Laki",
                 "Ağdaş": "Agdash", "Tbilisi": "Tbilisi", "Ağstafa": "Aghstafa", "Böyük Kəsik": "Boyuk Kasik",
                 "Qardabani": "Gardabani", "Balakən": "Balakan", "Qazax": "Gazakh", "Ağdam": "Aghdam"})
NAMES = {"ru": NAMES_RU, "en": NAMES_EN}
ABS_ST = set(NAMES_EN) - {"Gəncə", "Qəbələ", "Goran", "Yevlax", "Ləki", "Ağdaş", "Tbilisi", "Ağstafa", "Böyük Kəsik", "Qardabani", "Balakən", "Qazax", "Ağdam"}


def load_inter_ady(path):
    """24.12.2026: ADY-nin rəsmi rayon/beynəlxalq cədvəli (data/intercity_ady.json).
    Stansiya adları: Abşeron stansiyaları əvvəlki kimi qalır, qalanlarında ADY-nin öz yazılışı (ru/en)."""
    d = json.loads(path.read_text("utf-8"))
    for s, o in d.get("names", {}).items():
        if s in ABS_ST:
            continue
        NAMES_RU[s] = o.get("ru", s)
        NAMES_EN[s] = o.get("en", s)
    return d


def ady_to_cards(d):
    """intercity_ady.json → köhnə kartlar quruluşu (JS olmayanda və axtarış sistemləri üçün statik səhifə)."""
    def mins(t):
        h, m = t.split(":")
        return int(h) * 60 + int(m)
    days_txt = {"daily": {"az": "hər gün", "ru": "ежедневно", "en": "daily"},
                "nonwork": {"az": "istirahət günləri", "ru": "выходные и праздники", "en": "weekends and holidays"},
                "work": {"az": "iş günləri", "ru": "будни", "en": "working days"}}
    groups = [{"title": {"az": "Ölkədaxili", "ru": "По стране", "en": "Domestic"}, "routes": []},
              {"title": {"az": "Beynəlxalq", "ru": "Международные", "en": "International"}, "routes": []}]
    for r in d["routes"]:
        trips = []
        for k in ("there", "back"):
            tb = r[k].get("work") or r[k].get("nonwork")
            if not tb:
                continue
            for tr in tb["tr"]:
                ts = tr[1:]
                ix = [i for i, x in enumerate(ts) if x]
                ms = [mins(ts[i]) for i in ix]
                cross = any(b2 < a2 for a2, b2 in zip(ms, ms[1:]))
                trips.append([tb["s"][ix[0]], ts[ix[0]], tb["s"][ix[-1]], ("+" if cross else "") + ts[ix[-1]]])
        stops = (r["there"].get("work") or r["there"].get("nonwork"))["s"]
        groups[1 if r.get("intl") else 0]["routes"].append(
            {"name": r["name"]["az"], "days": days_txt.get(r.get("days"), {}), "kind": {}, "trips": trips, "stops": stops})
    return {"updated": d["updated"], "groups": [g for g in groups if g["routes"]], "soon": []}
LANGS = ("az", "ru", "en")
SLUG = {"Bakı": "baki", "Keşlə": "kesle", "Koroğlu": "koroglu", "Bakıxanov": "bakixanov", "Sabunçu": "sabuncu",
        "Zabrat 1": "zabrat-1", "Zabrat 2": "zabrat-2", "Məmmədli": "memmedli", "Pirşağı": "pirsagi",
        "Görədil": "goredil", "Novxanı": "novxani", "Sumqayıt": "sumqayit", "Dərnəgül": "dernegul",
        "Biləcəri": "bileceri", "Xırdalan": "xirdalan"}
FAR = {"BPS": "Sumqayıt", "BXS": "Xırdalan"}
VIA = {"BPS": "Pirşağı", "BXS": "Xırdalan"}


def set_bxs_end(sched):
    """28.12.2026: ADY Xırdalan–Sumqayıt qatarlarını bərpa edir (Fəxrəddin müəllimin istəyi: xəttin adı "Bakı–Xırdalan–Sumqayıt").
    Xəttin sonu və adı cədvəldən götürülür: BXS cədvəli Xırdalanda bitirsə — "Bakı–Xırdalan", Sumqayıtda bitirsə — "Bakı–Xırdalan–Sumqayıt".
    Belə ki, data/schedule.json dəyişəndə ad da özü dəyişir."""
    far = sched["BXS_work_fromBaku"]["s"][-1]
    FAR["BXS"] = far
    if far == "Xırdalan":
        return
    for L in LANGS:
        b, x, f = N("Bakı", L), N("Xırdalan", L), N(far, L)
        TX[L]["bxs"] = f"{b}–{x}–{f}"
        TX[L]["home_desc"] = TX[L]["home_desc"].replace(f"{b} – {x}.", f"{b} – {x} – {f}.")

TX = {
 "az": dict(site="Qatarlar", tag="Elektrik qatarlarının hərəkət cədvəli",
   home_title="Elektrik qatarlarının cədvəli: Bakı, Sumqayıt, Xırdalan | Qatarlar",
   home_desc="Abşeron elektrik qatarlarının cədvəli: Bakı – Pirşağı – Sumqayıt və Bakı – Xırdalan. Növbəti qatar və neçə dəqiqə qaldığı, iş və qeyri-iş günləri.",
   st_title="{s}: elektrik qatarı cədvəli ({d}) | Qatarlar",
   st_desc="{s} stansiyasından elektrik qatarlarının cədvəli: {d} istiqamətləri, iş və qeyri-iş günləri. Növbəti qatar və neçə dəqiqə qaldığı.",
   h_st="{s} stansiyası: qatar cədvəli", dir_h="{a} → {b} istiqaməti", work="İş günləri (bazar ertəsi – cümə)",
   non="Qeyri-iş günləri (şənbə, bazar, bayramlar)", stations="Stansiyalar", lines_h="Xətlər", r_abs="<b>ABŞERON</b> üzrə", r_dom="<b>ÖLKƏDAXİLİ</b>", region_h="Bölgə",
   intro="Bakı ətrafı elektrik qatarlarının tam cədvəli. Stansiyanızı seçin: növbəti qatarı və neçə dəqiqə qaldığını görəcəksiniz.",
   bps="Bakı–Pirşağı–Sumqayıt", bxs="Bakı–Xırdalan", bps_s="Pirşağı xətti", bxs_s="Xırdalan xətti", other="Lang", langname="Русский",
   foot="Bu, Azərbaycan Dəmir Yollarının (ADY) rəsmi saytı deyil. Məlumat mənbəyi: <a href=\"https://ticket.ady.az/\">ticket.ady.az</a>. Cədvəl sonuncu dəfə {d} tarixində yenilənib. Bayram və istirahət günlərində qeyri-iş günü cədvəli tətbiq olunur. Dəqiq məlumat üçün ADY: 1822.",
   short="{s}-dək", and_="və",
   dom_title="Ölkədaxili qatarlar: {r} cədvəli | Qatarlar",
   dom_desc="Rayonlararası və beynəlxalq qatarların hərəkət cədvəli: {r}. Yola düşmə və çatma saatları, yolda olma müddəti, dayanacaqlar.",
   dom_h="Ölkədaxili və beynəlxalq qatarlar", dom_link="Ölkədaxili və beynəlxalq qatarlar: {r} →",
   dom_note="Cədvəl ADY-nin rəsmi elanlarına əsasən tərtib olunub, son yoxlama: {d}. Vaxtlar dəyişə bilər, yola çıxmazdan əvvəl biletdə yoxlayın. ≈ — təxmini çatma vaxtı.",
   arr="çatır", nextday="növbəti gün", stops_h="Dayanacaqlar", dur="yolda {h} saat {m} dəq", dur0="yolda {h} saat",
   soon="Tezliklə: {r}. Hələlik bu qatarların vaxtını ticket.ady.az, ADY Mobile tətbiqi və ya 1822 nömrəsi ilə öyrənin.",
   buy="Bilet al: ticket.ady.az"),
 "ru": dict(site="Qatarlar", tag="Расписание электричек Абшерона",
   home_title="Расписание электричек Баку: Сумгайыт (Сумгаит), Хырдалан | Qatarlar",
   home_desc="Расписание пригородных электричек Абшерона: Баку – Пиршаги – Сумгайыт и Баку – Хырдалан. Ближайший поезд и сколько минут осталось, будни и выходные.",
   st_title="{s}: расписание электричек ({d}) | Qatarlar",
   st_desc="Расписание электричек со станции {s}: направления {d}, будни и выходные. Ближайший поезд и сколько минут до него.",
   h_st="Станция {s}: расписание электричек", dir_h="Направление {a} → {b}", work="Будни (понедельник – пятница)",
   non="Выходные и праздники", stations="Станции", lines_h="Линии", r_abs="По <b>АБШЕРОНУ</b>", r_dom="<b>ПО СТРАНЕ</b>", region_h="Регион",
   intro="Полное расписание пригородных электричек Баку. Выберите станцию — увидите ближайший поезд и сколько минут до него осталось.",
   bps="Баку–Пиршаги–Сумгайыт", bxs="Баку–Хырдалан", bps_s="линия Пиршаги", bxs_s="линия Хырдалан", other="Язык", langname="Azərbaycanca",
   foot="Это не официальный сайт Азербайджанских железных дорог (ADY). Источник данных: <a href=\"https://ticket.ady.az/\">ticket.ady.az</a>. Расписание обновлено {d}. В выходные и праздничные дни действует расписание выходного дня. Справки ADY: 1822.",
   short="до {s}", and_="и",
   dom_title="Поезда по Азербайджану: расписание {r} | Qatarlar",
   dom_desc="Расписание междугородних и международных поездов: {r}. Время отправления и прибытия, время в пути, остановки.",
   dom_h="Поезда по стране и международные", dom_link="Поезда по стране и международные: {r} →",
   dom_note="Расписание составлено по официальным объявлениям ADY, последняя проверка: {d}. Время может измениться, проверьте его в билете перед поездкой. ≈ — примерное время прибытия.",
   arr="прибытие", nextday="на след. день", stops_h="Остановки", dur="в пути {h} ч {m} мин", dur0="в пути {h} ч",
   soon="Скоро: {r}. Пока время этих поездов можно узнать на ticket.ady.az, в приложении ADY Mobile или по номеру 1822.",
   buy="Купить билет: ticket.ady.az"),
 "en": dict(site="Qatarlar", tag="Suburban train timetable",
   home_title="Baku suburban train timetable: Sumgait, Khirdalan | Qatarlar",
   home_desc="Absheron suburban electric train timetable: Baku – Pirshagi – Sumgait and Baku – Khirdalan. Next train and minutes left, weekdays and weekends.",
   st_title="{s}: suburban train timetable ({d}) | Qatarlar",
   st_desc="Suburban train timetable from {s} station: directions {d}, weekdays and weekends. Next train and minutes left.",
   h_st="{s} station: train timetable", dir_h="Direction {a} → {b}", work="Weekdays (Monday – Friday)",
   non="Weekends and public holidays", stations="Stations", lines_h="Lines", r_abs="<b>ABSHERON</b><span class=\"opt\"> trains</span>", r_dom="<b>DOMESTIC</b><span class=\"opt\"> trains</span>", region_h="Region",
   intro="Full timetable of Baku suburban electric trains. Choose your station to see the next train and how many minutes are left.",
   bps="Baku–Pirshagi–Sumgait", bxs="Baku–Khirdalan", bps_s="Pirshagi line", bxs_s="Khirdalan line", other="Language", langname="English",
   foot="This is not the official website of Azerbaijan Railways (ADY). Data source: <a href=\"https://ticket.ady.az/\">ticket.ady.az</a>. Timetable last updated {d}. On weekends and public holidays the weekend timetable applies. ADY information: 1822.",
   short="to {s}", and_="and",
   dom_title="Azerbaijan intercity trains: {r} timetable | Qatarlar",
   dom_desc="Timetable of intercity and international trains: {r}. Departure and arrival times, journey time, stops.",
   dom_h="Domestic and international trains", dom_link="Domestic and international trains: {r} →",
   dom_note="Compiled from official ADY announcements, last checked {d}. Times may change, check your ticket before travelling. ≈ — approximate arrival time.",
   arr="arrives", nextday="next day", stops_h="Stops", dur="{h} h {m} min journey", dur0="{h} h journey",
   soon="Coming soon: {r}. For now, check these trains on ticket.ady.az, in the ADY Mobile app or by calling 1822.",
   buy="Buy tickets: ticket.ady.az"),
}

e = html.escape


def N(s, L):
    return NAMES[L].get(s, s) if L in NAMES else s


def path_for(L, station=None, dom=False):
    p = ("" if L == "az" else L + "/") + ("olkedaxili/" if dom else f"stansiya/{SLUG[station]}/" if station else "")
    return p


def href(root, L, station=None, dom=False):
    p = path_for(L, station, dom)
    return root + p + ("index.html" if PREVIEW else "")


# ---- Ölkədaxili və beynəlxalq qatarlar (data/intercity.json) ----
def rname(r, L):
    return " – ".join(N(x, L) for x in r.split(" – "))


def all_routes(inter, L):
    return ", ".join(rname(r["name"], L) for g in inter["groups"] for r in g["routes"])


def trip_dur(dep, arr, L):
    a = arr.lstrip("+≈")
    m = toM(a) - toM(dep) + (1440 if arr.startswith("+") or toM(a) < toM(dep) else 0)
    h, mm = divmod(m, 60)
    return TX[L]["dur"].format(h=h, m=mm) if mm else TX[L]["dur0"].format(h=h)


def toM(t):
    h, m = t.split(":")
    return int(h) * 60 + int(m)


def dom_html(inter, L):
    X = TX[L]
    loc = lambda o: o.get(L) or o.get("az", "")
    y, m, d = inter["updated"].split("-")
    h = [f"<h2>{e(X['dom_h'])}</h2>", f"<p class=\"domnote\">{e(X['dom_note'].format(d=f'{d}.{m}.{y}'))}</p>"]
    for g in inter["groups"]:
        h.append(f"<h3 class=\"grp\">{e(loc(g['title']))}</h3>")
        for r in g["routes"]:
            meta = " · ".join(x for x in (loc(r.get("days", {})), loc(r.get("kind", {}))) if x)
            trips = []
            for fr, dep, to, arr in r["trips"]:
                nd = f"<br><small>{e(X['nextday'])}</small>" if arr.startswith("+") else ""
                trips.append(f"<li><span class=\"tm\">{dep}</span><span class=\"info2\"><b>{e(N(fr, L))} → {e(N(to, L))}</b><br>{e(trip_dur(dep, arr, L))}</span>"
                             f"<span class=\"ar\">{e(X['arr'])}<br><b>{arr.lstrip('+')}</b>{nd}</span></li>")
            stops = ", ".join(e(N(s, L)) for s in r.get("stops", []))
            h.append(f"<article class=\"route\"><h3>{e(rname(r['name'], L))}</h3><p class=\"rmeta\">{e(meta)}</p>"
                     f"<ul class=\"trips\">{''.join(trips)}</ul>"
                     + (f"<p class=\"rstops\"><b>{e(X['stops_h'])}:</b> {stops}</p>" if stops else "") + "</article>")
    if inter.get("soon"):
        h.append(f"<p class=\"soon\">{e(X['soon'].format(r=', '.join(rname(x, L) for x in inter['soon'])))}</p>")
    h.append(f"<a class=\"buy\" href=\"https://ticket.ady.az/\" target=\"_blank\" rel=\"noopener\">{e(X['buy'])}</a>")
    return "\n".join(h)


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
            p = ["Bakı", FAR[ln]] if d == "fromBaku" else [FAR[ln], "Bakı"]
            # Hər iki xətt Sumqayıtda bitəndə (Bakı, Sumqayıt səhifələri) istiqamətlər eyni adlanmasın: "Bakı → Xırdalan → Sumqayıt"
            if FAR["BPS"] == FAR["BXS"] and len(lines_of(sched, s)) > 1:
                p.insert(1, VIA[ln])
            a, b = " → ".join(N(x, L) for x in p[:-1]), N(p[-1], L)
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


def page(sched, L, station, root, ver, updated, inter=None, dom=False):
    X = TX[L]
    langs = "".join(
        f"<a href=\"{href(root, k, station, dom)}\" hreflang=\"{k}\" lang=\"{k}\"{' aria-current=\"true\"' if k == L else ''}>{k.capitalize()}</a>"
        for k in LANGS)
    # 22.12.2026: ana səhifənin altındakı "Ölkədaxili və beynəlxalq qatarlar" keçidi götürüldü —
    # ölkədaxili bölmə yuxarıdakı ABŞERON ⇄ ÖLKƏDAXİLİ düyməsi ilə açılır, Google isə səhifəni sitemap-dən tapır
    domlink = ""
    if dom:
        rr = all_routes(inter, L)
        title, desc = X["dom_title"].format(r=rr), X["dom_desc"].format(r=rr)
        body = f"<h2>{X['stations']}</h2><p>{e(X['intro'])}</p>\n{station_links(sched, root, L)}"
    elif station:
        dirs = {x for ln in lines_of(sched, station) for x in ("Bakı", FAR[ln]) if x != station}
        if station == "Bakı":  # Bakı səhifəsinin başlığında Xırdalan qalsın (BXS Sumqayıtda bitəndə də)
            dirs.add("Xırdalan")
        dirs = sorted(dirs, key=lambda x: (x != "Bakı", x != "Sumqayıt", x))  # sabit sıra (əvvəl set sırası hər qurulmada dəyişə bilirdi)
        d = f" {X['and_']} ".join(N(x, L) for x in dirs)
        title, desc = X["st_title"].format(s=N(station, L), d=d), X["st_desc"].format(s=N(station, L), d=d)
        h2 = X["h_st"].format(s=N(station, L))
        body = f"<h2>{e(h2)}</h2>\n{timetable(sched, station, L)}\n<h2 style=\"margin-top:28px\">{X['stations']}</h2>\n{station_links(sched, root, L, station)}"
    else:
        title, desc = X["home_title"], X["home_desc"]
        body = f"{domlink}<h2>{X['stations']}</h2><p>{e(X['intro'])}</p>\n{station_links(sched, root, L)}"
    canon = BASE + "/" + path_for(L, station, dom)
    alt = {k: BASE + "/" + path_for(k, station, dom) for k in LANGS}
    cfg = json.dumps({"lang": L, "station": station, "root": root, "region": "dom" if dom else "abs"}, ensure_ascii=False)
    domblock = (f"<div class=\"dom\" id=\"dom\"{'' if dom else ' hidden'}>\n<div class=\"domapp\" id=\"domapp\"></div><div id=\"domstatic\">{dom_html(inter, L)}</div>\n</div>"
                if inter else "<div class=\"dom\" id=\"dom\" hidden></div>")
    return f"""<!DOCTYPE html>
<html lang="{L}" translate="no">
<head>
<meta charset="utf-8">
<!-- Brauzerin avtomatik tərcüməsi söndürülüb: sayt özü 3 dildədir, maşın tərcüməsi stansiya adlarını təhrif edir (Хырдалан → Хирдалан) -->
<meta name="google" content="notranslate">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{canon}">
<link rel="alternate" hreflang="az" href="{alt['az']}">
<link rel="alternate" hreflang="ru" href="{alt['ru']}">
<link rel="alternate" hreflang="en" href="{alt['en']}">
<link rel="alternate" hreflang="x-default" href="{alt['az']}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{canon}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#ffffff">
<link rel="manifest" href="{root}manifest.webmanifest">
<link rel="icon" href="{root}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{root}icon-192.png">
<link rel="preload" href="{root}fonts/inter-400-lat.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="{root}fonts/inter-tight-800-lat.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="{root}style.css?v={ver}">
</head>
<body>
<div class="wrap" id="app">
<header>
  <div class="top"><a class="brand" href="{href(root, L)}"><svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="3" width="18" height="21" rx="5" fill="currentColor"/><rect x="10" y="7" width="12" height="7" rx="2" fill="#fff"/><circle cx="11.5" cy="19" r="1.8" fill="#fff"/><circle cx="20.5" cy="19" r="1.8" fill="#fff"/><path d="M11 24 7.5 29M21 24l3.5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><h1 class="vh">{X['site']}</h1></a><span class="clock" id="clock">--:--</span><span class="date" id="date"></span><nav class="langs" aria-label="{X['other']}">{langs}</nav>
  <div class="nowline"><span class="sub" id="today">{e(X['tag'])}</span></div></div>
  <div class="regionrow"><button class="regbtn" id="regbtn" data-swap="region" type="button" aria-label="{X['region_h']}"><span data-r="abs">{X['r_abs']}</span><span class="rarr" aria-hidden="true">⇄</span><span data-r="dom">{X['r_dom']}</span></button></div>
</header>
{domblock}
<div class="ctl">
  <div class="dgrid" role="group" id="dirs" aria-label="{X['lines_h']}"></div>
</div>
<p class="notice" id="notice" hidden></p>
<div class="gridwrap" id="gridwrap"><div class="gscroll" id="gscroll"></div></div>
<section class="info" id="info"></section>
<!-- 22.12.2026: səhifənin altındakı "Stansiyalar" hissəsi götürüldü; yerinə mənim stansiyamın qatar siyahısı göstərilir.
     "ADY-nin rəsmi saytı deyil" altlığı hüquqi səbəbdən saxlanılır — silməyin. -->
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
        im = Image.new("RGB", (size, size), "#222222")
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([136 * k, 96 * k, 376 * k, 400 * k], radius=48 * k, fill="#ffffff")
        d.rounded_rectangle([168 * k, 136 * k, 344 * k, 236 * k], radius=16 * k, fill="#222222")
        d.rectangle([136 * k, 268 * k, 376 * k, 296 * k], fill="#1d7a3a")
        for cx in (196, 316):
            d.ellipse([(cx - 20) * k, (330 - 20) * k, (cx + 20) * k, (330 + 20) * k], fill="#222222")
        d.line([(196 * k, 400 * k), (150 * k, 456 * k)], fill="#ffffff", width=int(20 * k))
        d.line([(316 * k, 400 * k), (362 * k, 456 * k)], fill="#ffffff", width=int(20 * k))
        im.save(OUT / f"icon-{size}.png")
    (OUT / "icon.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#222222"/>'
        '<rect x="136" y="96" width="240" height="304" rx="48" fill="#fff"/><rect x="168" y="136" width="176" height="100" rx="16" fill="#222222"/>'
        '<rect x="136" y="268" width="240" height="28" fill="#1d7a3a"/><circle cx="196" cy="330" r="20" fill="#222222"/><circle cx="316" cy="330" r="20" fill="#222222"/>'
        '<path d="M196 400 150 456M316 400 362 456" stroke="#fff" stroke-width="20" stroke-linecap="round"/></svg>', "utf-8")


def main():
    sched = json.loads((DATA / "schedule.json").read_text("utf-8"))
    set_bxs_end(sched)
    hol =json.loads((DATA / "holidays.json").read_text("utf-8"))["days"]
    status = json.loads((DATA / "status.json").read_text("utf-8")) if (DATA / "status.json").exists() else {}
    # 02.01.2027: "Cədvəl sonuncu dəfə … yenilənib" tarixi özü dəyişir — schedule.json-un içi dəyişəndə (kim dəyişsə də: gecə yoxlaması, PDF, əl ilə)
    sig = hashlib.md5(json.dumps(json.loads((DATA / "schedule.json").read_text("utf-8")), ensure_ascii=False, sort_keys=True).encode()).hexdigest()
    if status.get("schedule_sig") != sig:
        if status.get("schedule_sig"):
            status["changed_at"] = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=4))).isoformat(timespec="seconds")
        status["schedule_sig"] = sig
        (DATA / "status.json").write_text(json.dumps(status, ensure_ascii=False, indent=1), "utf-8")
    upd = status.get("changed_at") or status.get("checked_at") or datetime.date.today().isoformat()
    y, m, d = upd[:10].split("-")
    updated = f"{d}.{m}.{y}"

    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    ads = json.loads((DATA / "ads.json").read_text("utf-8")) if (DATA / "ads.json").exists() else {"active": False}
    notice = json.loads((DATA / "notice.json").read_text("utf-8")) if (DATA / "notice.json").exists() else {"active": False}
    survey = json.loads((DATA / "survey.json").read_text("utf-8")) if (DATA / "survey.json").exists() else {"active": False}  # sorğu (reklam zolağında)
    survey.pop("_qeyd", None)
    inter_ady = load_inter_ady(DATA / "intercity_ady.json") if (DATA / "intercity_ady.json").exists() else None
    data_js = ("const ADS=" + json.dumps(ads, ensure_ascii=False) + ";\nconst SURVEY=" + json.dumps(survey, ensure_ascii=False) + ";\nconst NOTICE=" + json.dumps(notice, ensure_ascii=False) + ";\nconst DATA=" + json.dumps(sched, ensure_ascii=False, separators=(",", ":")) + ";\nconst HOLIDAYS="
               + json.dumps(hol) + ";\nconst NAMES=" + json.dumps(NAMES, ensure_ascii=False) + ";\n"
               + ("const INTER=" + json.dumps(inter_ady, ensure_ascii=False, separators=(",", ":")) + ";\n" if inter_ady else ""))
    (OUT / "data.js").write_text(data_js, "utf-8")
    for f in ("app.js", "style.css"):
        shutil.copy(SRC / f, OUT / f)
    # Şriftlər saytın özündədir (Google Fonts yox) — bax scripts/make_fonts.py
    if (SRC / "fonts").is_dir():
        shutil.copytree(SRC / "fonts", OUT / "fonts")
    # Brauzer keşi: versiyalı fayllar (app.js?v=..., data.js?v=..., style.css?v=...) və şriftlər 1 il saxlanılır —
    # yenilənəndə ünvandakı ?v= dəyişir, ona görə köhnə fayl göstərilmir. Şrift faylını dəyişsəniz, adını da dəyişin.
    # Reklam şəkilləri 1 gün saxlanılır. HTML səhifələr hər dəfə yoxlanılır (cədvəl həmişə təzə olsun).
    (OUT / "_headers").write_text(
        "/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n"
        "/app.js\n  Cache-Control: public, max-age=31536000, immutable\n"
        "/data.js\n  Cache-Control: public, max-age=31536000, immutable\n"
        "/style.css\n  Cache-Control: public, max-age=31536000, immutable\n"
        "/ads/*\n  Cache-Control: public, max-age=86400\n", "utf-8")
    if (DATA / "ads").is_dir():  # reklam şəkilləri
        shutil.copytree(DATA / "ads", OUT / "ads")
    inter_txt = (DATA / "intercity.json").read_text("utf-8") if (DATA / "intercity.json").exists() else ""
    if (DATA / "intercity_ady.json").exists():
        inter_txt = (DATA / "intercity_ady.json").read_text("utf-8")
    ver = hashlib.md5((data_js + inter_txt + (SRC / "app.js").read_text("utf-8") + (SRC / "style.css").read_text("utf-8")).encode()).hexdigest()[:8]

    inter = json.loads((DATA / "intercity.json").read_text("utf-8")) if (DATA / "intercity.json").exists() else None
    if inter_ady:
        inter = ady_to_cards(inter_ady)
    stations = list(dict.fromkeys(sched["BPS_work_fromBaku"]["s"] + sched["BXS_work_fromBaku"]["s"]))
    urls = []
    for L in LANGS:
        for s, dom in [(None, False)] + [(x, False) for x in stations] + ([(None, True)] if inter else []):
            rel = path_for(L, s, dom)
            depth = rel.count("/")
            root = "../" * depth if depth else "./"
            (OUT / rel).mkdir(parents=True, exist_ok=True)
            (OUT / rel / "index.html").write_text(page(sched, L, s, root, ver, updated, inter, dom), "utf-8")
            urls.append(BASE + "/" + rel)

    (OUT / "manifest.webmanifest").write_text(json.dumps({
        "name": "Qatarlar — elektrik qatarlarının cədvəli", "short_name": "Qatarlar",
        "start_url": "./", "scope": "./", "display": "standalone", "background_color": "#ffffff", "theme_color": "#ffffff",
        "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
                  {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]},
        ensure_ascii=False, indent=1), "utf-8")
    # Service worker: 1) offline rejim — son açılan səhifələr internet olmadan da görünür;
    # 2) sürət — versiyalı fayllar, şriftlər və reklam şəkilləri telefonun yaddaşından dərhal götürülür;
    # 3) səhifənin özü internetdən alınır, internet 3 saniyədən çox ləngisə, yaddaşdakı nüsxə göstərilir.
    (OUT / "sw.js").write_text(
        f"// Qatarlar service worker\nconst C='qatarlar-{ver}';\n"
        "self.addEventListener('install',e=>self.skipWaiting());\n"
        "self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));\n"
        "const put=(r,res)=>{if(res&&res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res};\n"
        "self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;\n"
        " if(u.search.includes('v=')||/\\/(fonts|ads)\\/|icon/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))));return}\n"
        " if(r.mode==='navigate'){e.respondWith(new Promise(ok=>{let done=false;const fin=x=>{if(!done&&x){done=true;ok(x)}};\n"
        "  const t=setTimeout(()=>caches.match(r).then(fin),3000);\n"
        "  fetch(r).then(res=>{clearTimeout(t);fin(put(r,res))}).catch(()=>caches.match(r).then(m=>{clearTimeout(t);fin(m||Response.error())}))}));return}\n"
        " e.respondWith(fetch(r).then(res=>put(r,res)).catch(()=>caches.match(r)))});\n", "utf-8")
    (OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n", "utf-8")
    (OUT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"<url><loc>{u}</loc><lastmod>{upd[:10]}</lastmod></url>\n" for u in urls) + "</urlset>\n", "utf-8")
    (OUT / "404.html").write_text(
        f'<!DOCTYPE html><html lang="az"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        f'<title>Səhifə tapılmadı | Qatarlar</title><body style="font:17px system-ui;padding:40px;text-align:center">'
        f'<h1>Səhifə tapılmadı</h1><p><a href="/">Qatarlar ana səhifəsi</a> · <a href="/ru/">Главная страница</a> · <a href="/en/">Home page</a></p></body></html>', "utf-8")
    icons()
    print(f"Hazırdır: {len(urls)} səhifə, versiya {ver}")


if __name__ == "__main__":
    main()
