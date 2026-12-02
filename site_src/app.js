// Qatarlar.az — interaktiv cədvəl. DATA, HOLIDAYS, NAMES və CFG səhifənin özündə verilir.
{
const L=CFG.lang;
const T={
 az:{q:"Hansı stansiyadasınız?",next:"Növbəti qatar",in:"{d} sonra",now:"indi",min:"dəq",hr:"saat",arr:"çatır",till:"{s}-dək",here:"Buradan çıxır",exp:"Ekspres",then:"Sonrakılar:",today:"Bu gün ({t})",work:"İş günü",non:"Qeyri-iş günü",workl:"iş günü",nonl:"qeyri-iş günü",
  none:"Bu stansiyadan qatar yoxdur",over:"Bu gün {s} stansiyasından qatar qalmayıb",tmr:"sabah ilk qatar",tmrNote:"Sabah {t} cədvəli ilə",first:"ilk qatar",last:"Son qatar",total:"cəmi {n} qatar",
  showPast:"Bu gün keçmiş {n} qatarı göstər",hidePast:"Keçmiş qatarları gizlət",note:"{s} stansiyasından {d} istiqamətinə {n} qatar. Qatara toxunun, bütün dayanacaqlar açılsın.",empty:"Bu istiqamətdə qatar yoxdur.",
  wd:["Bazar","Bazar ertəsi","Çərşənbə axşamı","Çərşənbə","Cümə axşamı","Cümə","Şənbə"],mn:["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],sched:"{t} cədvəli",vSt:"Stansiya üzrə",vGrid:"Tam cədvəl",train:"Qatar",gridNote:"Cədvəli sağa-sola və aşağı-yuxarı sürüşdürün. Solğun sətirlər bu gün artıq keçmiş qatarlardır."},
 ru:{q:"Ваша станция?",next:"Ближайший поезд",in:"через {d}",now:"сейчас",min:"мин",hr:"ч",arr:"прибытие",till:"до ст. {s}",here:"Отправляется отсюда",exp:"Экспресс",then:"Следующие:",today:"Сегодня ({t})",work:"Будни",non:"Выходные",workl:"будний день",nonl:"выходной",
  none:"С этой станции поездов нет",over:"Сегодня со станции {s} поездов больше нет",tmr:"первый поезд завтра",tmrNote:"Завтра: {t}",first:"первый поезд",last:"Последний",total:"всего {n}",
  showPast:"Показать ушедшие сегодня ({n})",hidePast:"Скрыть ушедшие",note:"Со станции {s} в направлении {d}: {n} поездов. Нажмите на поезд, чтобы увидеть все остановки.",empty:"В этом направлении поездов нет.",
  wd:["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],mn:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],sched:"Расписание: {t}",vSt:"По станции",vGrid:"Всё расписание",train:"Поезд",gridNote:"Прокручивайте таблицу вправо-влево и вверх-вниз. Бледные строки — поезда, уже ушедшие сегодня."}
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

let st={line:store.get("line","BPS"),dir:store.get("dir","fromBaku"),day:"auto",station:null,open:null,past:false,view:store.get("view","st")};
if(CFG.station){st.station=CFG.station;if(!has(st.line,CFG.station))st.line=has("BPS",CFG.station)?"BPS":"BXS"}
if(!DATA[st.line+"_work_"+st.dir]){st.line="BPS";st.dir="fromBaku"}
{const v=document.createElement("div");v.className="row views";v.id="views";v.setAttribute("role","group");$("dirs").before(v);
 const g=document.createElement("div");g.id="grid";g.className="gridwrap";$("list").after(g);}
const dayType=()=>st.day==="auto"?autoType(bakuNow()):st.day;

function trainsAt(tb,si){const S=tb.s;
  return tb.tr.map(r=>{const times=r.slice(1),t=times[si];if(!t)return null;
    const idx=times.map((x,i)=>x?i:-1).filter(i=>i>=0),first=idx[0],last=idx[idx.length-1];
    return{no:r[0],t,m:toMin(t),times,from:S[first],to:S[last],end:times[last],firstI:first,lastI:last,skips:idx.length<last-first+1}
  }).filter(x=>x&&x.lastI>si).sort((a,b)=>a.m-b.m)}

function render(){
  let tb=DATA[st.line+"_"+dayType()+"_"+st.dir],S=tb.s;
  if(st.station&&S.indexOf(st.station)===S.length-1){
    // Stansiya bu istiqamətdə son dayanacaqdır: səhifə ilk açılanda istiqaməti çeviririk,
    // istifadəçi özü istiqamət seçibsə, həmin istiqamətin ilk stansiyasını göstəririk
    if(!st.dirChosen){st.dir=st.dir==="fromBaku"?"toBaku":"fromBaku";tb=DATA[st.line+"_"+dayType()+"_"+st.dir];S=tb.s}
    else st.station=null}
  if(!st.station||!S.includes(st.station)){const sv=store.get("st_"+st.line+"_"+st.dir,null);st.station=sv&&S.includes(sv)?sv:S[0]}
  if(S.indexOf(st.station)===S.length-1)st.station=S[0];
  const si=S.indexOf(st.station),far=LINES[st.line][0],tail=S[S.length-1];
  document.querySelectorAll(".seg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.line===st.line));
  $("dirs").innerHTML=[["fromBaku",N("Bakı")+" → "+N(far)],["toBaku",N(far)+" → "+N("Bakı")]].map(([v,t])=>`<button class="pill" data-dir="${v}" aria-pressed="${st.dir===v}">${esc(t)}</button>`).join("");
  $("stations").innerHTML=S.slice(0,-1).map(s=>`<button class="chip" data-st="${esc(s)}" aria-pressed="${s===st.station}">${esc(N(s))}</button>`).join("");
  const sel=$("stations").querySelector('[aria-pressed="true"]');if(sel){const c=$("stations");c.scrollLeft=sel.offsetLeft-c.clientWidth/2+sel.clientWidth/2}
  const at=autoType(bakuNow());
  $("days").innerHTML=[["auto",f(T.today,{t:at==="work"?T.workl:T.nonl})],["work",T.work],["nonwork",T.non]].map(([v,t])=>`<button class="pill" data-day="${v}" aria-pressed="${st.day===v}">${esc(t)}</button>`).join("");

  $("views").innerHTML=[["st",T.vSt],["grid",T.vGrid]].map(([v,t])=>`<button class="pill" data-view="${v}" aria-pressed="${st.view===v}">${t}</button>`).join("");
  const isGrid=st.view==="grid";
  for(const id of ["board","note","list"])$(id).hidden=isGrid;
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
  const rows=tb.tr.map(r=>{const ts=r.slice(1),idx=ts.map((x,i)=>x?i:-1).filter(i=>i>=0);return{no:r[0],ts,first:toMin(ts[idx[0]]),last:toMin(ts[idx[idx.length-1]]),end:S[idx[idx.length-1]]}}).sort((a,b)=>{for(let j=0;j<S.length;j++)if(a.ts[j]&&b.ts[j])return toMin(a.ts[j])-toMin(b.ts[j]);return a.first-b.first});
  let nextI=live?rows.findIndex(r=>r.last>=nm):-1;
  const head=`<tr><th class="c0">${T.train}</th>${S.map((s,j)=>`<th class="${j===si?"sel":""}">${esc(N(s))}</th>`).join("")}</tr>`;
  const body=rows.map((r,i)=>{const c=[];if(live&&(nextI<0||i<nextI))c.push("past");if(i===nextI)c.push("nx");
    const lab=r.end!==tail?`<small>${esc(f(T.till,{s:N(r.end)}))}</small>`:"";
    return`<tr class="${c.join(" ")}"><th class="c0">${esc(r.no)}${lab}</th>${r.ts.map((x,j)=>`<td class="${j===si?"sel":""}${x&&live&&toMin(x)>=nm&&toMin(x)-nm<=15?" soon":""}">${x||"·"}</td>`).join("")}</tr>`}).join("");
  const g=$("grid");g.innerHTML=`<p class="gnote">${T.gridNote}</p><div class="gscroll" id="gscroll"><table class="tt2"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  const sc=$("gscroll"),row=sc.querySelectorAll("tbody tr")[Math.max(0,nextI)],th=sc.querySelector("thead");
  if(row&&nextI>0)sc.scrollTop=row.offsetTop-th.offsetHeight-4;
  const col=sc.querySelector("thead th.sel");if(col)sc.scrollLeft=Math.max(0,col.offsetLeft-90);
}
function tick(){const n=bakuNow();$("clock").textContent=pad(n.getHours())+":"+pad(n.getMinutes());
  $("today").textContent=T.wd[n.getDay()]+", "+n.getDate()+" "+T.mn[n.getMonth()]+" · "+(autoType(n)==="work"?T.workl:T.nonl)}
document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t||!t.closest("#app"))return;
  if(t.dataset.line){st.dirChosen=true;st.line=t.dataset.line;store.set("line",st.line);st.station=has(st.line,st.station)?st.station:null;st.open=null;st.past=false}
  else if(t.dataset.dir){st.dir=t.dataset.dir;st.dirChosen=true;store.set("dir",st.dir);st.open=null}
  else if(t.dataset.st){st.station=t.dataset.st;store.set("st_"+st.line+"_"+st.dir,st.station);st.open=null}
  else if(t.dataset.day){st.day=t.dataset.day;st.open=null}
  else if(t.dataset.past){st.past=!st.past}
  else if(t.dataset.view){st.view=t.dataset.view;store.set("view",st.view)}
  else if(t.dataset.no){st.open=st.open===t.dataset.no?null:t.dataset.no}
  else return;render()});
tick();render();
let lm=-1;setInterval(()=>{const n=bakuNow();if(n.getMinutes()!==lm){lm=n.getMinutes();tick();if(!st.open)render()}},5000);
if("serviceWorker" in navigator&&location.protocol==="https:"&&!location.hostname.endsWith("claude.ai")&&!location.hostname.includes("claudeusercontent"))navigator.serviceWorker.register(CFG.root+"sw.js").catch(()=>{});
}
