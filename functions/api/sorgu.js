// Sorğu cavabları (Cloudflare Pages Function). Ünvan: /api/sorgu
// POST {id, l, a:[...]}  — bir cavabı KV-yə yazır (binding adı: SORGU). Ad, telefon, IP yazılmır.
// GET  ?k=AÇAR           — nəticə səhifəsi (yalnız açarı bilən görür; burada açarın özü yox, SHA-256 izi saxlanılır).
// Demo saytın cavabları "demo:" ilə ayrıca yazılır və əsl nəticəyə qarışmır.
const KEY_HASH = "976b14672297952af49ac6d17d321e31884a76e3bfd8612c51a666f072ba8643";
// Hər sorğunun öz sualları var (id — data/survey.json-dakı "id"). Cavab nömrə ilə yazılır, ona görə köhnə sorğunun sırasını DƏYİŞMƏYİN, yeni id əlavə edin.
const Q2 = ["Oturmağa yer tapırsınız?", ["Həmişə", "Bəzən", "Çox vaxt yox"]];
const Q4 = ["Daimi yer alardınızmı?", ["İki tərəfə (8 manat)", "Bir tərəfə (5 manat)", "Yox"]];
const SURV = {
  yer2: [["Hansı stansiyadan minirsiniz?", ["Bakı", "Keşlə", "Koroğlu", "Sumqayıt", "Novxanı", "Başqa"]], Q2,
    ["Oturmaq haqqı üçün 10 qəpik əlavə ödənişə razı olardınızmı?", ["Hə", "Yox", "Bilmirəm"]], Q4],
  yer1: [["Hansı stansiyadan minirsiniz?", ["Bakı", "Keşlə", "Koroğlu", "Sumqayıt", "Başqa"]], Q2,
    ["10 qəpiyə yerinizi qabaqcadan alardınızmı?", ["Hər dəfə", "Bəzən", "Yox"]],
    ["Daimi yer alardınızmı?", ["İki tərəfə (8 manat)", "Bir tərəfə (5 manat)", "Bəlkə", "Yox"]]],
};
const NOW = "yer2", OLD = "yer1"; // nəticə səhifəsi: əvvəl indiki sorğu, altında köhnənin cavabları
const LIVE = ["qatarlar.com", "www.qatarlar.com", "qatarlar.pages.dev"];
const prefix = (host, id) => (LIVE.includes(host) ? "live:" : "demo:") + id + ":";
const reply = (s, o) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
const okId = (id) => typeof id === "string" && Object.prototype.hasOwnProperty.call(SURV, id);

export async function onRequestPost({ request, env }) {
  const host = new URL(request.url).hostname;
  let from = "";
  try { from = new URL(request.headers.get("Origin") || "").hostname; } catch (e) {}
  if (from !== host) return reply(403, { error: "origin" });
  let d;
  try {
    const t = await request.text();
    if (t.length > 300) return reply(413, { error: "size" });
    d = JSON.parse(t);
  } catch (e) { return reply(400, { error: "json" }); }
  if (!d || !okId(d.id) || !["az", "ru", "en"].includes(d.l) || !Array.isArray(d.a) || d.a.length !== SURV[d.id].length ||
      !d.a.every((x, i) => Number.isInteger(x) && x >= 0 && x < SURV[d.id][i][1].length)) return reply(400, { error: "data" });
  if (!env.SORGU) return reply(503, { error: "store" });
  try {
    await env.SORGU.put(prefix(host, d.id) + new Date().toISOString() + ":" + crypto.randomUUID().slice(0, 8), "", { metadata: { a: d.a, l: d.l } });
  } catch (e) { return reply(500, { error: "write" }); }
  return reply(200, { ok: true });
}

export async function onRequestGet({ request, env }) {
  const u = new URL(request.url), k = u.searchParams.get("k") || "", id = u.searchParams.get("id") || NOW;
  const h = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(k)))].map((x) => x.toString(16).padStart(2, "0")).join("");
  if (h !== KEY_HASH || !okId(id)) return reply(403, { error: "key" });
  if (!env.SORGU) return reply(503, { error: "store" });
  const load = async (sid) => {
    const rows = [];
    let cursor;
    do {
      const r = await env.SORGU.list({ prefix: prefix(u.hostname, sid), cursor });
      for (const x of r.keys) if (x.metadata && Array.isArray(x.metadata.a)) rows.push({ t: x.name.split(":").slice(2, 5).join(":"), a: x.metadata.a, l: x.metadata.l });
      cursor = r.list_complete ? null : r.cursor;
    } while (cursor);
    return rows;
  };
  const rows = await load(id);
  const counter = (Q) => (list) => Q.map((q, i) => q[1].map((_, j) => list.filter((r) => r.a[i] === j).length));
  if (u.searchParams.get("json")) {
    const Q = SURV[id], count = counter(Q);
    return reply(200, { id, total: rows.length, counts: count(rows), byStation: Q[0][1].map((s, j) => [s, count(rows.filter((r) => r.a[0] === j))]), last: rows.length ? rows[rows.length - 1].t : null });
  }
  const pct = (n, t) => (t ? Math.round((n / t) * 100) : 0);
  const block = (Q, list, from) => counter(Q)(list).slice(from).map((c, i) => `<h3>${i + from + 1}. ${Q[i + from][0]}</h3><table>` +
    c.map((n, j) => `<tr><td>${Q[i + from][1][j]}</td><td class="b"><i style="width:${pct(n, list.length)}%"></i></td><td class="n"><b>${pct(n, list.length)}%</b> (${n})</td></tr>`).join("") + "</table>").join("");
  const st = SURV[id][0][1].map((s, j) => [s, rows.filter((r) => r.a[0] === j)]).filter((x) => x[1].length);
  const old = id === NOW ? await load(OLD) : [];
  const html = `<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Sorğunun nəticəsi</title>
<style>body{font:19px/1.4 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:18px;color:#222;background:#fff}h1{font-size:28px;margin:0 0 4px}h2{font-size:23px;margin:34px 0 0;border-top:2px solid #ddd;padding-top:16px}h3{font-size:20px;margin:20px 0 6px}table{width:100%;border-collapse:collapse}td{padding:7px 0;border-bottom:1px solid #eee}td.b{width:38%;padding:0 10px}td.b i{display:block;height:16px;border-radius:8px;background:#1d7a3a;min-width:2px}td.n{width:92px;text-align:right;white-space:nowrap}p{margin:4px 0;color:#555}</style></head><body>
<h1>Cavab verən: ${rows.length} nəfər</h1><p>${LIVE.includes(u.hostname) ? "qatarlar.com" : "DEMO cavabları"}${rows.length ? " · son cavab: " + new Date(rows[rows.length - 1].t).toLocaleString("az-AZ", { timeZone: "Asia/Baku" }) : ""}</p>
${rows.length ? block(SURV[id], rows, 0) + st.map(([s, l]) => `<h2>${s}: ${l.length} nəfər</h2>` + block(SURV[id], l, 1)).join("") : "<p>Hələ cavab yoxdur.</p>"}
${old.length ? `<h2>Köhnə sorğu (2 yanvara qədər): ${old.length} nəfər</h2><p>Sualları fərqli idi, yuxarıdakı saya daxil deyil.</p>` + block(SURV[OLD], old, 0) : ""}</body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Referrer-Policy": "no-referrer" } });
}
