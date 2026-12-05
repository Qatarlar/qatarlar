"""ADY-nin PDF cədvəlini oxuyur (ticket.ady.az → Yeni hərəkət cədvəli)."""
import re
from functools import cmp_to_key

ST = {
    "BPS_fromBaku": ["Bakı", "Keşlə", "Koroğlu", "Bakıxanov", "Sabunçu", "Zabrat 1", "Zabrat 2", "Məmmədli", "Pirşağı", "Görədil", "Novxanı", "Sumqayıt"],
    "BXS_fromBaku": ["Bakı", "Dərnəgül", "Biləcəri", "Xırdalan"],
}
ST["BPS_toBaku"] = ST["BPS_fromBaku"][::-1]
ST["BXS_toBaku"] = ST["BXS_fromBaku"][::-1]
LABEL = {"BAKI": "Bakı", "KEŞLƏ": "Keşlə", "KOROĞLU": "Koroğlu", "BAKIXANOV": "Bakıxanov", "SABUNÇU": "Sabunçu",
         "ZABRAT-1": "Zabrat 1", "ZABRAT-2": "Zabrat 2", "MƏMMƏDLİ": "Məmmədli", "PİRŞAĞI": "Pirşağı",
         "GÖRƏDİL": "Görədil", "NOVXANI": "Novxanı", "SUMQAYIT": "Sumqayıt", "XIRDALAN": "Xırdalan",
         "BİLƏCƏRİ": "Biləcəri", "DƏRNƏGÜL": "Dərnəgül"}
TIMES = re.compile(r"(\d{1,2}):(\d{2})")


def _order(a, b):
    """Qatarlar ortaq stansiyadakı vaxta görə düzülür (yolun ortasından başlayanlar da düzgün yerə düşür)."""
    for x, y in zip(a[1:], b[1:]):
        if x and y and x != y:
            return -1 if x < y else 1
    fa, fb = min((x for x in a[1:] if x), default="99"), min((x for x in b[1:] if x), default="99")
    return (fa > fb) - (fa < fb)


def parse_pdf(path):
    import pdfplumber
    out = {}
    with pdfplumber.open(path) as pdf:
        for pg in pdf.pages:
            ws = pg.extract_words()
            title = " ".join(w["text"] for w in ws if w["top"] < 200)
            if "İŞ GÜNLƏRİNDƏ" in title:
                day = "work"
            elif "ŞƏNBƏ" in title or "BAZAR" in title:
                day = "nonwork"
            else:
                continue
            heads = sorted((w for w in ws if re.fullmatch(r"№\d{4}", w["text"])), key=lambda w: w["top"])
            # cədvəllər: başlıq sətirlərinə görə qruplaşdırılır
            tables = []
            for h in heads:
                if tables and abs(tables[-1][0]["top"] - h["top"]) < 15:
                    tables[-1].append(h)
                else:
                    tables.append([h])
            tables = [sorted(t, key=lambda w: w["x0"]) for t in tables]
            tops = [t[0]["top"] for t in tables] + [pg.height]
            for ti, hs in enumerate(tables):
                nums = [h["text"][1:] for h in hs]
                line = "BXS" if nums[0].startswith("60") else "BPS"
                dirs = {"fromBaku" if int(n) % 2 else "toBaku" for n in nums}
                if len(dirs) != 1:
                    raise ValueError(f"{line}: istiqamət qarışıqdır")
                d = dirs.pop()
                stations = ST[f"{line}_{d}"]
                y0, y1 = tops[ti] + 12, tops[ti + 1] - 5
                xs = [(h["x0"] + h["x1"]) / 2 for h in hs]
                left = min(h["x0"] for h in hs) - 5
                cells = {}  # (sütun) -> [(y, söz)]
                for w in ws:
                    if not (y0 < w["top"] < y1) or w["x1"] < left:
                        continue
                    cx = (w["x0"] + w["x1"]) / 2
                    ci = min(range(len(xs)), key=lambda i: abs(xs[i] - cx))
                    if abs(xs[ci] - cx) > 30:
                        continue
                    cells.setdefault(ci, []).append(w)
                # hər sütunda sözləri sətirlərə yığırıq (bəzi xanalarda hərflər aralı yazılıb: "0 8 :4 7")
                def lines_of(ci):
                    ls = []
                    for w in sorted(cells.get(ci, []), key=lambda w: (round(w["top"]), w["x0"])):
                        if ls and abs(ls[-1][0] - w["top"]) < 2.5:
                            ls[-1][1].append(w["text"])
                        else:
                            ls.append((w["top"], [w["text"]]))
                    return [(y, "".join(t)) for y, t in ls]
                def marks(ci):
                    return [(y, t) for y, t in lines_of(ci) if TIMES.search(t) or t in ("-", "–")]
                full = max(cells, key=lambda ci: len(marks(ci)))
                rows = sorted(y for y, _ in marks(full))
                if len(rows) != len(stations):
                    raise ValueError(f"{line}_{day}_{d}: {len(rows)} sətir tapıldı, {len(stations)} gözlənilirdi")
                trains = []
                for ci, no in enumerate(nums):
                    times = [""] * len(stations)
                    ls = lines_of(ci)
                    for k, (y, txt) in enumerate(ls):
                        m = TIMES.search(txt)
                        if not m:
                            continue
                        t = f"{int(m.group(1)):02d}:{m.group(2)}"
                        ri = min(range(len(rows)), key=lambda i: abs(rows[i] - y))
                        # xanada stansiya adı yazılıbsa ("ZABRAT-2 ST. ÇATMA VAXTI"), vaxt o stansiyaya aiddir
                        for py, ptxt in ls[max(0, k - 3):k]:
                            if y - py < 25:
                                lab = next((LABEL[key] for key in sorted(LABEL, key=len, reverse=True) if ptxt.upper().startswith(key)), None)
                                if lab in stations:
                                    ri = stations.index(lab)
                                    break
                        if times[ri] and times[ri] != t:
                            raise ValueError(f"№{no}: {stations[ri]} üçün iki vaxt ({times[ri]}, {t})")
                        times[ri] = t
                    trains.append([no] + times)
                trains.sort(key=cmp_to_key(_order))
                out[f"{line}_{day}_{d}"] = {"s": stations, "tr": trains}
    return out
