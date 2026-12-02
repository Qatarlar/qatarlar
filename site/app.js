// Qatarlar.az — interaktiv cədvəl. DATA, HOLIDAYS, NAMES və CFG səhifənin özündə verilir.
{
const L=CFG.lang;
const T={
 az:{q:"Hansı stansiyadasınız?",next:"Növbəti qatar",in:"{d} sonra",now:"indi",min:"dəq",hr:"saat",arr:"çatır",till:"{s}-dək",here:"Buradan çıxır",exp:"Ekspres",then:"Sonrakılar:",today:"Bu gün ({t})",work:"İş günü",non:"Qeyri-iş günü",workl:"iş günü",nonl:"qeyri-iş günü",
  none:"Bu stansiyadan qatar yoxdur",over:"Bu gün {s} stansiyasından qatar qalmayıb",tmr:"sabah ilk qatar",tmrNote:"Sabah {t} cədvəli ilə",first:"ilk qatar",last:"Son qatar",total:"cəmi {n} qatar",
  showPast:"Bu gün keçmiş {n} qatarı göstər",hidePast:"Keçmiş qatarları gizlət",note:"{s} stansiyasından {d} istiqamətinə {n} qatar. Qatara toxunun, bütün dayanacaqlar açılsın.",empty:"Bu istiqamətdə qatar yoxdur.",
  wd:["Bazar","Bazar ertəsi","Çərşənbə axşamı","Çərşənbə","Cümə axşamı","Cümə","Şənbə"],mn:["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],sched:"{t} cədvəli",vSt:"Stansiya üzrə",todayIs:"Bu gün",station:"Stansiya",trainNo:"Qatarın №",dom:"Ölkədaxili qatarların (Bakı – Gəncə, Bakı – Balakən, Bakı – Astara və s.) cədvəli tezliklə əlavə olunacaq.",vGrid:"Tam cədvəl",train:"Qatar",gridNote:"Cədvəli sağa sürüşdürün: qatarlar dəyişir, stansiya adları solda qalır. Aşağı sürüşdürəndə qatar nömrələri yuxarıda qalır. Solğun sütunlar bu gün artıq keçmiş qatarlardır."},
 ru:{q:"Ваша станция?",next:"Ближайший поезд",in:"через {d}",now:"сейчас",min:"мин",hr:"ч",arr:"прибытие",till:"до ст. {s}",here:"Отправляется отсюда",exp:"Экспресс",then:"Следующие:",today:"Сегодня ({t})",work:"Будни",non:"Выходные",workl:"будний день",nonl:"выходной",
  none:"С этой станции поездов нет",over:"Сегодня со станции {s} поездов больше нет",tmr:"первый поезд завтра",tmrNote:"Завтра: {t}",first:"первый поезд",last:"Последний",total:"всего {n}",
  showPast:"Показать ушедшие сегодня ({n})",hidePast:"Скрыть ушедшие",note:"Со станции {s} в направлении {d}: {n} поездов. Нажмите на поезд, чтобы увидеть все остановки.",empty:"В этом направлении поездов нет.",
  wd:["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],mn:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],sched:"Расписание: {t}",vSt:"По станции",todayIs:"Сегодня",station:"Станция",trainNo:"№ поезда",dom:"Расписание поездов по стране (Баку – Гянджа, Баку – Балакен, Баку – Астара и др.) скоро появится.",vGrid:"Всё расписание",train:"Поезд",gridNote:"Прокручивайте вправо — меняются поезда, названия станций остаются слева. Номера поездов остаются сверху. Бледные столбцы — поезда, уже ушедшие сегодня."}
}[L];
const f=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
const N=s=>L==="ru"?(NAMES[s]||s):s;
const LINES={BPS:["Sumqayıt"],BXS:["Xırdalan"]};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{return localStorage.getItem(k)??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const bakuNow=()=>new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Baku"}));
const autoType=d=>{const w=d.getDay();return(w===0||w===6||HOLIDAYS.includes(ymd(d)))?"nonwork":"work"};
const toMin=t=>{const[h,m]=t.split(":");return +h*60+ +m};
const dur=m=>m<60?m+" "+T.min:Math.floor(m/60)+" "+T.hr+(m%60?" "+(m%60)+" "+T.min:"");
const has=(line,s)=>DATA[line+"_work_fromBaku"].s.includes(s);

let st={region:"abs",line:"BPS",dir:store.get("dir","fromBaku"),day:"auto",station:null,open:null,past:false,view:store.get("view","st")};
if(CFG.station){st.station=CFG.station;if(!has(st.line,CFG.station))st.line=has("BPS",CFG.station)?"BPS":"BXS"}
if(!DATA[st.line+"_work_"+st.dir]){st.line="BPS";st.dir="fromBaku"}
{const v=document.createElement("div");v.className="row views";v.id="views";v.setAttribute("role","group");$("dirs").before(v);
 const A=(typeof ADS!=="undefined"&&ADS.active)?(ADS[L]||ADS.az):null;
 if(A){const s=document.createElement("button");s.className="adstrip";s.id="adstrip";s.type="button";
  s.innerHTML=`<span class="adlbl">${L==="ru"?"Реклама":"Reklam"}</span><span class="adtxt">${esc(A.strip)}</span><span class="adgo">›</span>`;$("days").after(s);
  const pn=document.createElement("div");pn.className="adpanel";pn.id="adpanel";pn.hidden=true;pn.setAttribute("role","dialog");
  pn.innerHTML=`<div class="adbox"><button class="adx" id="adx" type="button" aria-label="✕">✕</button><span class="adlbl">${L==="ru"?"Реклама":"Reklam"}</span><h3>${esc(A.title)}</h3><p>${esc(A.text)}</p>${ADS.link?`<a class="adlink" href="${esc(ADS.link)}" rel="sponsored noopener">${esc(A.button||ADS.link)}</a>`:""}<div class="adbar"><i id="adbar"></i></div></div>`;
  document.body.append(pn);
  let tm=null;const close=()=>{pn.hidden=true;clearTimeout(tm)};
  s.addEventListener("click",()=>{pn.hidden=false;const bar=$("adbar");bar.style.animation="none";void bar.offsetWidth;bar.style.animation="";clearTimeout(tm);tm=setTimeout(close,(ADS.seconds||8)*1000)});
  pn.addEventListener("click",e=>{if(e.target===pn||e.target.id==="adx")close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  document.documentElement.style.setProperty("--adsec",(ADS.seconds||8)+"s")}
 const g=document.createElement("div");g.id="grid";g.className="gridwrap";$("list").after(g);}
const dayType=()=>st.day==="auto"?autoType(bakuNow()):st.day;

function trainsAt(tb,si){const S=tb.s;
  return tb.tr.map(r=>{const times=r.slice(1),t=times[si];if(!t)return null;
    const idx=times.map((x,i)=>x?i:-1).filter(i=>i>=0),first=idx[0],last=idx[idx.length-1];
    return{no:r[0],t,m:toMin(t),times,from:S[first],to:S[last],end:times[last],firstI:first,lastI:last,skips:idx.length<last-first+1}
  }).filter(x=>x&&x.lastI>si).sort((a,b)=>a.m-b.m)}

function render(){
  document.querySelectorAll("[data-region]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.region===st.region));
  const dom=st.region==="dom";$("dom").hidden=!dom;$("dom").textContent=T.dom;
  document.querySelector(".seg.lines").hidden=dom;document.querySelector(".ctl").hidden=dom;if($("adstrip"))$("adstrip").hidden=dom;
  if(dom){for(const id of ["board","note","list","grid"])$(id).hidden=true;return}
  let tb=DATA[st.line+"_"+dayType()+"_"+st.dir],S=tb.s;
  if(st.station&&S.indexOf(st.station)===S.length-1){
    // Stansiya bu istiqamətdə son dayanacaqdır: səhifə ilk açılanda istiqaməti çeviririk,
    // istifadəçi özü istiqamət seçibsə, həmin istiqamətin ilk stansiyasını göstəririk
    if(!st.dirChosen){st.dir=st.dir==="fromBaku"?"toBaku":"fromBaku";tb=DATA[st.line+"_"+dayType()+"_"+st.dir];S=tb.s}
    else st.station=null}
  if(!st.station||!S.includes(st.station)){const sv=store.get("st_"+st.line+"_"+st.dir,null);st.station=sv&&S.includes(sv)?sv:S[0]}
  if(S.indexOf(st.station)===S.length-1)st.station=S[0];
  const si=S.indexOf(st.station),far=LINES[st.line][0],tail=S[S.length-1];
  document.querySelectorAll("[data-line]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.line===st.line));
  $("dirs").innerHTML=[["fromBaku",N("Bakı")+" → "+N(far)],["toBaku",N(far)+" → "+N("Bakı")]].map(([v,t])=>`<button class="pill" data-dir="${v}" aria-pressed="${st.dir===v}">${esc(t)}</button>`).join("");
  $("stations").innerHTML=S.slice(0,-1).map(s=>`<button class="chip" data-st="${esc(s)}" aria-pressed="${s===st.station}">${esc(N(s))}</button>`).join("");
  const sel=$("stations").querySelector('[aria-pressed="true"]');if(sel){const c=$("stations");c.scrollLeft=sel.offsetLeft-c.clientWidth/2+sel.clientWidth/2}
  const at=autoType(bakuNow());
  const cur=dayType();$("days").className="row days";
  $("days").innerHTML=`<button class="today" data-day="auto" aria-pressed="${st.day==="auto"}">${T.todayIs}<b>${at==="work"?T.workl:T.nonl}</b></button>`+[["work",T.work],["nonwork",T.non]].map(([v,t])=>`<button class="pill${v===at?" istoday":""}" data-day="${v}" aria-pressed="${cur===v}">${esc(t)}</button>`).join("");

  $("views").innerHTML=[["grid",T.vGrid],["st",T.vSt]].map(([v,t])=>`<button class="pill" data-view="${v}" aria-pressed="${st.view===v}">${t}</button>`).join("");
  const isGrid=st.view==="grid";
  for(const id of ["board","note","list","stwrap"])$(id).hidden=isGrid;
  $("grid").hidden=!isGrid;
  if(isGrid){renderGrid(tb,si,at);return}
  const list=trainsAt(tb,si),now=bakuNow(),nm=now.getHours()*60+now.getMinutes();
  const live=st.day==="auto"||st.day===at,nextI=live?list.findIndex(x=>x.m>=nm):-1;
  const tag=x=>{let s="";if(x.to!==tail)s+=`<span class="tag r">${esc(f(T.till,{s:N(x.to)}))}</span> `;if(x.firstI===si&&x.from!==S[0])s+=`<span class="tag">${T.here}</span> `;if(x.skips)s+=`<span class="tag">${T.exp}</span>`;return s};
  const SN=esc(N(st.station));let b="";
  if(!list.length)b=`<div class="k">${T.none}</div>`;
  else if(live&&nextI>=0){const x=list[nextI],left=x.m-nm;
    b=`<div class="k">${T.next} · ${SN}</div><div class="big"><span class="t">${x.t}</span><span class="cd">${left===0?T.now:f(T.in,{d:dur(left)})}</span></div>
    <div class="meta">№ ${esc(x.no)} → <strong>${esc(N(x.to))}</strong>, ${T.arr} ${x.end} ${tag(x)}</div>`;
    const more=list.slice(nextI+1,nextI+3);if(more.length)b+=`<div class="then">${T.then} ${more.map(m=>`<span><b>${m.t}</b> → ${esc(N(m.to))}</span>`).join("")}</div>`}
  else if(live){const tm=new Date(now);tm.setDate(tm.getDate()+1);const tt=autoType(tm),tl=trainsAt(DATA[st.line+"_"+tt+"_"+st.dir],si);
    b=`<div class="k">${esc(f(T.over,{s:N(st.station)}))}</div><div class="big"><span class="t">${tl[0]?tl[0].t:"—"}</span><span class="cd mute">${T.tmr}</span></div><div class="meta">${f(T.tmrNote,{t:tt==="work"?T.workl:T.nonl})}</div>`}
  else b=`<div class="k">${f(T.sched,{t:st.day==="work"?T.work:T.non})} · ${SN}</div><div class="big"><span class="t">${list[0].t}</span><span class="cd mute">${T.first}</span></div><div class="meta">${T.last}: <strong>${list[list.length-1].t}</strong> · ${f(T.total,{n:list.length})}</div>`;
  $("board").innerHTML=b;
  $("note").textContent=f(T.note,{s:N(st.station),d:N(st.dir==="fromBaku"?far:"Bakı"),n:list.length});

  const pastN=live?(nextI<0?list.length:nextI):0,canHide=pastN>0&&pastN<list.length,hide=canHide&&!st.past;
  const btn=canHide?`<div class="tr"><button data-past="1" class="morebtn">${st.past?T.hidePast:f(T.showPast,{n:pastN})}</button></div>`:"";
  $("list").innerHTML=list.length?btn+list.map((x,i)=>{if(hide&&i<pastN)return"";
    const c=["tr"];if(live&&i<pastN)c.push("past");if(i===nextI)c.push("next");if(st.open===x.no)c.push("open");
    const stops=x.times.map((t,j)=>t?`<li class="${j===si?"me":""}"><span>${esc(N(S[j]))}</span><span>${t}</span></li>`:"").join("");
    return`<div class="${c.join(" ")}"><button data-no="${esc(x.no)}" aria-expanded="${st.open===x.no}"><span class="tm">${x.t}</span><span class="info"><b>→ ${esc(N(x.to))}</b> · № ${esc(x.no)}<br>${tag(x)}</span><span class="ar">${T.arr}<br>${x.end}</span></button><div class="stops"><ol>${stops}</ol></div></div>`}).join(""):`<div class="empty">${T.empty}</div>`;
}

function renderGrid(tb,si,at){
  const S=tb.s,now=bakuNow(),nm=now.getHours()*60+now.getMinutes(),live=st.day==="auto"||st.day===at,tail=S[S.length-1];
  const cols=tb.tr.map(r=>{const ts=r.slice(1),idx=ts.map((x,i)=>x?i:-1).filter(i=>i>=0);return{no:r[0],ts,first:toMin(ts[idx[0]]),last:toMin(ts[idx[idx.length-1]]),end:S[idx[idx.length-1]]}}).sort((a,b)=>{for(let j=0;j<S.length;j++)if(a.ts[j]&&b.ts[j])return toMin(a.ts[j])-toMin(b.ts[j]);return a.first-b.first});
  const nextI=live?cols.findIndex(c=>c.last>=nm):-1;
  const cls=i=>{const c=[];if(live&&(nextI<0||i<nextI))c.push("past");if(i===nextI)c.push("nx");return c.join(" ")};
  const head=`<tr><th class="c0">${T.station}</th>${cols.map((c,i)=>`<th class="${cls(i)}">${esc(c.no)}${c.end!==tail?`<small>${esc(f(T.till,{s:N(c.end)}))}</small>`:""}</th>`).join("")}</tr>`;
  const body=S.map((s,j)=>`<tr class="${j===si?"sel":""}"><th class="c0">${esc(N(s))}</th>${cols.map((c,i)=>{const x=c.ts[j];return`<td class="${cls(i)}${x&&live&&toMin(x)>=nm&&toMin(x)-nm<=15?" soon":""}">${x||"·"}</td>`}).join("")}</tr>`).join("");
  const g=$("grid");g.innerHTML=`<div class="gscroll" id="gscroll"><table class="tt2"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  const sc=$("gscroll"),th=sc.querySelectorAll("thead th")[Math.max(0,nextI)+1],c0=sc.querySelector("thead .c0");
  const align=()=>{if(th&&nextI>0)sc.scrollLeft+=th.getBoundingClientRect().left-c0.getBoundingClientRect().right};
  requestAnimationFrame(align);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(align);
}
function tick(){const n=bakuNow();$("clock").textContent=pad(n.getHours())+":"+pad(n.getMinutes());
  $("today").textContent=T.wd[n.getDay()]+", "+n.getDate()+" "+T.mn[n.getMonth()]+" · "+(autoType(n)==="work"?T.workl:T.nonl)}
document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t||!t.closest("#app"))return;
  if(t.dataset.region){st.region=t.dataset.region}
  else if(t.dataset.swap==="region"){st.region=st.region==="abs"?"dom":"abs"}
  else if(t.dataset.swap==="line"||t.dataset.line){const nl=t.dataset.line||(st.line==="BPS"?"BXS":"BPS");st.dirChosen=true;st.line=nl;st.station=has(st.line,st.station)?st.station:null;st.open=null;st.past=false}
  else if(t.dataset.dir){st.dir=t.dataset.dir;st.dirChosen=true;store.set("dir",st.dir);st.open=null}
  else if(t.dataset.st){st.station=t.dataset.st;store.set("st_"+st.line+"_"+st.dir,st.station);st.open=null}
  else if(t.dataset.day){st.day=t.dataset.day;st.open=null}
  else if(t.dataset.past){st.past=!st.past}
  else if(t.dataset.view){st.view=t.dataset.view;store.set("view",st.view);if(st.view==="grid")setTimeout(()=>{try{$("grid").scrollIntoView({behavior:"smooth",block:"start"})}catch(e){}},50)}
  else if(t.dataset.no){st.open=st.open===t.dataset.no?null:t.dataset.no}
  else return;render()});
tick();render();
let lm=-1;setInterval(()=>{const n=bakuNow();if(n.getMinutes()!==lm){lm=n.getMinutes();tick();if(!st.open)render()}},5000);
if("serviceWorker" in navigator&&location.protocol==="https:"&&!location.hostname.endsWith("claude.ai")&&!location.hostname.includes("claudeusercontent"))navigator.serviceWorker.register(CFG.root+"sw.js").catch(()=>{});
}
