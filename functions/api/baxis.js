// Giriş sayı (Cloudflare Pages Function). Ünvan: /api/baxis?k=AÇAR — yalnız açarı bilən görür (sorğunun nəticəsi ilə eyni açar, burada yalnız SHA-256 izi var).
// Rəqəmlər Cloudflare Web Analytics-dən oxunur. Bunun üçün Pages → qatarlar → Settings → Variables and Secrets-də CF_TOKEN adlı gizli açar olmalıdır
// (icazə: Account → Account Analytics → Read; heç nəyi dəyişə bilmir). Açar heç vaxt koda və ya səhifəyə yazılmır.
const KEY_HASH = "976b14672297952af49ac6d17d321e31884a76e3bfd8612c51a666f072ba8643";
const ACC = "fbf230335b6f94f20c603645cc7e0e37", SITE = "384d819881e142e284356efdfe32cb59";
const DAY = 864e5, TZ = 4 * 36e5;
const HEAD = { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Referrer-Policy": "no-referrer" };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ST = { baki: "Bakı", kesle: "Keşlə", koroglu: "Koroğlu", bakixanov: "Bakıxanov", sabuncu: "Sabunçu", "zabrat-1": "Zabrat 1", "zabrat-2": "Zabrat 2", memmedli: "Məmmədli", pirsagi: "Pirşağı", goredil: "Görədil", novxani: "Novxanı", sumqayit: "Sumqayıt", dernegul: "Dərnəgül", bileceri: "Biləcəri", xirdalan: "Xırdalan" };
const page = (p) => {
  const l = p.startsWith("/ru/") || p === "/ru" ? " (rusca)" : p.startsWith("/en/") || p === "/en" ? " (ingiliscə)" : "";
  const s = p.replace(/^\/(ru|en)(?=\/|$)/, "").split("/").filter(Boolean);
  return (!s.length ? "Ana səhifə" : ST[s[1]] ? "Stansiya: " + ST[s[1]] : s[0] === "olkedaxili" ? "Ölkədaxili" : "/" + s.join("/")) + l;
};
const from = (h) => (!h ? "Birbaşa (ünvan, link, WhatsApp)" : /google/.test(h) ? "Google" : /yandex|^ya\.ru/.test(h) ? "Yandex" : /bing/.test(h) ? "Bing" : /instagram/.test(h) ? "Instagram" : /facebook|^fb\./.test(h) ? "Facebook" : /tiktok/.test(h) ? "TikTok" : h);
const merge = (rows, key, name) => {
  const m = new Map();
  for (const r of rows || []) { const n = name(r.dimensions[key]); m.set(n, (m.get(n) || 0) + r.sum.visits); }
  return [...m].filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 6);
};

export async function onRequestGet({ request, env }) {
  const u = new URL(request.url), k = u.searchParams.get("k") || "";
  const h = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(k)))].map((x) => x.toString(16).padStart(2, "0")).join("");
  if (h !== KEY_HASH) return new Response('{"error":"key"}', { status: 403, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
  const now = Date.now(), t0 = Math.floor((now + TZ) / DAY) * DAY - TZ; // bu günün başlanğıcı, Bakı vaxtı
  const errs = [];
  let bots = true; // true: botlar çıxılıb
  const ask = async (body) => {
    const r = await fetch("https://api.cloudflare.com/client/v4/graphql", { method: "POST", headers: { Authorization: "Bearer " + String(env.CF_TOKEN).trim(), "Content-Type": "application/json" }, body: JSON.stringify({ query: `{viewer{accounts(filter:{accountTag:"${ACC}"}){${body}}}}` }) });
    let d = null;
    try { d = await r.json(); } catch (e) {}
    if (!d || (d.errors && d.errors.length) || !d.data) throw new Error(r.status + ": " + ((d && d.errors && d.errors[0] && d.errors[0].message) || "cavab yoxdur"));
    return (d.data.viewer.accounts || [])[0] || {};
  };
  const flt = (a, b) => `filter:{AND:[{datetime_geq:"${new Date(a).toISOString().slice(0, 19)}Z",datetime_lt:"${new Date(b).toISOString().slice(0, 19)}Z"},{siteTag:"${SITE}"}${bots ? ",{bot:0}" : ""}]}`;
  const sum = (al, a, b) => `${al}:rumPageloadEventsAdaptiveGroups(limit:1,${flt(a, b)}){count sum{visits}}`;
  const top = (al, dim, a, b) => `${al}:rumPageloadEventsAdaptiveGroups(limit:60,orderBy:[count_DESC],${flt(a, b)}){count sum{visits} dimensions{${dim}}}`;
  const safe = async (make) => {
    try { return await ask(make()); } catch (e) {
      if (bots && /bot/i.test(e.message)) { bots = false; return safe(make); }
      errs.push(e.message); return {};
    }
  };
  let body;
  if (!env.CF_TOKEN) body = "<h1>Hələ hazır deyil</h1><p class=n>Cloudflare-də <b>CF_TOKEN</b> açarı əlavə olunmayıb və ya əlavə ediləndən sonra sayt yenidən yayımlanmayıb.</p>";
  else {
    const days = [0, 1, 2, 3, 4, 5, 6].map((i) => t0 - i * DAY);
    const A = await safe(() => days.map((d, i) => sum("d" + i, d, Math.min(d + DAY, now))).join(" "));
    const B = await safe(() => sum("m", t0 - 29 * DAY, now));
    const C = await safe(() => top("ref", "refererHost", t0 - 6 * DAY, now) + top("pg", "requestPath", t0 - 6 * DAY, now) + top("br", "userAgentBrowser", t0 - 6 * DAY, now));
    const v = (x) => (x ? (x.length ? x[0].sum.visits : 0) : null);
    const dv = days.map((_, i) => v(A["d" + i])), w = dv.every((x) => x !== null) ? dv.reduce((a, b) => a + b, 0) : null, m = v(B.m), f = (x) => (x === null ? "—" : x.toLocaleString("ru-RU"));
    const mx = Math.max(1, ...dv.map((x) => x || 0)), nm = ["B.", "B.e.", "Ç.a.", "Ç.", "C.a.", "C.", "Ş."];
    const lab = (d) => { const x = new Date(d + TZ); return nm[x.getUTCDay()] + "<br>" + String(x.getUTCDate()).padStart(2, "0") + "." + String(x.getUTCMonth() + 1).padStart(2, "0"); };
    const unk = (C.br || []).filter((r) => !r.dimensions.userAgentBrowser || /unknown/i.test(r.dimensions.userAgentBrowser)).reduce((a, r) => a + r.sum.visits, 0);
    const list = (t, L) => (L.length ? `<h2>${t}</h2><table>` + L.map(([n, c]) => `<tr><td>${esc(n)}</td><td class=r>${f(c)}</td></tr>`).join("") + "</table>" : "");
    body = `<h1>Bu gün</h1><p class=big>${f(dv[0])}</p><p class=u>giriş</p>
<div class=g><div><b>${f(dv[1])}</b>dünən</div><div><b>${f(w)}</b>son 7 gün</div><div><b>${f(m)}</b>son 30 gün</div></div>
<h2>Son 7 gün</h2><div class=c>${days.map((d, i) => `<div><span>${f(dv[i])}</span><i style="height:${Math.round(((dv[i] || 0) / mx) * 110) + 3}px"${i ? "" : " class=t"}></i><small>${lab(d)}</small></div>`).reverse().join("")}</div>
${list("Haradan gəlirlər (7 gün)", merge(C.ref, "refererHost", from))}${list("Hansı səhifəyə girirlər (7 gün)", merge(C.pg, "requestPath", page))}
<p class=n>${unk ? `7 gündəki girişlərdən ${f(unk)}-i naməlum brauzerdəndir, çox güman, avtomatik proqramdır. ` : ""}${bots ? "" : "Botlar bu dəfə çıxılmayıb. "}Öz girişləriniz də sayılır. Rəqəmlər bir neçə dəqiqə gecikə bilər.</p>`;
  }
  const hm = new Date(now + TZ).toISOString();
  const html = `<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="300"><title>Giriş sayı</title><link rel="icon" href="/icon-192.png"><link rel="apple-touch-icon" href="/icon-192.png">
<style>body{font:18px/1.4 system-ui,sans-serif;max-width:560px;margin:0 auto;padding:18px;color:#222;background:#fff;text-align:center}h1{font-size:24px;margin:6px 0 0}.big{font-size:96px;line-height:1;font-weight:800;color:#1d7a3a;margin:4px 0 0}.u{margin:0 0 18px;font-size:22px;color:#555}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.g div{border:1px solid #ddd;border-radius:12px;padding:10px 4px;color:#555;font-size:16px}.g b{display:block;font-size:30px;line-height:1.15;color:#222}h2{font-size:20px;margin:28px 0 8px;text-align:left}.c{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end}.c span{display:block;font-weight:700;font-size:16px}.c i{display:block;background:#bbb;border-radius:6px 6px 0 0}.c i.t{background:#1d7a3a}.c small{display:block;color:#555;font-size:13px;line-height:1.25;margin-top:4px}table{width:100%;border-collapse:collapse;text-align:left}td{padding:8px 0;border-bottom:1px solid #eee}.r{text-align:right;font-weight:700}.n{color:#555;font-size:15px;text-align:left;margin-top:18px}a.b{display:block;margin-top:12px;padding:14px;border-radius:12px;background:#1d7a3a;color:#fff;text-decoration:none;font-weight:700}a.w{background:#fff;color:#1d7a3a;border:1px solid #1d7a3a}</style></head><body>
${body}<a class=b href="?k=${encodeURIComponent(k)}">Yenilə</a><a class="b w" href="/api/sorgu?k=${encodeURIComponent(k)}">Sorğunun nəticəsi</a>
<p class=n>${hm.slice(8, 10)}.${hm.slice(5, 7)}.${hm.slice(0, 4)}, saat ${hm.slice(11, 16)}. Mənbə: Cloudflare Web Analytics.${errs.length ? "<br>Texniki qeyd: " + esc([...new Set(errs)].join(" | ").slice(0, 400)) : ""}</p></body></html>`;
  return new Response(html, { headers: HEAD });
}
