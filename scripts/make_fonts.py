# Şriftləri saytın özünə köçürmək üçün (bir dəfə işlədilir, nəticə site_src/fonts/ qovluğunda saxlanılır).
# Əvvəl şriftlər Google Fonts-dan yüklənirdi: brauzer 2 kənar serverə qoşulmalı idi və bu bitənə qədər səhifə görünmürdü.
# İndi Inter şriftinin (SIL Open Font License 1.1, sərbəst istifadə olunur) lazım olan hərfləri saytın öz faylları kimi gedir.
#   Inter          → mətn
#   "Inter Tight"  → saatlar və iri yazılar (Inter Display faylından)
# Hər çəki üçün 2 fayl: lat (latın + Azərbaycan hərfləri, oxlar, №) və cyr (rus hərfləri — yalnız rus səhifəsində yüklənir).
# İşlətmək: python3 scripts/make_fonts.py /usr/share/fonts/opentype/inter
import sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else "/usr/share/fonts/opentype/inter")
OUT = Path(__file__).resolve().parent.parent / "site_src" / "fonts"
OUT.mkdir(parents=True, exist_ok=True)

RANGES = {
    "lat": "U+0000-00FF,U+011E-011F,U+0130-0131,U+015E-015F,U+018F,U+0259,U+2010-2027,U+2030-203A,U+20AC,U+20BC,U+2116,U+2122,U+2190-2195,U+21C4,U+21C6,U+2212",  # latın + Azərbaycan hərfləri (Ğğ İı Şş Əə), oxlar, №
    "cyr": "U+0400-045F,U+0490-0491,U+04B0-04B1",
}
FILES = {  # (CSS ailə adı, çəki) → mənbə fayl
    ("inter", 400): "Inter-Regular.otf", ("inter", 600): "Inter-SemiBold.otf",
    ("inter", 700): "Inter-Bold.otf", ("inter", 800): "Inter-ExtraBold.otf",
    ("inter-tight", 400): "InterDisplay-Regular.otf", ("inter-tight", 600): "InterDisplay-SemiBold.otf",
    ("inter-tight", 700): "InterDisplay-Bold.otf", ("inter-tight", 800): "InterDisplay-ExtraBold.otf",
}


def codepoints(spec):
    cps = []
    for part in spec.split(","):
        a, _, b = part.replace("U+", "").partition("-")
        cps += range(int(a, 16), int(b or a, 16) + 1)
    return cps


for (fam, w), fn in FILES.items():
    for sub, spec in RANGES.items():
        opt = subset.Options()
        opt.flavor = "woff"          # woff2 üçün brotli lazımdır; woff bütün brauzerlərdə işləyir
        opt.hinting = False
        opt.desubroutinize = True
        opt.layout_features = ["kern", "liga", "calt", "tnum", "case", "locl"]  # tnum — saatlarda rəqəmlər eyni enli
        opt.name_IDs = [0, 1, 2, 3, 4, 5, 6]
        opt.notdef_outline = True
        font = TTFont(SRC / fn)
        s = subset.Subsetter(opt)
        s.populate(unicodes=codepoints(spec))
        s.subset(font)
        out = OUT / f"{fam}-{w}-{sub}.woff"
        font.flavor = "woff"
        font.save(out)
        print(out.name, out.stat().st_size)
