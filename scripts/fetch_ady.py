#!/usr/bin/env python3
"""ADY saytından (ticket.ady.az) Abşeron elektrik qatarlarının cədvəlini götürür.

İşə salma:
  python scripts/fetch_ady.py                 # internetdən götürür
  python scripts/fetch_ady.py --from-files F1 F2 ...   # yadda saxlanmış səhifələrdən (yoxlama üçün)

Nəticə: data/schedule.json və data/status.json.
Yeni cədvəl şübhəli görünsə (az qatar, səhv format), köhnə cədvəl saxlanılır.
"""
import json, re, sys, time, datetime, urllib.request, urllib.error
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
UA = "qatarlar.az schedule checker (+https://qatarlar.az)"

# ADY saytındakı ünvanlar: xətt + istiqamət, iş günü / qeyri-iş günü
ROADS = {
    ("BPS", "fromBaku"): "bps_carriage_table",
    ("BPS", "toBaku"): "spb_carriage_table",
    ("BXS", "fromBaku"): "bxs_carriage_table",
    ("BXS", "toBaku"): "sxb_carriage",
}
DAYS = {"work": "work_days", "nonwork": "holidays"}
MIN_TRAINS = 5
STALE_HOURS = 48  # bu qədər saat uğurlu yoxlama olmasa, iş "xəta" ilə bitir (GitHub e-poçt göndərir)


class TableParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows, self.cur, self.cell = [], None, None

    def handle_starttag(self, tag, attrs):
        if tag == "tr":
            self.cur = []
        elif tag in ("td", "th") and self.cur is not None:
            self.cell = ""

    def handle_endtag(self, tag):
        if tag in ("td", "th") and self.cell is not None:
            self.cur.append(" ".join(self.cell.split()))
            self.cell = None
        elif tag == "tr" and self.cur is not None:
            self.rows.append(self.cur)
            self.cur = None

    def handle_data(self, data):
        if self.cell is not None:
            self.cell += data


def parse(html):
    """HTML-dən cədvəli çıxarır: {'s': [stansiyalar], 'tr': [[nömrə, vaxt...]]}"""
    p = TableParser()
    p.feed(html)
    hdr_i = next((i for i, r in enumerate(p.rows) if any("Qatar" in c for c in r) and len(r) >= 4), None)
    if hdr_i is None:
        raise ValueError("cədvəl başlığı tapılmadı")
    hdr = p.rows[hdr_i]
    start = next(i for i, c in enumerate(hdr) if "Qatar" in c) + 1
    stations = hdr[start:]
    trains = []
    for r in p.rows[hdr_i + 1:]:
        if not r or not r[0].strip().startswith("№"):
            continue
        no = r[0].replace("№", "").strip()
        times = []
        for c in r[1:1 + len(stations)]:
            m = re.search(r"(\d{1,2}):(\d{2})", c)
            times.append(f"{int(m.group(1)):02d}:{m.group(2)}" if m else "")
        times += [""] * (len(stations) - len(times))
        trains.append([no] + times)
    keep = [i for i in range(len(stations)) if any(t[i + 1] for t in trains)]
    return {"s": [stations[i] for i in keep], "tr": [[t[0]] + [t[i + 1] for i in keep] for t in trains]}


def detect(html):
    """Yadda saxlanmış səhifədə hansı xətt / gün / istiqamət olduğunu tapır."""
    day = re.search(r"day_changer active[^>]*>([^<]+)<", html).group(1).strip()
    d = re.search(r"directionbtn active[^>]*>([^<]+)<", html).group(1).strip()
    t = parse(html)
    line = "BPS" if "Pirşağı" in t["s"] else "BXS"
    return f"{line}_{'work' if day == 'İş günü' else 'nonwork'}_{'fromBaku' if d == 'BAKIDAN' else 'toBaku'}", t


def check(t):
    if len(t["tr"]) < MIN_TRAINS:
        raise ValueError(f"çox az qatar: {len(t['tr'])}")
    for r in t["tr"]:
        if not any(r[1:]):
            raise ValueError(f"qatar {r[0]}: vaxt yoxdur")
        v = [x for x in r[1:] if x]
        if v != sorted(v):
            raise ValueError(f"qatar {r[0]}: vaxtlar ardıcıl deyil")
    return t


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "az"})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read().decode("utf-8", "replace")


def load(name, default):
    f = DATA / name
    return json.loads(f.read_text("utf-8")) if f.exists() else default


def main():
    DATA.mkdir(exist_ok=True)
    old = load("schedule.json", {})
    status = load("status.json", {})
    new, errors = dict(old), []
    now = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0)

    if "--from-files" in sys.argv:
        for f in sys.argv[sys.argv.index("--from-files") + 1:]:
            if f.lower().endswith(".pdf"):  # ADY-nin "Yeni hərəkət cədvəli" PDF faylı
                sys.path.insert(0, str(Path(__file__).resolve().parent))
                from ady_pdf import parse_pdf
                try:
                    for key, t in parse_pdf(f).items():
                        try:
                            new[key] = check(t)
                        except Exception as e:
                            errors.append(f"{key}: {e}")
                except Exception as e:
                    errors.append(f"{f}: {e}")
                continue
            raw = Path(f).read_bytes()
            if raw.lstrip()[:1] == b"{":  # "ADY cədvəli" düyməsinin yığdığı fayl: 8 səhifə bir yerdə
                bundle = json.loads(raw.decode("utf-8"))
                valid = {f"{l}_{d}_{r}" for (l, r) in ROADS for d in DAYS}
                for key, html in bundle.items():
                    if key not in valid:
                        continue
                    try:
                        t = check(parse(html))
                        if ("Pirşağı" in t["s"]) != key.startswith("BPS"):
                            raise ValueError("xətt uyğun gəlmir")
                        new[key] = t
                    except Exception as e:
                        errors.append(f"{key}: {e}")
                continue
            i = raw.find(b"<!DOCTYPE")
            j = raw.find(b"------MultipartBoundary", i)
            key, t = detect(raw[i:j if j > 0 else None].decode("utf-8", "replace"))
            new[key] = check(t)
    else:
        for (line, direction), road in ROADS.items():
            for dkey, dval in DAYS.items():
                key = f"{line}_{dkey}_{direction}"
                url = f"https://ticket.ady.az/?days_type={dval}&road_type={road}&v=2"
                try:
                    new[key] = check(parse(fetch(url)))
                except Exception as e:  # sayt cavab vermədi, ya da quruluşu dəyişdi
                    errors.append(f"{key}: {e}")
                time.sleep(2)

    changed = [k for k in new if new.get(k) != old.get(k)]
    if changed:
        (DATA / "schedule.json").write_text(json.dumps(new, ensure_ascii=False, indent=1), "utf-8")
        status["changed_at"] = now.isoformat()
        status["changed"] = changed
    before = json.dumps(status, sort_keys=True)
    # Uğurlu yoxlama tarixi gündə bir dəfə yazılır ki, hər 30 dəqiqədən bir lazımsız dəyişiklik olmasın
    if len(errors) < len(ROADS) * len(DAYS) and (changed or status.get("checked_day") != now.date().isoformat()):
        status["checked_at"] = now.isoformat()
        status["checked_day"] = now.date().isoformat()
    status["errors"] = errors
    if json.dumps(status, sort_keys=True) != before:
        (DATA / "status.json").write_text(json.dumps(status, ensure_ascii=False, indent=1), "utf-8")

    print("Dəyişən cədvəllər:", changed or "yoxdur")
    for e in errors:
        print("XƏTA:", e)
    last = status.get("checked_at")
    if last and now - datetime.datetime.fromisoformat(last) > datetime.timedelta(hours=STALE_HOURS):
        sys.exit(f"{STALE_HOURS} saatdır ADY saytından cədvəl götürmək alınmır")


if __name__ == "__main__":
    main()
