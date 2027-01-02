// Sorğu cavabları (Cloudflare Pages Function). Ünvan: /api/sorgu
// POST {id, l, a:[...]}  — bir cavabı KV-yə yazır (binding adı: SORGU). Ad, telefon, IP yazılmır.
// GET  ?k=AÇAR           — nəticə səhifəsi (yalnız açarı bilən görür; burada açarın özü yox, SHA-256 izi saxlanılır).
// Demo saytın cavabları "demo:" ilə ayrıca yazılır və əsl nəticəyə qarışmır.
const KEY_HASH = "976b14672297952af49ac6d17d321e31884a76e3bfd8612c51a666f072ba8643";
// Hər sorğunun öz sualları var (id — data/survey.json-dakı "id"). Cavab nömrə ilə yazılır, ona görə köhnə sorğunun sırasını DƏYİŞMƏYİN, yeni id əlavə edin.
// q: cavab yerləri ardıcıl; st: stansiya sətirlərinin sayı (əvvəldə gəlir). opt: true — sətirlərdən biri boş (-1) ola bilər, amma hamısı yox.
const SURV = {
  yer2: { st: 2, opt: true, q: [
    ["1a. Bakıdan: hansı stansiyadan minirsiniz?", ["Bakı", "Keşlə", "Koroğlu", "digər"]],
    ["1b. Sumqayıtdan: hansı stansiyadan minirsiniz?", ["Sumqayıt", "Novxanı", "Görədil", "digər"]],
    ["2. Oturmağa yer tapırsınız?", ["həmişə", "bəzən", "çox vaxt yox"]],
    ["3. Oturmaq haqqı üçün 10 qəpik əlavə ödənişə razı olardınızmı?", ["hə", "yox", "bilmirəm"]],
    ["4. Daimi yer alardınızmı?", ["iki tərəfə (8 manat)", "bir tərəfə (5 manat)", "yox"]]] },
  yer1: { st: 1, opt: false, q: [
    ["1. Hansı stansiyadan minirsiniz?", ["Bakı", "Keşlə", "Koroğlu", "Sumqayıt", "Başqa"]],
    ["2. Oturmağa yer tapırsınız?", ["Həmişə", "Bəzən", "Çox vaxt yox"]],
    ["3. 10 qəpiyə yerinizi qabaqcadan alardınızmı?", ["Hər dəfə", "Bəzən", "Yox"]],
    ["4. Daimi yer alardınızmı?", ["İki tərəfə (8 manat)", "Bir tərəfə (5 manat)", "Bəlkə", "Yox"]]] },
};
const okA = (S, a) => Array.isArray(a) && a.length === S.q.length && a.every((x, i) => Number.isInteger(x) && x < S.q[i][1].length && (x >= 0 || (x === -1 && S.opt && i < S.st))) && a.slice(0, S.st).some((x) => x >= 0);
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
  if (!d || !okId(d.id) || !["az", "ru", "en"].includes(d.l) || !okA(SURV[d.id], d.a)) return reply(400, { error: "data" });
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
  const counter = (S) => (list) => S.q.map((q, i) => q[1].map((_, j) => list.filter((r) => r.a[i] === j).length));
  // stansiyalar üzrə bölgü: hər sətrin hər cavabı ayrıca (iki tərəfə gedən sərnişin hər iki sətirdə sayılır)
  const groups = (S, list) => S.q.slice(0, S.st).flatMap(([t, os], i) => os.map((o, j) => [(S.st > 1 ? t.replace(/^1[ab]\. /, "").split(":")[0] + ": " : "") + o, list.filter((r) => r.a[i] === j)]));
  const S = SURV[id];
  if (u.searchParams.get("json")) return reply(200, { id, total: rows.length, counts: counter(S)(rows), byStation: groups(S, rows).map(([s, l]) => [s, counter(S)(l)]), last: rows.length ? rows[rows.length - 1].t : null });
  const pct = (n, t) => (t ? Math.round((n / t) * 100) : 0);
  const block = (S, list, from) => counter(S)(list).slice(from).map((c, i) => { const t = c.reduce((x, y) => x + y, 0); return `<h3>${S.q[i + from][0]}</h3><table>` +
    c.map((n, j) => `<tr><td>${S.q[i + from][1][j]}</td><td class="b"><i style="width:${pct(n, t)}%"></i></td><td class="n"><b>${pct(n, t)}%</b> (${n})</td></tr>`).join("") + "</table>"; }).join("");
  const st = groups(S, rows).filter((x) => x[1].length);
  const old = id === NOW ? await load(OLD) : [];
  const html = `<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Sorğunun nəticəsi</title>
<style>body{font:19px/1.4 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:18px;color:#222;background:#fff}h1{font-size:28px;margin:0 0 4px}h2{font-size:23px;margin:34px 0 0;border-top:2px solid #ddd;padding-top:16px}h3{font-size:20px;margin:20px 0 6px}table{width:100%;border-collapse:collapse}td{padding:7px 0;border-bottom:1px solid #eee}td.b{width:38%;padding:0 10px}td.b i{display:block;height:16px;border-radius:8px;background:#1d7a3a;min-width:2px}td.n{width:92px;text-align:right;white-space:nowrap}p{margin:4px 0;color:#555}</style></head><body>
<h1>Cavab verən: ${rows.length} nəfər</h1><p>${LIVE.includes(u.hostname) ? "qatarlar.com" : "DEMO cavabları"}${rows.length ? " · son cavab: " + new Date(rows[rows.length - 1].t).toLocaleString("az-AZ", { timeZone: "Asia/Baku" }) : ""}</p>
${rows.length ? block(S, rows, 0) + st.map(([s, l]) => `<h2>${s}: ${l.length} nəfər</h2>` + block(S, l, S.st)).join("") : "<p>Hələ cavab yoxdur.</p>"}
${old.length ? `<h2>Köhnə sorğu (2 yanvara qədər): ${old.length} nəfər</h2><p>Sualları fərqli idi, yuxarıdakı saya daxil deyil.</p>` + block(SURV[OLD], old, 0) : ""}
<p style="margin-top:28px"><a href="/api/baxis?k=${encodeURIComponent(k)}">Saytın giriş sayı →</a></p></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Referrer-Policy": "no-referrer" } });
}
