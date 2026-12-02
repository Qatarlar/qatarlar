// Qatarlar — interaktiv cədvəl. DATA, HOLIDAYS, NAMES, ADS, NOTICE və CFG səhifənin özündə verilir.
{
const L=CFG.lang;
const T={
 az:{next:"Növbəti qatar",in:"{d} sonra",now:"indi",min:"dəq",hr:"saat",arr:"çatır",till:"{s}-dək",here:"Buradan çıxır",exp:"Ekspres",then:"Sonrakılar:",
  work:"İş günü",non:"Qeyri-iş günü",workl:"iş günü",nonl:"qeyri-iş günü",
  none:"Bu stansiyadan bu istiqamətdə qatar yoxdur",terminal:"{s} bu istiqamətdə son dayanacaqdır. Yuxarıda əks istiqaməti seçin.",
  over:"Bu gün {s} stansiyasından qatar qalmayıb",tmr:"sabah ilk qatar",tmrNote:"Sabah {t} cədvəli ilə",first:"ilk qatar",last:"Son qatar",total:"cəmi {n} qatar",
  showPast:"Bu gün keçmiş {n} qatarı göstər",hidePast:"Keçmiş qatarları gizlət",note:"{s} stansiyasından {d} istiqamətinə {n} qatar. Qatara toxunun, bütün dayanacaqlar açılsın.",
  wd:["Bazar","Bazar ertəsi","Çərşənbə axşamı","Çərşənbə","Cümə axşamı","Cümə","Şənbə"],mn:["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],
  station:"Stansiya",pick:"Stansiyanızın adına cədvəldə toxunun: o, \"mənim stansiyam\" olacaq və məlumatı burada açılacaq.",
  my:"Mənim stansiyam",back:"↑ Cədvələ qayıt",print:"A4 çap et",full:"Tam ekran",close:"Bağla",
  dom:"Ölkədaxili qatarların (Bakı – Gəncə, Bakı – Balakən, Bakı – Astara və s.) cədvəli tezliklə əlavə olunacaq.",
  ad:"Reklam",printTitle:"{s} stansiyası → {d}",printFoot:"Mənbə: ticket.ady.az · qatarlar.com · Rəsmi ADY cədvəli deyil"},
 ru:{next:"Ближайший поезд",in:"через {d}",now:"сейчас",min:"мин",hr:"ч",arr:"прибытие",till:"до ст. {s}",here:"Отправляется отсюда",exp:"Экспресс",then:"Следующие:",
  work:"Будни",non:"Выходные",workl:"будний день",nonl:"выходной",
  none:"С этой станции в этом направлении поездов нет",terminal:"{s} — конечная в этом направлении. Выберите обратное направление вверху.",
  over:"Сегодня со станции {s} поездов больше нет",tmr:"первый поезд завтра",tmrNote:"Завтра: {t}",first:"первый поезд",last:"Последний",total:"всего {n}",
  showPast:"Показать ушедшие сегодня ({n})",hidePast:"Скрыть ушедшие",note:"Со станции {s} в направлении {d}: {n} поездов. Нажмите на поезд, чтобы увидеть все остановки.",
  wd:["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],mn:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],
  station:"Станция",pick:"Нажмите на название вашей станции в таблице: она станет «моей станцией», и информация откроется здесь.",
  my:"Моя станция",back:"↑ К таблице",print:"Печать A4",full:"Во весь экран",close:"Закрыть",
  dom:"Расписание поездов по стране (Баку – Гянджа, Баку – Балакен, Баку – Астара и др.) скоро появится.",
  ad:"Реклама",printTitle:"Станция {s} → {d}",printFoot:"Источник: ticket.ady.az · qatarlar.com · Не официальное расписание ADY"}
}[L];
const f=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
const N=s=>L==="ru"?(NAMES[s]||s):s;
const FAR={BPS:"Sumqayıt",BXS:"Xırdalan"};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{return localStorage.getItem(k)??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const bakuNow=()=>new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Baku"}));
const autoType=d=>{const w=d.getDay();return(w===0||w===6||HOLIDAYS.includes(ymd(d)))?"nonwork":"work"};
const toMin=t=>{const[h,m]=t.split(":");return +h*60+ +m};
const dur=m=>m<60?m+" "+T.min:Math.floor(m/60)+" "+T.hr+(m%60?" "+(m%60)+" "+T.min:"");
const has=(line,s)=>!!s&&DATA[line+"_work_fromBaku"].s.includes(s);
const myKey=l=>"my_"+l;

// Vəziyyət: xətt həmişə BPS ilə açılır; "mənim stansiyam" yadda qalır
let st={region:"abs",line:"BPS",dir:store.get("dir","fromBaku"),day:null,station:null,open:null,past:false,full:false};
if(CFG.station){st.line=has("BPS",CFG.station)?"BPS":"BXS";st.station=CFG.station;st.page=true}
else st.station=store.get(myKey("BPS"),null);
if(!DATA[st.line+"_work_"+st.dir])st.dir="fromBaku";
// Stansiya səhifəsi açılanda stansiya son dayanacaqdırsa, istiqaməti çeviririk
{const S=DATA[st.line+"_work_"+st.dir].s;if(st.page&&S.indexOf(st.station)===S.length-1)st.dir=st.dir==="fromBaku"?"toBaku":"fromBaku"}
const todayType=()=>autoType(bakuNow());
const dayType=()=>st.day||todayType();

// Reklam zolağı və pəncərəsi
{const A=(typeof ADS!=="undefined"&&ADS.active)?(ADS[L]||ADS.az):null;
 if(A){const s=document.createElement("button");s.className="adstrip";s.id="adstrip";s.type="button";
  s.innerHTML=`<span class="adlbl">${T.ad}</span><span class="adtxt">${esc(A.strip)}</span><span class="adgo">›</span>`;$("days").after(s);
  const pn=document.createElement("div");pn.className="adpanel";pn.id="adpanel";pn.hidden=true;pn.setAttribute("role","dialog");
  pn.innerHTML=`<div class="adbox"><button class="adx" id="adx" type="button" aria-label="${T.close}">✕</button><span class="adlbl">${T.ad}</span><h3>${esc(A.title)}</h3><p>${esc(A.text)}</p>${ADS.link?`<a class="adlink" href="${esc(ADS.link)}" rel="sponsored noopener">${esc(A.button||ADS.link)}</a>`:""}<div class="adbar"><i id="adbar"></i></div></div>`;
  document.body.append(pn);
  const sec=ADS.seconds||5;document.documentElement.style.setProperty("--adsec",sec+"s");
  let tm=null;const close=()=>{pn.hidden=true;clearTimeout(tm)};
  s.addEventListener("click",()=>{pn.hidden=false;const bar=$("adbar");bar.style.animation="none";void bar.offsetWidth;bar.style.animation="";clearTimeout(tm);tm=setTimeout(close,sec*1000)});
  pn.addEventListener("click",e=>{if(e.target===pn||e.target.id==="adx")close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()})}
 const nt=(typeof NOTICE!=="undefined"&&NOTICE.active)?(NOTICE[L]||NOTICE.az):"";
 if(nt){$("notice").textContent=nt;$("notice").hidden=false}}

function trainsAt(tb,si){const S=tb.s;
  return tb.tr.map(r=>{const times=r.slice(1),t=times[si];if(!t)return null;
    const idx=times.map((x,i)=>x?i:-1).filter(i=>i>=0),first=idx[0],last=idx[idx.length-1];
    return{no:r[0],t,m:toMin(t),times,from:S[first],to:S[last],end:times[last],firstI:first,lastI:last,skips:idx.length<last-first+1}
  }).filter(x=>x&&x.lastI>si).sort((a,b)=>a.m-b.m)}

function render(){
  document.querySelectorAll("[data-region]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.region===st.region));
  const dom=st.region==="dom";$("dom").hidden=!dom;$("dom").textContent=T.dom;
  for(const el of [document.querySelector(".seg.lines"),document.querySelector(".ctl"),$("adstrip"),$("gridwrap"),$("info")])if(el)el.hidden=dom;
  if(dom)return;
  document.querySelectorAll("[data-line]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.line===st.line));
  const tb=DATA[st.line+"_"+dayType()+"_"+st.dir],S=tb.s,far=FAR[st.line];
  $("dirs").innerHTML=[["fromBaku",N("Bakı")+" → "+N(far)],["toBaku",N(far)+" → "+N("Bakı")]].map(([v,t])=>`<button class="pill dir" data-dir="${v}" aria-pressed="${st.dir===v}">${esc(t)}</button>`).join("");
  const tt=todayType(),cur=dayType();
  $("days").innerHTML=[["work",T.work],["nonwork",T.non]].map(([v,t])=>`<button class="pill day${v===tt?" istoday":""}" data-day="${v}" aria-pressed="${cur===v}">${esc(t)}</button>`).join("");
  renderGrid(tb);renderInfo(tb);
}

function renderGrid(tb){
  const S=tb.s,now=bakuNow(),nm=now.getHours()*60+now.getMinutes(),live=dayType()===todayType(),tail=S[S.length-1],si=S.indexOf(st.station);
  const cols=tb.tr.map(r=>{const ts=r.slice(1),idx=ts.map((x,i)=>x?i:-1).filter(i=>i>=0);return{no:r[0],ts,first:toMin(ts[idx[0]]),last:toMin(ts[idx[idx.length-1]]),end:S[idx[idx.length-1]]}})
    .sort((a,b)=>{for(let j=0;j<S.length;j++)if(a.ts[j]&&b.ts[j])return toMin(a.ts[j])-toMin(b.ts[j]);return a.first-b.first});
  const nextI=live?cols.findIndex(c=>c.last>=nm):-1;
  const cls=i=>(live&&(nextI<0||i<nextI)?"past":"")+(i===nextI?" nx":"");
  const head=`<tr><th class="c0">${T.station}<button class="fullbtn" data-full="1" type="button" title="${st.full?T.close:T.full}" aria-label="${st.full?T.close:T.full}">${st.full?"✕":"⛶"}</button></th>${cols.map((c,i)=>`<th class="${cls(i)}">${esc(c.no)}${c.end!==tail?`<small>${esc(f(T.till,{s:N(c.end)}))}</small>`:""}</th>`).join("")}</tr>`;
  const body=S.map((s,j)=>`<tr class="${j===si?"sel":""}"><th class="c0"><button class="stb" data-st="${esc(s)}" type="button">${j===si?"★ ":""}${esc(N(s))}</button></th>${cols.map((c,i)=>{const x=c.ts[j];return`<td class="${cls(i)}${x&&live&&toMin(x)>=nm&&toMin(x)-nm<=15?" soon":""}">${x||"·"}</td>`}).join("")}</tr>`).join("");
  const sc=$("gscroll"),keep=st.keepScroll?{l:sc.scrollLeft,t:sc.scrollTop}:null;
  sc.innerHTML=`<table class="tt2"><thead>${head}</thead><tbody>${body}</tbody></table>`;
  $("gridwrap").classList.toggle("full",st.full);document.body.classList.toggle("noscroll",st.full);
  if(keep){sc.scrollLeft=keep.l;sc.scrollTop=keep.t;st.keepScroll=false;return}
  sc.scrollLeft=0;sc.scrollTop=0;
  const th=sc.querySelectorAll("thead th")[Math.max(0,nextI)+1],c0=sc.querySelector("thead .c0");
  const align=()=>{if(th&&nextI>0)sc.scrollLeft+=th.getBoundingClientRect().left-c0.getBoundingClientRect().right};
  requestAnimationFrame(align);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(align);
}

function renderInfo(tb){
  const S=tb.s,si=S.indexOf(st.station),far=FAR[st.line],tail=S[S.length-1];
  if(si<0){$("info").innerHTML=`<p class="pick">${esc(T.pick)}</p>`;return}
  const SN=esc(N(st.station));
  const top=`<div class="infohead"><span class="mytag">★ ${T.my}</span><button class="pill small" data-back="1" type="button">${T.back}</button><h2>${SN}</h2></div>`;
  if(si===S.length-1){$("info").innerHTML=top+`<p class="pick">${esc(f(T.terminal,{s:N(st.station)}))}</p>`;return}
  const list=trainsAt(tb,si),now=bakuNow(),nm=now.getHours()*60+now.getMinutes(),tt=todayType(),live=dayType()===tt;
  const nextI=live?list.findIndex(x=>x.m>=nm):-1;
  const tag=x=>{let s="";if(x.to!==tail)s+=`<span class="tag r">${esc(f(T.till,{s:N(x.to)}))}</span> `;if(x.firstI===si&&x.from!==S[0])s+=`<span class="tag">${T.here}</span> `;if(x.skips)s+=`<span class="tag">${T.exp}</span>`;return s};
  let b="";
  if(!list.length)b=`<div class="k">${T.none}</div>`;
  else if(live&&nextI>=0){const x=list[nextI],left=x.m-nm;
    b=`<div class="k">${T.next}</div><div class="big"><span class="t">${x.t}</span><span class="cd">${left===0?T.now:f(T.in,{d:dur(left)})}</span></div>
    <div class="meta">№ ${esc(x.no)} → <strong>${esc(N(x.to))}</strong>, ${T.arr} ${x.end} ${tag(x)}</div>`;
    const more=list.slice(nextI+1,nextI+3);if(more.length)b+=`<div class="then">${T.then} ${more.map(m=>`<span><b>${m.t}</b> → ${esc(N(m.to))}</span>`).join("")}</div>`}
  else if(live){const tm=new Date(now);tm.setDate(tm.getDate()+1);const ty=autoType(tm),tl=trainsAt(DATA[st.line+"_"+ty+"_"+st.dir],si);
    b=`<div class="k">${esc(f(T.over,{s:N(st.station)}))}</div><div class="big"><span class="t">${tl[0]?tl[0].t:"—"}</span><span class="cd mute">${T.tmr}</span></div><div class="meta">${f(T.tmrNote,{t:ty==="work"?T.workl:T.nonl})}</div>`}
  else b=`<div class="k">${dayType()==="work"?T.work:T.non}</div><div class="big"><span class="t">${list[0].t}</span><span class="cd mute">${T.first}</span></div><div class="meta">${T.last}: <strong>${list[list.length-1].t}</strong> · ${f(T.total,{n:list.length})}</div>`;
  const pastN=live?(nextI<0?list.length:nextI):0,canHide=pastN>0&&pastN<list.length,hide=canHide&&!st.past;
  const btn=canHide?`<div class="tr"><button data-past="1" class="morebtn">${st.past?T.hidePast:f(T.showPast,{n:pastN})}</button></div>`:"";
  const rows=list.length?btn+list.map((x,i)=>{if(hide&&i<pastN)return"";
    const c=["tr"];if(live&&i<pastN)c.push("past");if(i===nextI)c.push("next");if(st.open===x.no)c.push("open");
    const stops=x.times.map((t,j)=>t?`<li class="${j===si?"me":""}"><span>${esc(N(S[j]))}</span><span>${t}</span></li>`:"").join("");
    return`<div class="${c.join(" ")}"><button data-no="${esc(x.no)}" aria-expanded="${st.open===x.no}"><span class="tm">${x.t}</span><span class="info2"><b>→ ${esc(N(x.to))}</b> · № ${esc(x.no)}<br>${tag(x)}</span><span class="ar">${T.arr}<br>${x.end}</span></button><div class="stops"><ol>${stops}</ol></div></div>`}).join(""):"";
  const dest=N(st.dir==="fromBaku"?far:"Bakı");
  const pr=`<div class="printv"><h1>${esc(f(T.printTitle,{s:N(st.station),d:dest}))}</h1>${["work","nonwork"].map(d=>{const l=trainsAt(DATA[st.line+"_"+d+"_"+st.dir],si);
    return`<h2>${d==="work"?T.work:T.non} · ${l.length}</h2><ul>${l.map(x=>`<li>${x.t}${x.to!==tail?`<small>${esc(f(T.till,{s:N(x.to)}))}</small>`:""}</li>`).join("")}</ul>`}).join("")}<p>${T.printFoot}</p></div>`;
  $("info").innerHTML=top+`<section class="board" aria-live="polite">${b}</section><p class="note">${esc(f(T.note,{s:N(st.station),d:dest,n:list.length}))}</p><div class="list">${rows}</div><div class="acts"><button class="pill small" data-print="1" type="button">🖨 ${T.print}</button><button class="pill small" data-back="1" type="button">${T.back}</button></div>`+pr;
}

function tick(){const n=bakuNow();$("clock").textContent=pad(n.getHours())+":"+pad(n.getMinutes());
  $("today").textContent=T.wd[n.getDay()]+", "+n.getDate()+" "+T.mn[n.getMonth()]+" · "+(autoType(n)==="work"?T.workl:T.nonl)}

document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t||!t.closest("#app"))return;
  const d=t.dataset;let scrollTo=null;
  if(d.region)st.region=d.region;
  else if(d.swap==="region")st.region=st.region==="abs"?"dom":"abs";
  else if(d.swap==="line"||d.line){st.line=d.line||(st.line==="BPS"?"BXS":"BPS");st.station=has(st.line,st.station)?st.station:store.get(myKey(st.line),null);st.open=null;st.past=false}
  else if(d.dir){st.dir=d.dir;store.set("dir",st.dir);st.open=null}
  else if(d.day)st.day=d.day===todayType()?null:d.day;
  else if(d.st){st.station=d.st;store.set(myKey(st.line),d.st);st.open=null;st.past=false;st.keepScroll=true;if(st.full)st.full=false;scrollTo="info"}
  else if(d.full){st.full=!st.full;st.keepScroll=true}
  else if(d.back)scrollTo="gridwrap";
  else if(d.print){try{window.print()}catch(err){}return}
  else if(d.past)st.past=!st.past;
  else if(d.no){st.open=st.open===d.no?null:d.no;st.keepScroll=true}
  else return;
  render();
  if(scrollTo)setTimeout(()=>{try{$(scrollTo).scrollIntoView({behavior:"smooth",block:"start"})}catch(err){}},60);
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&st.full){st.full=false;st.keepScroll=true;render()}});
tick();render();
let lm=-1;setInterval(()=>{const n=bakuNow();if(n.getMinutes()!==lm){lm=n.getMinutes();tick();if(!st.open&&!st.full){st.keepScroll=true;render()}}},5000);
if("serviceWorker" in navigator&&location.protocol==="https:"&&!location.hostname.endsWith("claude.ai")&&!location.hostname.includes("claudeusercontent"))navigator.serviceWorker.register(CFG.root+"sw.js").catch(()=>{});
}
