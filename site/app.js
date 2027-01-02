// Qatarlar — interaktiv cədvəl. DATA, HOLIDAYS, NAMES, ADS, NOTICE və CFG səhifənin özündə verilir.
{
const L=CFG.lang;
const T={
 az:{vOn:"Səsli xəbər",vOff:"Səsli xəbəri söndür",vHint:"Qatar stansiyaya daxil olanda səsli xəbər veriləcək. Saytı açıq saxlayın.",sIn:"Növbəti qatara {m} qaldı.",sNow:"Qatar indi yola düşür.",sArr:"Dikkət! Qatar {s} stansiyasına daxil oldu.",sNext:" Tələsməyin! Növbəti qatarın vaxtı {m}dən sonradır.",next:"Növbəti qatar",nextArr:"Növbəti qatar çatır",overArr:"Bu gün {s} stansiyasına daha qatar gəlmir",noteArr:"{s} son dayanacaqdır: bura {n} qatar çatır. Qatara toxunun, bütün dayanacaqlar açılsın.",printArr:"{s} stansiyasına çatan qatarlar",dep:"çıxır",sInArr:"Qatarın {s} stansiyasına çatmasına {m} qaldı.",sNoMore:"Bu gün {s} stansiyasından qatar qalmayıb.",sNoMoreArr:"Bu gün {s} stansiyasına daha qatar gəlmir.",sTmr:" Sabah ilk qatarın vaxtı: {t}.",sTmrArr:" Sabah ilk qatarın çatma vaxtı: {t}.",sLast:" Diqqət! Bu, bu günün son qatarıdır.",lastTr:"Bu günün son qatarı",lastSh:"son qatar",listen:"Səsli dinlə",in:"{d} sonra",now:"indi",min:"dəq",hr:"saat",arr:"çatır",till:"{s}-dək",onlyTo:"{s} stansiyasına dək",onlyToT:"{s} stansiyasına dək",here:"Buradan çıxır",exp:"Ekspres",then:"Sonrakılar:",
  work:"İş günü",non:"Qeyri-iş günü",workl:"iş günü",nonl:"qeyri-iş günü",
  none:"Bu stansiyadan bu istiqamətdə qatar yoxdur",terminal:"{s} bu istiqamətdə son dayanacaqdır. Yuxarıda əks istiqaməti seçin.",
  over:"Bu gün {s} stansiyasından qatar qalmayıb",tmr:"sabah ilk qatar",tmrNote:"Sabah {t} cədvəli ilə",first:"ilk qatar",last:"Son qatar",total:"cəmi {n} qatar",
  showPast:"Bu gün keçmiş {n} qatarı göstər",hidePast:"Keçmiş qatarları gizlət",note:"{s} stansiyasından {d} istiqamətinə {n} qatar. Qatara toxunun, bütün dayanacaqlar açılsın.",
  wd:["Bazar","Bazar ertəsi","Çərşənbə axşamı","Çərşənbə","Cümə axşamı","Cümə","Şənbə"],mn:["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],
  station:"Stansiya",pick:"Stansiyanızın adına cədvəldə toxunun: o, \"mənim stansiyam\" olacaq və məlumatı burada açılacaq.",
  my:"Mənim stansiyam",back:"↑ Cədvələ qayıt",print:"A4 çap et",full:"Tam ekran",close:"Bağla",
  ad:"Reklam",adMore:"Digər elanlar: {n}",printTitle:"{s} stansiyası → {d}",printFoot:"Mənbə: ticket.ady.az · qatarlar.com · Rəsmi ADY cədvəli deyil",
  sat:"şənbə",sun:"bazar",hol:"bayram",dayW:"gün",wn:"{w} – {r} gün",fromB:"Bakıdan",fromS:"Sumqayıtdan",sw:"Digər cədvələ keç",dDaily:"Hər gün gedir",dOnlyN:"Yalnız istirahət günləri gedir (şənbə, bazar, bayram)",dOnlyW:"Yalnız iş günləri gedir",dNd:"+1 — ertəsi gün (qatar gecəyarısını keçir)",dTmr:"sabah",dPick:"Stansiyanızın adına cədvəldə toxunun: növbəti qatarın vaxtı burada görünəcək.",dSrc:"Mənbə: ADY-nin rəsmi cədvəli, {d}. Bilet:",dNW:"şənbə, bazar, bayram",dW:"iş günləri",dOnlyNW:"Yalnız şənbə, bazar və bayram günləri gedir",dDH:"{d} gün {h} saat",dD:"{d} gün"},
 ru:{vOn:"Голосовое оповещение",vOff:"Выключить оповещение",vHint:"Когда поезд прибудет на станцию, прозвучит оповещение. Не закрывайте сайт.",sIn:"До ближайшего поезда {m}.",sNow:"Поезд отправляется.",sArr:"Внимание! Поезд прибыл на станцию {s}.",sNext:" Не спешите! Следующий поезд через {m}.",next:"Ближайший поезд",nextArr:"Ближайший поезд прибывает",overArr:"Сегодня на станцию {s} поездов больше нет",noteArr:"{s} — конечная станция: сюда прибывает {n} поездов. Нажмите на поезд, чтобы увидеть все остановки.",printArr:"Поезда, прибывающие на станцию {s}",dep:"отпр.",sInArr:"До прибытия поезда на станцию {s} осталось {m}.",sNoMore:"Сегодня со станции {s} поездов больше нет.",sNoMoreArr:"Сегодня на станцию {s} поездов больше нет.",sTmr:" Первый поезд завтра в {t}.",sTmrArr:" Завтра первый поезд прибывает в {t}.",sLast:" Внимание! Это последний поезд сегодня.",lastTr:"Последний поезд сегодня",lastSh:"последний",listen:"Прослушать",in:"через {d}",now:"сейчас",min:"мин",hr:"ч",arr:"приб.",till:"до ст. {s}",onlyTo:"До станции {s}",onlyToT:"До станции {s}",here:"Отправляется отсюда",exp:"Экспресс",then:"Следующие:",
  work:"Будни",non:"Выходные",workl:"будний день",nonl:"выходной",
  none:"С этой станции в этом направлении поездов нет",terminal:"{s} — конечная в этом направлении. Выберите обратное направление вверху.",
  over:"Сегодня со станции {s} поездов больше нет",tmr:"первый поезд завтра",tmrNote:"Завтра: {t}",first:"первый поезд",last:"Последний",total:"всего {n}",
  showPast:"Показать ушедшие сегодня ({n})",hidePast:"Скрыть ушедшие",note:"Со станции {s} в направлении {d}: {n} поездов. Нажмите на поезд, чтобы увидеть все остановки.",
  wd:["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],mn:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],
  station:"Станция",pick:"Нажмите на название вашей станции в таблице: она станет «моей станцией», и информация откроется здесь.",
  my:"Моя станция",back:"↑ К таблице",print:"Печать A4",full:"Во весь экран",close:"Закрыть",
  ad:"Реклама",adMore:"Другие объявления: {n}",printTitle:"Станция {s} → {d}",printFoot:"Источник: ticket.ady.az · qatarlar.com · Не официальное расписание ADY",
  sat:"суббота",sun:"воскресенье",hol:"праздник",dayW:"день",wn:"{w} – {r} день",fromB:"Из Баку",fromS:"Из Сумгайыта",sw:"Другое расписание",dDaily:"Ежедневно",dOnlyN:"Только в выходные и праздники",dOnlyW:"Только по будням",dNd:"+1 — на следующий день (поезд идёт через полночь)",dTmr:"завтра",dPick:"Нажмите на название своей станции в таблице: здесь появится время ближайшего поезда.",dSrc:"Источник: официальное расписание ADY, {d}. Билеты:",dNW:"сб, вс, праздники",dW:"по будням",dOnlyNW:"Только по субботам, воскресеньям и праздникам",dDH:"{d} дн. {h} ч",dD:"{d} дн."},
 en:{vOn:"Voice alert",vOff:"Turn off voice alert",vHint:"You will hear an alert when the train arrives at the station. Keep the site open.",sIn:"The next train is in {m}.",sNow:"The train is departing now.",sArr:"Attention! The train has arrived at {s} station.",sNext:" No need to rush! The next train is in {m}.",next:"Next train",nextArr:"Next train arrives",overArr:"No more trains arrive at {s} today",noteArr:"{s} is the last stop: {n} trains arrive here. Tap a train to see all its stops.",printArr:"Trains arriving at {s}",dep:"dep.",sInArr:"The train arrives at {s} in {m}.",sNoMore:"No more trains from {s} today.",sNoMoreArr:"No more trains arrive at {s} today.",sTmr:" The first train tomorrow is at {t}.",sTmrArr:" Tomorrow the first train arrives at {t}.",sLast:" Attention! This is the last train today.",lastTr:"Last train today",lastSh:"last",listen:"Listen",in:"in {d}",now:"now",min:"min",hr:"h",arr:"arr.",till:"to {s}",onlyTo:"Only to {s}",onlyToT:"Only to {s}",here:"Starts here",exp:"Express",then:"Then:",
  work:"Weekday",non:"Weekend",workl:"working day",nonl:"day off",
  none:"No trains from this station in this direction",terminal:"{s} is the last stop in this direction. Choose the opposite direction above.",
  over:"No more trains from {s} today",tmr:"first train tomorrow",tmrNote:"Tomorrow: {t} timetable",first:"first train",last:"Last train",total:"{n} trains in total",
  showPast:"Show {n} trains that have left today",hidePast:"Hide past trains",note:"{n} trains from {s} towards {d}. Tap a train to see all its stops.",
  wd:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],mn:["January","February","March","April","May","June","July","August","September","October","November","December"],
  station:"Station",pick:"Tap your station's name in the table: it becomes \"my station\" and its details open here.",
  my:"My station",back:"↑ Back to table",print:"Print A4",full:"Full screen",close:"Close",
  ad:"Ad",adMore:"More ads: {n}",printTitle:"{s} station → {d}",printFoot:"Source: ticket.ady.az · qatarlar.com · Not the official ADY timetable",
  sat:"Saturday",sun:"Sunday",hol:"public holiday",dayW:"day",wn:"{w} – day {r}",fromB:"From Baku",fromS:"From Sumgait",sw:"Switch timetable",dDaily:"Runs daily",dOnlyN:"Runs on weekends and public holidays only",dOnlyW:"Runs on working days only",dNd:"+1 — next day (the train runs past midnight)",dTmr:"tomorrow",dPick:"Tap your station's name in the table: the next train's time will appear here.",dSrc:"Source: official ADY timetable, {d}. Tickets:",dNW:"Sat, Sun, holidays",dW:"working days",dOnlyNW:"Runs on Saturdays, Sundays and public holidays only",dDH:"{d} d {h} h",dD:"{d} d"}
}[L];
const f=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
const N=s=>(NAMES[L]&&NAMES[L][s])||s;
// 28.12.2026: ADY Xırdalan–Sumqayıt qatarlarını bərpa edir — BXS xəttinin sonu cədvəldən götürülür (Xırdalan və ya Sumqayıt)
const FAR={BPS:"Sumqayıt",BXS:(s=>s[s.length-1])(DATA.BXS_work_fromBaku.s)};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{return localStorage.getItem(k)??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
// 01.01.2027 (iPhone): Bakı vaxtı mətn kimi yazılıb yenidən oxunmur — Safari-nin bəzi versiyaları "1/1/2027, 12:10:00 PM" mətnini
// oxuya bilmir ("Invalid Date") və saat, növbəti qatar, geri sayım işləmir. İndi vaxt hissə-hissə rəqəmlərlə yığılır (hər brauzerdə eyni).
const BAKU_FMT=(()=>{try{return new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Baku",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"})}catch(e){return null}})();
const bakuNow=()=>{const n=new Date();
  if(BAKU_FMT)try{const p={};for(const x of BAKU_FMT.formatToParts(n))p[x.type]=+x.value;
    const d=new Date(p.year,p.month-1,p.day,p.hour%24,p.minute,p.second);if(!isNaN(d))return d}catch(e){}
  return new Date(n.getTime()+n.getTimezoneOffset()*60000+4*3600000)};  // ehtiyat: Bakı = UTC+4, yay vaxtı yoxdur
const autoType=d=>{const w=d.getDay();return(w===0||w===6||HOLIDAYS.includes(ymd(d)))?"nonwork":"work"};
const toMin=t=>{const[h,m]=t.split(":");return +h*60+ +m};
const dur=m=>m<60?m+" "+T.min:Math.floor(m/60)+" "+T.hr+(m%60?" "+(m%60)+" "+T.min:"");
const has=(line,s)=>!!s&&DATA[line+"_work_fromBaku"].s.includes(s);
const myKey=l=>"my_"+l;

// Vəziyyət: xətt həmişə BPS ilə açılır; "mənim stansiyam" yadda qalır
let st={region:CFG.region==="dom"?"dom":"abs",line:"BPS",dir:store.get("dir","fromBaku"),day:null,station:null,open:null,past:false,full:false};
if(CFG.station){st.line=has("BPS",CFG.station)?"BPS":"BXS";st.station=CFG.station;st.page=true}
else st.station=store.get(myKey("BPS"),null);
if(!DATA[st.line+"_work_"+st.dir])st.dir="fromBaku";
// Stansiya səhifəsi açılanda stansiya son dayanacaqdırsa, istiqaməti çeviririk
{const S=DATA[st.line+"_work_"+st.dir].s;if(st.page&&S.indexOf(st.station)===S.length-1)st.dir=st.dir==="fromBaku"?"toBaku":"fromBaku"}
const todayType=()=>autoType(bakuNow());
const dayType=()=>st.day||todayType();

// ===== 24.12.2026: ÖLKƏDAXİLİ QATARLAR — Abşerondakı kimi tam cədvəl: bütün dayanacaqlar və vaxtlar =====
// Mənbə: ADY-nin rəsmi cədvəli (ticket.ady.az → Междугородние и международные → PDF) → data/intercity_ady.json → INTER (data.js).
// Hər marşrutun iki istiqaməti var (there/back), hər birində iş (work) və istirahət (nonwork) günlərinin cədvəli.
// Gecəyarısını keçən qatar: vaxt əvvəlkindən kiçikdirsə, ertəsi gündür (cədvəldə "+1").
const HAS_IN=typeof INTER!=="undefined"&&!!(INTER&&INTER.routes&&INTER.routes.length);
const dst={route:store.get("dom_route",""),dir:store.get("dom_dir","there")};
if(HAS_IN&&!INTER.routes.some(r=>r.id===dst.route))dst.route=INTER.routes[0].id;
if(dst.dir!=="there"&&dst.dir!=="back")dst.dir="there";
const dR=()=>INTER.routes.find(r=>r.id===dst.route);
// 24.12.2026 (Fəxrəddin müəllimin təklifi): rayon qatarlarında "iş günü / qeyri-iş günü" rejimi göstərilmir.
// Hər istiqamətin BİR cədvəli var; hər qatarın öz günləri var (daily — hər gün, nonwork — şənbə, bazar, bayram, work — iş günləri).
// Qatarın getdiyi günü onun MƏNBƏ stansiyasından yola düşdüyü gün təyin edir (gecə qatarı ertəsi gün də həmin günün qatarıdır).
function dMerge(r,dir){const x=r[dir]||{},W=x.work,NW=x.nonwork,base=W||NW;if(!base)return null;const map=new Map();
  const add=(tb,ty)=>{if(tb)tb.tr.forEach(t=>{const k=t.join("|"),o=map.get(k);if(o)o.ty.add(ty);else map.set(k,{tr:t,ty:new Set([ty])})})};
  add(W,"work");add(NW,"nonwork");
  return{s:base.s,tr:[...map.values()].map(o=>({tr:o.tr,days:r.days==="daily"||o.ty.size===2?"daily":[...o.ty][0]}))}}
// 24.12.2026: sətirdəki iki düymə simmetrik qalsın — birinin yazısı digərindən çox sətrə bölünürsə (və ya 3 sətrə çatırsa),
// hər ikisində hər stansiya ayrı sətirdə yazılır ("Bakı →" / "Xırdalan →" / "Sumqayıt"). Yazı kiçilmir.
// Mərtəbə sayı bütün düymələr YAĞLI imiş kimi hesablanır (class "meas"): basılan düymə yağlı olub enlənəndə sətir tullanmır —
// hansı düymə basılsa da, hər sətir eyni qalır (məs. ikisi də 2 mərtəbə və ya ikisi də 3 mərtəbə).
function eqRows(g){if(!g||!g.offsetParent)return;const bs=[...g.querySelectorAll(".dbtn")];bs.forEach(b=>b.classList.remove("stack"));
  g.classList.add("meas");const lines=b=>new Set([...b.querySelectorAll(".stp")].map(s=>s.offsetTop)).size;const st=[];
  for(let i=0;i+1<bs.length;i+=2){const x=lines(bs[i]),y=lines(bs[i+1]);if(x!==y||Math.max(x,y)>=3)st.push(bs[i],bs[i+1])}
  g.classList.remove("meas");st.forEach(b=>b.classList.add("stack"))}
// 02.01.2027: Abşeron — xəttin adı da, istiqamət düyməsi də həmişə BİR sətirdir. Düymənin eni sözün uzunluğuna görədir ("Bakıdan" dar, "Sumqayıtdan" enli) —
// yazı daha iri yerləşir. Dar ekranda sığmasa, iki ad öz aralarında, dörd düymə öz aralarında EYNİ nisbətdə kiçilir (--k).
// Ölçü yağlı yazı ilə götürülür (class "meas") — basılanda nə yazı, nə də düymənin eni tullanır.
function fitDirs(g){if(!g||!g.offsetParent)return;const PAD=9,w=b=>b.querySelector(".lbl").getBoundingClientRect().width;
  const fit=(bs,big)=>{const set=k=>bs.forEach(b=>b.style.setProperty("--k",String(k)));let k=1;set(k);while(k>0.5&&big()){k=Math.round((k-0.01)*100)/100;set(k)}};
  const nm=[...g.querySelectorAll(".dln")],rows=[...g.querySelectorAll(".drow")],bt=[...g.querySelectorAll(".dbtn")];g.classList.add("meas");
  fit(nm,()=>nm.some(b=>w(b)>b.clientWidth-4));
  fit(bt,()=>rows.some(r=>[...r.children].reduce((t,b)=>t+w(b)+2*PAD+2,8)>r.clientWidth));
  bt.forEach(b=>b.style.flexBasis=Math.ceil(w(b)+2*PAD+2)+"px");g.classList.remove("meas")}
addEventListener("resize",()=>{fitDirs($("dirs"));eqRows(document.querySelector("#domapp .dgrid"))});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{fitDirs($("dirs"));eqRows(document.querySelector("#domapp .dgrid"))});
function absT(ts){let add=0,prev=-1;return ts.map(x=>{if(!x)return null;let m=toMin(x)+add;if(m<prev){add+=1440;m+=1440}prev=m;return m})}
const dRuns=(days,date)=>days==="daily"||autoType(date)===days;
const dAdd=(d,k)=>{const x=new Date(d);x.setDate(x.getDate()+k);return x};
// 24 saatdan uzaq gözləmə: "2 gün 3 saat"
const ddur=m=>{if(m<1440)return dur(m);const d=Math.floor(m/1440),h=Math.floor(m%1440/60);return f(h?T.dDH:T.dD,{d,h})};
// 02.01.2027 (Fəxrəddin müəllim): düzülüş əvvəlki kimi qalır; seçilmiş istiqamətin yazısı 3 dəfə yanıb-sönür (bölmə açılanda və düymə basılanda), sonra sabit qalır
var domBlink=true;
function renderDom(){
  const box=$("domapp");if(!box||!HAS_IN)return;const sb=$("domstatic");if(sb)sb.hidden=true;
  const r=dR(),tb=dMerge(r,dst.dir);if(!tb){box.innerHTML="";return}
  const S=tb.s,now=bakuNow(),nm=now.getHours()*60+now.getMinutes(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const si=S.indexOf(store.get("dom_my_"+r.id,null)),ends=s=>[s[0],s[s.length-1]];
  // 24.12.2026 (Fəxrəddin müəllimin istəyi): 5 sətir — hər sətirdə bir marşrutun iki istiqaməti ("Bakı → Qazax | Qazax → Bakı").
  // Basılan düymə qara, yağlı; qalanların hamısı boz. Cədvəl basılan düyməyə görə görünür.
  const rb=INTER.routes.map(x=>["there","back"].map(d=>{const t=dMerge(x,d);if(!t)return"<span></span>";const[a,z]=ends(t.s),on=x.id===r.id&&d===dst.dir;
    return`<button class="pill dbtn${on&&domBlink?" blink":""}" type="button" data-ir="${esc(x.id)}|${d}" aria-pressed="${on}"><span class="lbl"><span class="stp">${esc(N(a))}&nbsp;→</span> <span class="stp">${esc(N(z))}</span></span></button>`}).join("")).join("");
  const cols=tb.tr.map(o=>{const ts=o.tr.slice(1),A=absT(ts),ix=ts.map((v,i)=>v?i:-1).filter(i=>i>=0);
    return{no:o.tr[0],days:o.days,ts,A,dep:A[ix[0]],arr:A[ix[ix.length-1]],lastI:ix[ix.length-1],today:dRuns(o.days,today)}}).sort((p,q)=>p.dep-q.dep);
  // Bütün qatarlar eyni günlərdə gedirsə — bir ümumi qeyd; qarışıqdırsa — hər qatarın nömrəsinin altında öz günləri
  const all=new Set(cols.map(c=>c.days)),one=all.size===1?[...all][0]:null;
  const days=one==="daily"?T.dDaily:one==="nonwork"?T.dOnlyNW:one==="work"?T.dOnlyW:"";
  const lab=c=>one||c.days==="daily"?"":`<small>${esc(c.days==="nonwork"?T.dNW:T.dW)}</small>`;
  const nextI=cols.findIndex(c=>c.today&&c.dep>=nm),cls=(c,i)=>(!c.today||c.arr<nm?"past":"")+(i===nextI?" nx":"");
  let nd=false;
  const head=`<tr><th class="c0">${T.station}</th>${cols.map((c,i)=>`<th class="${cls(c,i)}">${esc(c.no)}${lab(c)}</th>`).join("")}</tr>`;
  const body=S.map((s,j)=>`<tr class="${j===si?"sel":""}"><th class="c0"><button class="stb" data-ist="${esc(s)}" type="button">${j===si?"★ ":""}${esc(N(s))}</button></th>${cols.map((c,i)=>{const x=c.ts[j],n2=x&&c.A[j]>=1440;if(n2)nd=true;
    return`<td class="${cls(c,i)}">${x?x+(n2?'<sup class="nd">+1</sup>':""):"·"}</td>`}).join("")}</tr>`).join("");
  // Seçilmiş stansiya: qatarın mənbədən çıxdığı gün (dünən, bu gün, sabah … 8 gün) həmin qatarın günüdürsə — namizəddir
  let info=`<p class="pick">${esc(T.dPick)}</p>`;
  if(si>=0){const last=si===S.length-1,occ=[],hd=`<div class="infohead"><h2>${esc(N(S[si]))}</h2></div>`;
    cols.forEach(c=>{const m=c.A[si];if(m==null||(!last&&c.lastI<=si))return;
      for(let k=-1;k<=8;k++){const at=m+1440*k;if(at>=nm&&dRuns(c.days,dAdd(today,k)))occ.push({no:c.no,t:c.ts[si],m:at})}});
    occ.sort((p,q)=>p.m-q.m);
    const when=o=>{const dd=Math.floor(o.m/1440);if(!dd)return"";const w=(today.getDay()+dd)%7,nm2=L==="en"?T.wd[w]:T.wd[w].toLocaleLowerCase(L==="az"?"az":L);
      return` <small class="tmr">${esc(dd===1?T.dTmr:nm2)}</small>`};
    if(!occ.length)info=hd+`<section class="board"><div class="k">${T.none}</div></section>`;
    else{const x=occ[0],left=x.m-nm;
      let b=`<div class="g2"><div class="k nx">${last?T.nextArr:T.next}</div><div class="nxv"><span class="t">${x.t}${when(x)}</span><span class="cd"><span class="arw" aria-hidden="true">→</span> ${left===0?T.now:f(T.in,{d:ddur(left)}).replace(/\d+/g,q=>`<b class="num">${q}</b>`)}</span></div>`;
      const more=occ.slice(1).filter(o=>o.m<nm+1440).slice(0,2);  // sonrakılar — yalnız növbəti 24 saat
      if(more.length)b+=`<div class="sep"></div><div class="then"><span class="thl">${T.then}</span>${more.map(m=>`<span class="thi"><b>${m.t}</b>${when(m)} <span class="thcd">→ ${f(T.in,{d:ddur(m.m-nm)}).replace(/\d+/g,q=>`<b class="tn">${q}</b>`)}</span></span>`).join("")}</div>`;
      info=hd+`<section class="board" aria-live="polite">${b}</div></section>`}}
  const [y,mo,dd]=(INTER.updated||"").split("-"),ad=$("adstrip");if(ad)ad.remove();  // reklam zolağı yenidən çəkilməsin deyə əvvəlcə çıxarılır
  box.innerHTML=`<div class="dgrid" role="group">${rb}</div>`
    +(days?`<p class="ddays">${esc(days)}</p>`:"")+`<div class="gridwrap"><div class="gscroll"><table class="tt2"><thead>${head}</thead><tbody>${body}</tbody></table></div></div>`
    +(nd?`<p class="dnote">${esc(T.dNd)}</p>`:"")+`<section class="info" id="dinfo">${info}</section>`
    +`<p class="dsrc">${esc(f(T.dSrc,{d:dd+"."+mo+"."+y}))} <a href="https://ticket.ady.az/" target="_blank" rel="noopener">ticket.ady.az</a></p>`;
  if(ad){ad.classList.remove("out");const g=box.querySelector(".gridwrap");if(g)g.after(ad)}
  domBlink=false;eqRows(box.querySelector(".dgrid"));fitBoard("#dinfo");
}
document.addEventListener("click",e=>{const t=e.target.closest("#domapp button");if(!t)return;const d=t.dataset;
  if(d.ir){const[rt,dr]=d.ir.split("|");dst.route=rt;dst.dir=dr;domBlink=true;store.set("dom_route",rt);store.set("dom_dir",dr)}
  else if(d.ist){store.set("dom_my_"+dst.route,d.ist);setTimeout(()=>{try{$("dinfo").scrollIntoView({behavior:"smooth",block:"start"})}catch(err){}},60)}
  else return;renderDom()});

// Sorğu pəncərəsi (02.01.2027, Fəxrəddin müəllim): 4 sualın hamısı və "Göndər" BİR səhifədə, cavablar a), b), c) ilə işarələnir; sonda /api/sorgu ünvanına göndərilir (functions/api/sorgu.js → Cloudflare KV).
// Göndərilən yalnız cavabların nömrələri və dildir; ad, telefon soruşulmur. "Cavab verilib" qeydi telefonun özündə saxlanılır.
// Sorğu yalnız Abşeron (şəhərətrafı) bölməsindədir: ölkədaxili qatarlarda yer onsuz da biletdə yazılır, orada adi reklam qalır (svFace, render() çağırır).
// 02.01.2027: reklam söndürülübsə (data/ads.json "active": false), zolaq yalnız sorğu üçün çəkilir (only): ölkədaxilidə gizlənir, cavab veriləndən sonra yığışdırılır.
var svFace=null;
const svLive=today=>{const V=typeof SURVEY!=="undefined"?SURVEY:null;return!!V&&!!V.active&&!(V.from&&today<V.from)&&!(V.to&&today>V.to)&&store.get("sv_"+V.id,"")!=="1"};
function survey(s,today){
 if(!svLive(today))return;const V=SURVEY;
 const Q=V[L]||V.az,adHtml=s.innerHTML,only=!adHtml,ans=[],AB=L==="ru"?"абвгде":"abcdef";let sending=false;
 // Sətirli sual (1-ci): q[1] = [["Bakıdan",[cavablar]],["Sumqayıtdan",[cavablar]]] — hər sətirdən ən çoxu 1 cavab, sualda ən azı biri; təkrar toxunanda seçim ləğv olunur.
 // ans cavabları ardıcıl saxlayır: [Bakıdan, Sumqayıtdan, 2-ci, 3-cü, 4-cü sual]; seçilməyən sətir serverə -1 kimi gedir.
 const rowsOf=q=>Array.isArray(q[1][0])?q[1]:[["",q[1]]],SL=[];Q.q.forEach((q,n)=>rowsOf(q).forEach(()=>SL.push(n)));const multi=n=>rowsOf(Q.q[n]).length>1;
 const svHtml=`<span class="adlbl">${esc(Q.lbl)}</span><span class="adtxt">${esc(Q.strip)}</span><span class="adgo">›</span>`;
 svFace=dom=>{if(only){s.hidden=dom;s.dataset.sv="1";if(!s.innerHTML)s.innerHTML=svHtml;return}if(dom===!s.dataset.sv)return;if(dom){delete s.dataset.sv;s.innerHTML=adHtml}else{s.dataset.sv="1";s.innerHTML=svHtml}};
 svFace(st.region==="dom");
 const p=document.createElement("div");p.className="adpanel svpanel";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-label",Q.lbl);
 p.innerHTML=`<div class="adbox svbox"><button class="adx" type="button" data-x aria-label="${T.close}">✕</button><div id="svb"></div></div>`;document.body.append(p);
 const b=p.querySelector("#svb"),shut=()=>{p.hidden=true;try{s.focus({preventScroll:true})}catch(e){}};
 const done=()=>{store.set("sv_"+V.id,"1");svFace=null;if(only){s.remove();return}delete s.dataset.sv;s.innerHTML=adHtml};
 const end=(h,t,btn)=>{b.innerHTML=`<h3 class="svq">${esc(h)}</h3><p class="svn">${esc(t)}</p><button class="svo" type="button" ${btn[0]}>${esc(btn[1])}</button>`};
 const draw=()=>{
  b.innerHTML=`<div class="svh">${esc(Q.lbl)}<small>${esc(Q.sub)}</small></div>`
   +Q.q.map((q,n)=>{const R=rowsOf(q),f=SL.indexOf(n);
     return`<div class="svq1" role="group" aria-labelledby="svt${n}"><p class="svt" id="svt${n}">${n+1}. ${esc(q[0])}${q[2]?` <small>(${esc(q[2])})</small>`:""}</p>`
      +R.map(([h,os],r)=>(h?`<p class="svr" id="svr${r}">${AB[r]}) ${esc(h)}</p>`:"")+`<div class="svl${h?" g4":""}"${h?` role="group" aria-labelledby="svr${r}"`:""}>${os.map((o,k)=>`<button class="svo" type="button" data-q="${f+r}" data-k="${k}" aria-pressed="${ans[f+r]===k}">${h?"":`<i>${AB[k]})</i> `}${esc(o)}</button>`).join("")}</div>`).join("")+"</div>"}).join("")
   +`<p class="svmiss" role="alert"></p><button class="svsend" type="button" data-s>${esc(Q.send)}</button><p class="svn">${esc(Q.note)}</p>`;fitSv()};
 // Bütün sorğu bir ekrana sığsın: sığmasa, yazı və düymələr eyni nisbətdə kiçilir (--z, ən azı 0,72); yenə sığmasa — sürüşdürülür
 const fitSv=()=>{const x=p.querySelector(".svbox");if(p.hidden||!b.querySelector(".svsend"))return;let z=1;x.style.setProperty("--z","1");while(z>.72&&(x.scrollHeight>x.clientHeight+1||[...b.querySelectorAll(".svl")].some(l=>l.scrollWidth>l.clientWidth+1))){z=Math.round((z-.02)*100)/100;x.style.setProperty("--z",String(z))}};
 addEventListener("resize",fitSv);
 const send=()=>{if(sending)return;sending=true;b.innerHTML=`<p class="svn" role="status">…</p>`;
  fetch("/api/sorgu",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:V.id,l:L,a:SL.map((_,i)=>ans[i]===undefined?-1:ans[i])})})
   .then(r=>{if(r.ok){done();end(Q.thanks,Q.thanks2,["data-x",Q.close])}
     else if(r.status===503&&/(^|\.)demo\.|^localhost$|^127\./.test(location.hostname))end(Q.thanks,Q.demo,["data-x",Q.close]);
     else throw 0})
   .catch(()=>end("⚠",Q.err,["data-s",Q.retry])).then(()=>{sending=false})};
 s.addEventListener("click",()=>{if(!s.dataset.sv)return;p.hidden=false;draw();p.querySelector(".adbox").scrollTop=0});
 p.addEventListener("click",e=>{const t=e.target.closest("button");
  if(e.target===p||(t&&"x"in t.dataset)){shut();return}
  if(!t)return;
  if("s"in t.dataset){const g=[...b.querySelectorAll(".svq1")],m=g.filter((x,n)=>{const no=!SL.some((q,i)=>q===n&&ans[i]!==undefined);x.classList.toggle("miss",no);return no});
   if(m.length){b.querySelector(".svmiss").textContent=Q.miss;fitSv();m[0].scrollIntoView({block:"nearest"});return}send()}
  else if(t.dataset.q!==undefined){const n=+t.dataset.q,k=+t.dataset.k;ans[n]=multi(SL[n])&&ans[n]===k?undefined:k;t.closest(".svq1").classList.remove("miss");t.closest(".svl").querySelectorAll(".svo").forEach(x=>x.setAttribute("aria-pressed",x===t&&ans[n]===k));
   if(!b.querySelector(".miss"))b.querySelector(".svmiss").textContent=""}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!p.hidden)shut()});
}

// Reklam zolağı və pəncərəsi.
// ADS.ads: reklamlar (vaxtı keçməmiş və active olanlar, hamısı növbə ilə göstərilir; pullu reklamlar siyahıda birincidir).
// "own": true — sahibin öz malı. Yalnız öz mallar gedəndə "Reklamınız burada" (ADS.house) da növbəyə qoşulur.
// Heç biri yoxdursa, ADS.house göstərilir: "Reklamınız burada" + WhatsApp düyməsi.
// Reklamda "link" yoxdursa, amma dil bölməsində "wa" mətni varsa, düymə ADS.whatsapp nömrəsinə həmin mətnlə aparır.
{const today=(()=>{const n=bakuNow();return n.getFullYear()+"-"+pad(n.getMonth()+1)+"-"+pad(n.getDate())})();
 const live=(typeof ADS!=="undefined"&&ADS.active)?(ADS.ads||[]).filter(a=>a.active&&(!a.from||a.from<=today)&&(!a.to||today<=a.to)).sort((a,b)=>(a.own?1:0)-(b.own?1:0)):[];
 let ad=null,link="",img="";
 const waL=x=>{const msg=(x[L]||x.az||{}).wa||"";return ADS.whatsapp?"https://wa.me/"+String(ADS.whatsapp).replace(/\D/g,"")+(msg?"?text="+encodeURIComponent(msg):""):""};
 // Pullu reklam da, öz mal da varsa: hər öz mal hər pullu reklamdan 2 dəfə az göstərilir.
 // Növbə: pullu reklamlar, öz malların yarısı, yenə pullu reklamlar, öz malların o biri yarısı. İlk baxış həmişə pullu reklamdır.
 const paid=live.filter(a=>!a.own),mine=live.filter(a=>a.own),k=+store.get("adturn","0")||0;
 if(paid.length&&mine.length){const h=Math.ceil(mine.length/2),seq=[...paid,...mine.slice(0,h),...paid,...mine.slice(h)];ad=seq[k%seq.length]}
 else{const pool=paid.length?paid.slice():mine.slice();if(pool.length&&!paid.length&&ADS.house)pool.push(ADS.house);if(pool.length)ad=pool[k%pool.length]}
 if(live.length)store.set("adturn",String(k+1));
 if(!ad&&typeof ADS!=="undefined"&&ADS.active&&ADS.house)ad=ADS.house;
 if(ad){img=ad===ADS.house?"":(ad.image||"");link=ad===ADS.house?waL(ad):(ad.link||waL(ad))}
 const A=ad?(ad[L]||ad.az):null;
 if(A){const s=document.createElement("button");s.className="adstrip";s.id="adstrip";s.type="button";
  s.innerHTML=`<span class="adlbl">${T.ad}</span><span class="adtxt">${esc(A.strip)}</span><span class="adgo">›</span>`;$("dirs").after(s);
  const pn=document.createElement("div");pn.className="adpanel";pn.id="adpanel";pn.hidden=true;pn.setAttribute("role","dialog");
  // Pəncərədə əvvəl zolaqdakı reklam, altında qalan bütün reklamlar (sonda "Reklamınız burada") — yuxarı-aşağı sürüşdürüb hamısını oxumaq olur
  const isH=x=>x===ADS.house,others=live.filter(x=>x!==ad);if(ADS.house&&!isH(ad)&&!live.some(x=>!x.own))others.push(ADS.house);
  const card=(x,first)=>{const B=x[L]||x.az||{},im=isH(x)?"":(x.image||""),ln=isH(x)?waL(x):(x.link||waL(x));
   return`<div class="adcard${first?"":" more"}">${im?`<img class="adimg" src="${esc(CFG.root+im)}" alt="" loading="lazy">`:""}<h3>${esc(B.title||"")}</h3><p>${esc(B.text||"")}</p>${ln?`<a class="adlink" href="${esc(ln)}" target="_blank" rel="sponsored noopener">${esc(B.button||"›")}</a>`:""}</div>`};
  pn.innerHTML=`<div class="adbox"><button class="adx" id="adx" type="button" aria-label="${T.close}">✕</button><span class="adlbl">${T.ad}</span>${card(ad,true)}${others.length?`<button class="admore" id="admore" type="button">↓ ${esc(f(T.adMore,{n:others.length}))}</button>`+others.map(x=>card(x,false)).join(""):""}<div class="adbar"><i id="adbar"></i></div></div>`;
  const mb=pn.querySelector("#admore");if(mb)mb.addEventListener("click",()=>{const nx=pn.querySelector(".adcard.more");if(nx)nx.scrollIntoView({behavior:"smooth",block:"start"})});
  document.body.append(pn);
  // Sürət: reklam şəkli səhifə açılanda yüklənmir (pəncərə bağlıdır); səhifə tam açılandan 1,5 san. sonra yaddaşa götürülür ki, reklama toxunanda dərhal görünsün
  if(img)addEventListener("load",()=>setTimeout(()=>{const pre=new Image();pre.src=CFG.root+img},1500));
  const sec=ADS.seconds||10;document.documentElement.style.setProperty("--adsec",sec+"s");
  let tm=null;const close=()=>{pn.hidden=true;clearTimeout(tm)};
  // Sorğu (data/survey.json): aktivdirsə və bu telefondan cavab verilməyibsə, zolaqda reklamın yerinə sorğu görünür; cavabdan sonra adi reklam qayıdır
  survey(s,today);
  s.addEventListener("click",()=>{if(s.dataset.sv)return;pn.hidden=false;const bar=$("adbar");bar.parentNode.classList.remove("held");bar.style.animation="none";void bar.offsetWidth;bar.style.animation="";clearTimeout(tm);tm=setTimeout(close,sec*1000)});
  pn.addEventListener("click",e=>{if(e.target===pn||e.target.id==="adx")close()});
  // İstifadəçi pəncərəyə toxunanda, sürüşdürəndə və ya üstünə gələndə avtomatik bağlanma dayanır — o özü bağlayana qədər açıq qalır
  const hold=()=>{if(!tm)return;clearTimeout(tm);tm=null;const bar=$("adbar");if(bar)bar.parentNode.classList.add("held")};
  const box=pn.querySelector(".adbox");["pointerdown","touchstart","wheel","scroll","focusin","mouseenter"].forEach(ev=>box.addEventListener(ev,hold,{passive:true}));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()})}
 else if(svLive(today)){const s=document.createElement("button");s.className="adstrip";s.id="adstrip";s.type="button";$("dirs").after(s);survey(s,today)}
 const nt=(typeof NOTICE!=="undefined"&&NOTICE.active)?(NOTICE[L]||NOTICE.az):"";
 if(nt){$("notice").textContent=nt;$("notice").hidden=false}}

// Son dayanacaq üçün: həmin stansiyaya çatan qatarlar (vaxt = çatma vaxtı)
function trainsArr(tb,si){const S=tb.s;
  return tb.tr.map(r=>{const times=r.slice(1),t=times[si];if(!t)return null;
    const idx=times.map((x,i)=>x?i:-1).filter(i=>i>=0),first=idx[0],last=idx[idx.length-1];
    return{no:r[0],t,m:toMin(t),times,from:S[first],to:S[last],end:times[last],start:times[first],firstI:first,lastI:last,skips:idx.length<last-first+1}
  }).filter(x=>x&&x.firstI<si).sort((a,b)=>a.m-b.m)}
function trainsAt(tb,si){const S=tb.s;
  return tb.tr.map(r=>{const times=r.slice(1),t=times[si];if(!t)return null;
    const idx=times.map((x,i)=>x?i:-1).filter(i=>i>=0),first=idx[0],last=idx[idx.length-1];
    return{no:r[0],t,m:toMin(t),times,from:S[first],to:S[last],end:times[last],firstI:first,lastI:last,skips:idx.length<last-first+1}
  }).filter(x=>x&&x.lastI>si).sort((a,b)=>a.m-b.m)}

// 02.01.2027 (Fəxrəddin müəllim): seçilmiş istiqamətin yazısı 3 dəfə yanıb-sönür, sonra sabit qalır — səhifə açılanda və xətt və ya istiqamət basılanda.
// Başqa səbəbdən yenidən çəkiləndə (dəqiqə dəyişəndə, stansiya seçiləndə) yanıb-sönmür.
var dirBlink=true;
function render(){
  document.querySelectorAll("[data-r]").forEach(s=>s.classList.toggle("on",s.dataset.r===st.region));
  fitRegion();  // aktiv ad yağlı olur, en dəyişir — yenidən ölç
  // Ölkədaxili bölmə: qatar kartları səhifənin özündədir (build.py yığır), burada yalnız göstərilir və gizlənir
  const dom=st.region==="dom";$("dom").hidden=!dom;if(svFace)svFace(dom);
  for(const el of [document.querySelector(".lines"),document.querySelector(".ctl"),$("gridwrap"),$("info"),document.querySelector("section.tt")])if(el)el.hidden=dom;
  $("notice").hidden=dom||!$("notice").textContent;
  // Reklam zolağı hər iki bölmədə görünür: Abşeronda istiqamətlərin altında, ölkədaxilidə kartların üstündə
  // 22.12.2026: Abşeron bölməsində reklam zolağı cədvəlin dərhal altındadır (yuxarıdakı düymələr blokunu pozmasın), ölkədaxilidə — kartların üstündə
  // 24.12.2026: ölkədaxilidə də reklam zolağı cədvəlin dərhal altındadır — onu renderDom() yerləşdirir
  const ad=$("adstrip");if(ad&&!dom){$("gridwrap").after(ad);ad.classList.add("out")}
  if(dom){renderDom();return}
  const tb=DATA[st.line+"_"+dayType()+"_"+st.dir],S=tb.s,far=FAR[st.line];
  // 24.12.2026 (Fəxrəddin müəllimin istəyi): Ölkədaxili bölməsi ilə simmetrik — 2 sətir, hər sətirdə xəttin iki istiqaməti:
  // 02.01.2027 (Fəxrəddin müəllimin seçimi, 1-ci variant): hər xəttin TAM adı ayrıca sətirdə, iri ("Bakı – PİRŞAĞI – Sumqayıt" — şəhərə yeni gələn
  // və ya xarici vətəndaş da başa düşsün), altında iki istiqamət düyməsi: "Bakıdan →" | "Sumqayıtdan →". Xətt və istiqamət bir toxunuşla seçilir.
  // Azərbaycan dilində i → İ (JS-in adi toUpperCase-i "PIRŞAĞI" yazardı).
  const UP=s=>(L==="az"?s.replace(/i/g,"İ"):s).toUpperCase();
  $("dirs").innerHTML=[["BPS","Pirşağı"],["BXS","Xırdalan"]].map(([l,s])=>{const full=[N("Bakı"),N(s),N("Sumqayıt")].join(" – ");
    return`<button class="dln" type="button" data-line="${l}" aria-pressed="${st.line===l}" aria-label="${esc(full)}"><span class="lbl">${esc(N("Bakı"))} – <span class="vn">${esc(UP(N(s)))}</span> – ${esc(N("Sumqayıt"))}</span></button>`
     +`<div class="drow">`+[["fromBaku",T.fromB],["toBaku",T.fromS]].map(([v,w])=>{const on=st.line===l&&st.dir===v;
      return`<button class="pill dbtn${on&&dirBlink?" blink":""}" type="button" data-dir="${v}" data-dl="${l}" aria-pressed="${on}" aria-label="${esc(w+" ("+full+")")}"><span class="lbl">${esc(w)}&nbsp;→</span></button>`}).join("")+"</div>"}).join("");
  dirBlink=false;fitDirs($("dirs"));
  renderGrid(tb);renderInfo(tb);fitBoard();
}

function renderGrid(tb){
  const S=tb.s,now=bakuNow(),nm=now.getHours()*60+now.getMinutes(),live=dayType()===todayType(),tail=S[S.length-1],si=S.indexOf(st.station);
  const cols=tb.tr.map(r=>{const ts=r.slice(1),idx=ts.map((x,i)=>x?i:-1).filter(i=>i>=0);return{no:r[0],ts,first:toMin(ts[idx[0]]),last:toMin(ts[idx[idx.length-1]]),end:S[idx[idx.length-1]]}})
    .sort((a,b)=>{for(let j=0;j<S.length;j++)if(a.ts[j]&&b.ts[j])return toMin(a.ts[j])-toMin(b.ts[j]);return a.first-b.first});
  const nextI=live?cols.findIndex(c=>c.last>=nm):-1;
  const cls=i=>(live&&(nextI<0||i<nextI)?"past":"")+(i===nextI?" nx":"");
  const head=`<tr><th class="c0">${T.station}<button class="fullbtn" data-full="1" type="button" title="${st.full?T.close:T.full}" aria-label="${st.full?T.close:T.full}">${st.full?"✕":"⛶"}</button></th>${cols.map((c,i)=>`<th class="${cls(i)}">${esc(c.no)}${c.end!==tail?`<small>${esc(f(T.till,{s:N(c.end)}))}</small>`:""}</th>`).join("")}</tr>`;
  // Qırmızı xana: seçilmiş stansiyaya gələn növbəti qatar indi haradadır
  let hi=-1,hj=-1;
  if(live){hi=si>=0?cols.findIndex(c=>c.ts[si]&&toMin(c.ts[si])>=nm):nextI;
    if(hi>=0){const ts=cols[hi].ts;ts.forEach((x,j)=>{if(x&&toMin(x)<=nm)hj=j});if(hj<0)hj=ts.findIndex(x=>x)}}
  const body=S.map((s,j)=>`<tr class="${j===si?"sel":""}"><th class="c0"><button class="stb" data-st="${esc(s)}" type="button">${j===si?"★ ":""}${esc(N(s))}</button></th>${cols.map((c,i)=>{const x=c.ts[j];return`<td class="${cls(i)}${i===hi&&j===hj?" here":""}">${x||"·"}</td>`}).join("")}</tr>`).join("");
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
  // 22.12.2026: "★ Mənim stansiyam" və "↑ Cədvələ qayıt" götürüldü; stansiyanın adı yağlı yaşıl
  const top=`<div class="infohead"><h2>${SN}</h2></div>`;
  const arrM=si===S.length-1,TA=arrM?trainsArr:trainsAt;  // son dayanacaq: qatarların çatma vaxtları
  const list=TA(tb,si),now=bakuNow(),nm=now.getHours()*60+now.getMinutes(),tt=todayType(),live=dayType()===tt;
  const nextI=live?list.findIndex(x=>x.m>=nm):-1;
  const tag=x=>{let s="";if(x.to!==tail)s+=`<span class="tag r">${esc(f(T.till,{s:N(x.to)}))}</span> `;if(x.firstI===si&&x.from!==S[0])s+=`<span class="tag">${T.here}</span> `;if(x.skips)s+=`<span class="tag">${T.exp}</span>`;return s};
  let b="",overSay="";
  if(!list.length)b=`<div class="k">${T.none}</div>`;
  else if(live&&nextI>=0){const x=list[nextI],left=x.m-nm,isLast=nextI===list.length-1;
    // 22.12.2026: qatarın nömrəsi, son mənzil və çatma vaxtı olan sətirlər götürüldü.
    // Yalnız qatar xəttin sonuna qədər getmirsə (məs. "Pirşağı-dək"), bu qısa qırmızı nişan saxlanılır — yoxsa adam səhv qatara minə bilər.
    // 23.12.2026: qatar xəttin sonuna qədər getmirsə — sətrin altında ayrıca, iri qırmızı qısa xəbərdarlıq: "Zabrat 2 stansiyasına dək" (⚠ işarəsi yoxdur — sadə dil)
    const early=!arrM&&x.to!==tail?`<div class="warn">${esc(f(T.onlyTo,{s:N(x.to).replace(/ /g,"\u00a0")}))}</div>`:"";
    // 22.12.2026, 4-cü düzəliş: "Növbəti qatar | 18:19 26 dəq sonra" bir sətirdə, "Sonrakılar: | 18:39 → Sumqayıt" ilə eyni iki sütunda (g2 cədvəli)
    b=`<div class="g2 lg"><div class="k nx">${arrM?T.nextArr:T.next}</div><div class="nxv"><span class="t">${x.t}</span><span class="cd"><span class="arw" aria-hidden="true">→</span> ${left===0?T.now:f(T.in,{d:dur(left)}).replace(/\d+/g,m=>`<b class="num">${m}</b>`)}</span></div>${early}${isLast?`<div class="lastw">⚠ ${T.lastTr}</div>`:""}`;
    if(CAN_SPEAK){const on=!!(VO&&VO.no===x.no&&VO.station===st.station),nx=list[nextI+1];
      b+=`<div class="span"><button class="vbtn" type="button" data-voice="${esc(x.no)}" data-vt="${x.t}" data-vn="${nx&&!arrM?nx.t:""}" data-va="${arrM?1:""}" data-vl="${isLast?1:""}" aria-pressed="${on}">${on?"🔊 "+T.vOff:"🔈 "+T.vOn}</button>${on?`<p class="vhint">${T.vHint}</p>`:""}</div>`}
    // 23.12.2026: Sonrakılar-da son məntəqə əvəzinə "→ XX dəq sonra" (yuxarıdakı kimi). Qatar xəttin sonuna qədər getmirsə — qırmızı "Pirşağı-dək" nişanı.
    const more=list.slice(nextI+1,nextI+3);if(more.length)b+=`<div class="sep"></div><div class="then"><span class="thl">${T.then}</span>${more.map(m=>`<span class="thi"><b>${m.t}</b> <span class="thcd">→ ${m.m-nm<=0?T.now:f(T.in,{d:dur(m.m-nm)}).replace(/\d+/g,q=>`<b class="tn">${q}</b>`)}</span>${m===list[list.length-1]?` <small class="lastm">${T.lastSh}</small>`:""}</span>${!arrM&&m.to!==tail?`<span class="warn w2">${esc(f(T.onlyToT,{t:m.t,s:N(m.to).replace(/ /g,"\u00a0")}))}</span>`:""}`).join("")}</div>`;
    b+=`</div>`}
  else if(live){const tm=new Date(now);tm.setDate(tm.getDate()+1);const ty=autoType(tm),tl=TA(DATA[st.line+"_"+ty+"_"+st.dir],si);
    overSay=f(arrM?T.sNoMoreArr:T.sNoMore,{s:N(st.station)})+(tl[0]?f(arrM?T.sTmrArr:T.sTmr,{t:tl[0].t}):"");
    b=`<div class="k">${esc(f(arrM?T.overArr:T.over,{s:N(st.station)}))}</div><div class="big"><span class="t">${tl[0]?tl[0].t:"—"}</span><span class="cd mute">${T.tmr}</span></div><div class="meta">${f(T.tmrNote,{t:ty==="work"?T.workl:T.nonl})}</div>${CAN_SPEAK?`<button class="vbtn" type="button" data-sayover="1">🔈 ${T.listen}</button>`:""}`}
  else b=`<div class="k">${dayType()==="work"?T.work:T.non}</div><div class="big"><span class="t">${list[0].t}</span><span class="cd mute">${T.first}</span></div><div class="meta">${T.last}: <strong>${list[list.length-1].t}</strong> · ${f(T.total,{n:list.length})}</div>`;
  // 22.12.2026: "Sonrakılar"dan aşağıda izah, çap və geri düymələri götürüldü.
  // Səhifənin altındakı "Stansiyalar" hissəsinin yerinə bütün qatarların siyahısı (əvvəlki kimi) qaytarıldı.
  const pastN=live?(nextI<0?list.length:nextI):0,canHide=pastN>0&&pastN<list.length,hide=canHide&&!st.past;
  const btn=canHide?`<div class="tr"><button data-past="1" class="morebtn">${st.past?T.hidePast:f(T.showPast,{n:pastN})}</button></div>`:"";
  const rows=list.length?btn+list.map((x,i)=>{if(hide&&i<pastN)return"";
    const c=["tr"];if(live&&i<pastN)c.push("past");if(i===nextI)c.push("next");if(st.open===x.no)c.push("open");
    const stops=x.times.map((t,j)=>t?`<li class="${j===si?"me":""}"><span>${esc(N(S[j]))}</span><span>${t}</span></li>`:"").join("");
    return`<div class="${c.join(" ")}"><button data-no="${esc(x.no)}" aria-expanded="${st.open===x.no}"><span class="tm">${x.t}</span><span class="info2"><b>${arrM?esc(N(x.from))+" →":"→ "+esc(N(x.to))}</b> · <span class="no">№ ${esc(x.no)}</span>${tag(x)?"<br>"+tag(x):""}</span><span class="ar">${arrM?T.dep+" "+x.start:T.arr+" "+x.end}</span></button><div class="stops"><ol>${stops}</ol></div></div>`}).join(""):"";
  const dest=N(st.dir==="fromBaku"?far:"Bakı");
  const pr=`<div class="printv"><h1>${esc(arrM?f(T.printArr,{s:N(st.station)}):f(T.printTitle,{s:N(st.station),d:dest}))}</h1>${["work","nonwork"].map(d=>{const l=TA(DATA[st.line+"_"+d+"_"+st.dir],si);
    return`<h2>${d==="work"?T.work:T.non} · ${l.length}</h2><ul>${l.map(x=>`<li>${x.t}${x.to!==tail?`<small>${esc(f(T.till,{s:N(x.to)}))}</small>`:""}</li>`).join("")}</ul>`}).join("")}<p>${T.printFoot}</p></div>`;
  $("info").innerHTML=top+`<section class="board" aria-live="polite"${overSay?` data-say="${esc(overSay)}"`:""}>${b}</section><div class="list">${rows}</div>`+pr;
}

// 2-ci sətir: [iş günü düyməsi] · tarix · həftənin neçənci günü (I–VII, bazar ertəsi = I): "Cümə – V gün" · günün statusu
const ROMAN=["VII","I","II","III","IV","V","VI"];
function tick(){const n=bakuNow(),y=n.getFullYear(),w=n.getDay();$("clock").textContent=pad(n.getHours())+":"+pad(n.getMinutes());
  // Statusu düymədir: bugünkü cədvəl — yaşıl; basanda digər cədvəl — boz; bir də basanda geri
  const tt=autoType(n),cur=dayType(),isT=cur===tt,why=w===6?T.sat:w===0?T.sun:T.hol;
  // "İş günü" — yaşıl, yağlı; "Qeyri-iş günü" — qırmızı, yağlı; mötərizədəki gün adı eyni rəngdə, adi şriftlə
  const loc=L==="az"?"az":L,ty=cur==="work"?T.workl:T.nonl,head=ty.charAt(0).toLocaleUpperCase(loc)+ty.slice(1);
  // 23.12.2026: gün adına həftənin sıra rəqəmi əlavə olundu (bazar ertəsi = I): "İş günü (çərşənbə – III gün)"; bayramda: "(bayram, çərşənbə – III gün)"
  // yer çatmasa "gün/день/day" sözü gizlənir (fitHead): "(понедельник – I)"
  const wdn=L==="en"?T.wd[w]:T.wd[w].toLocaleLowerCase(loc),ow=`<span class="opt">${L==="en"?T.dayW+"&nbsp;":"&nbsp;"+T.dayW}</span>`;
  const nth=" –&nbsp;"+(L==="en"?ow+ROMAN[w]:ROMAN[w]+ow);
  const par=!isT?"":esc(cur==="nonwork"&&w!==6&&w!==0?why+", "+wdn:wdn)+nth;
  // 22.12.2026: tarix 1-ci sətrə, loqonun yanına keçdi ("Qatarlar" sözünün yerinə); "Çərşənbə axşamı – II gün" sətri götürüldü
  $("date").textContent=pad(n.getDate())+"."+pad(n.getMonth()+1)+"."+y;
  $("today").innerHTML=`<button type="button" class="daybtn ${isT?(cur==="work"?"dw":"dn"):"alt"}" data-daytoggle="1" title="${T.sw}" aria-pressed="${!isT}"><b>${esc(head)}</b>${par?` <span class="par">(${par})</span>`:""} ⇄</button>`;fitHead()}

document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t||!t.closest("#app"))return;
  const d=t.dataset;let scrollTo=null;
  if(d.region)st.region=d.region;
  else if(d.swap==="region"){const sp=e.target.closest("[data-r]");st.region=sp?sp.dataset.r:(st.region==="abs"?"dom":"abs")}
  else if(d.swap==="line"||d.line){st.line=d.line||(st.line==="BPS"?"BXS":"BPS");st.station=has(st.line,st.station)?st.station:store.get(myKey(st.line),null);st.open=null;st.past=false;dirBlink=true}
  else if(d.dir){if(d.dl&&d.dl!==st.line){st.line=d.dl;st.station=has(st.line,st.station)?st.station:store.get(myKey(st.line),null);st.past=false}st.dir=d.dir;store.set("dir",st.dir);st.open=null;dirBlink=true}
  else if(d.voice){if(VO&&VO.no===d.voice&&VO.station===st.station)voiceOff();else voiceOn(d.voice,d.vt,d.vn,d.va,d.vl)}
  else if(d.sayover){const bd=$("info").querySelector(".board[data-say]");if(bd)say(bd.dataset.say);return}
  else if(d.daytoggle){st.day=st.day?null:(todayType()==="work"?"nonwork":"work");tick()}
  else if(d.st){st.station=d.st;store.set(myKey(st.line),d.st);st.open=null;st.past=false;st.keepScroll=true;if(st.full)st.full=false;scrollTo=$("adstrip")?"adstrip":"info"}
  else if(d.full){st.full=!st.full;st.keepScroll=true}
  else if(d.back)scrollTo="gridwrap";
  else if(d.print){try{window.print()}catch(err){}return}
  else if(d.past)st.past=!st.past;
  else if(d.no){st.open=st.open===d.no?null:d.no;st.keepScroll=true}
  else return;
  render();
  if(d.st)announce();
  if(scrollTo)setTimeout(()=>{try{$(scrollTo).scrollIntoView({behavior:"smooth",block:"start"})}catch(err){}},60);
});
// Səsli xəbər: düymə basılanda qalan dəqiqəni deyir; qatar stansiyaya daxil olanda (gedişdən ~45 san. əvvəl) xəbərdarlıq edir
// Azərbaycan səhifəsində telefon səsi müvəqqəti söndürülüb: telefonların çoxunda Azərbaycan/türk səsi yoxdur və mətn rus/ingilis səsi ilə qarışıq oxunurdu.
// Qadın səsi ilə hazır səs yazıları əlavə olunanda Azərbaycan səsi onlarla işləyəcək.
// 23.12.2026: Windows kompüterlərində səs söndürülür. Windows 7-də (köhnə Chrome 109 və yeni Supermium) brauzer mətni Windows-un səs sistemi ilə
// öz ana prosesində oxuyur və stansiya seçiləndə BÜTÜN brauzer bağlanırdı (rus və ingilis səhifələri). Supermium özünü Windows 10 kimi göstərə
// bildiyi üçün Windows versiyasını etibarlı bilmək olmur — ona görə Windows-da səs heç vaxt işə düşmür, səs sisteminə ümumiyyətlə toxunulmur.
// Səsli xəbər stansiyada smartfon üçündür: smartfonlar (Android, iPhone) dəyişmir.
const IS_WIN=/Windows/i.test(navigator.userAgent||"")||/^Win/i.test(navigator.platform||"");
const CAN_SPEAK=L!=="az"&&!IS_WIN&&"speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
let VO=null,WL=null;
// Azərbaycan dilində səs telefonlarda çox vaxt yoxdur, ona görə azərbaycanca mətn türk səsi ilə oxunur.
// Türk səsi ə, x, q hərflərini tanımır: onları türk oxunuşuna yaxın hərflərlə əvəz edirik (qatar → gatar, Xırdalan → Hırdalan).
const trSay=s=>s.replace(/ə/g,"e").replace(/Ə/g,"E").replace(/x/g,"h").replace(/X/g,"H").replace(/q/g,"g").replace(/Q/g,"G");
if(CAN_SPEAK)try{speechSynthesis.getVoices();speechSynthesis.addEventListener("voiceschanged",()=>{})}catch(e){}  // səslərin siyahısını əvvəlcədən yüklət
function pickVoice(){const vs=speechSynthesis.getVoices(),by=p=>vs.find(v=>v.lang&&v.lang.toLowerCase().replace("_","-").startsWith(p));
  return L==="az"?(by("tr")||by("az")):by(L)}
function say(text){if(!CAN_SPEAK)return;try{speechSynthesis.cancel();const v=pickVoice(),u=new SpeechSynthesisUtterance(L==="az"?trSay(text):text);
  u.lang=v?v.lang:({az:"tr-TR",ru:"ru-RU",en:"en-US"})[L];if(v)u.voice=v;u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
// Stansiya seçilən kimi növbəti qatara neçə dəqiqə qaldığını bir dəfə deyir. Davamı (qatar gələndə xəbərdarlıq) — «Səsli xəbər» düyməsi ilə.
function announce(){const box=$("info");if(!CAN_SPEAK||!box)return;const vb=box.querySelector(".vbtn[data-voice]"),bd=box.querySelector(".board[data-say]");
  if(vb){const left=Math.ceil(secLeft(vb.dataset.vt)/60);
    say((vb.dataset.va?f(T.sInArr,{s:N(st.station),m:minWords(Math.max(left,0))}):left<=0?T.sNow:f(T.sIn,{m:minWords(left)}))+(vb.dataset.vl?T.sLast:""))}
  else if(bd)say(bd.dataset.say)}
function minWords(n,acc){if(L==="ru"){const a=n%10,b=n%100;return n+" "+(a===1&&b!==11?(acc?"минуту":"минута"):a>=2&&a<=4&&(b<12||b>14)?"минуты":"минут")}
  if(L==="en")return n+(n===1?" minute":" minutes");return n+" dəqiqə"}
function secLeft(t){const n=bakuNow();return toMin(t)*60-(n.getHours()*3600+n.getMinutes()*60+n.getSeconds())}
function lockScreen(){try{if(navigator.wakeLock)navigator.wakeLock.request("screen").then(l=>{WL=l}).catch(()=>{})}catch(e){}}
function voiceOn(no,t,nx,arr,last){VO={no,t,nx,arr:!!arr,station:st.station,done:false};lockScreen();
  const left=Math.ceil(secLeft(t)/60);say((arr?f(T.sInArr,{s:N(st.station),m:minWords(Math.max(left,0))}):left<=0?T.sNow:f(T.sIn,{m:minWords(left)}))+(last?T.sLast:""));render()}
function voiceOff(){VO=null;try{if(CAN_SPEAK)speechSynthesis.cancel()}catch(e){}try{if(WL)WL.release()}catch(e){}WL=null;render()}
document.addEventListener("visibilitychange",()=>{if(VO&&document.visibilityState==="visible")lockScreen()});
setInterval(()=>{if(!VO)return;const s=secLeft(VO.t);
  if(!VO.done&&s<=45&&s>-30){VO.done=true;say(f(T.sArr,{s:N(VO.station)})+(VO.nx?f(T.sNext,{m:minWords(Math.max(1,Math.round(secLeft(VO.nx)/60)),1)}):""));try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
  else if(s<=-60)voiceOff()},1000);

document.addEventListener("keydown",e=>{if(e.key==="Escape"&&st.full){st.full=false;st.keepScroll=true;render()}});
// 02.01.2027 (Fəxrəddin müəllim): Abşeron lövhəsi (class "lg") — "Növbəti qatar" və "Sonrakılar" iri, altdakı siyahı kiçik (əvvəl əksinə idi).
// Vaxt və qalan müddət bir sətirdə; müddət uzundursa ("1 saat 10 dəq sonra") və yazını 20%-dən çox kiçiltmək lazım gəlsə — ayrıca sətrə, iri keçir (class "wrap").
// Hər sətir bir xətdə qalır; dar ekranda sığmasa, yalnız həmin qrupun yazısı eyni nisbətdə kiçilir (--a başlıq, --c müddət, --b sonrakılar, --w xəbərdarlıq).
function fitBig(g){const W=g.clientWidth,wd=e=>e.scrollWidth>e.clientWidth+1?e.scrollWidth:e.getBoundingClientRect().width;
  const fit=(v,els,min,lim)=>{let k=1;g.style.setProperty(v,"1");while(k>min&&els.some(e=>wd(e)>(lim||W))){k=Math.round((k-.02)*100)/100;g.style.setProperty(v,String(k))}return k};
  const q=s=>[...g.querySelectorAll(s)],nx=g.querySelector(".nxv"),t=g.querySelector(".nxv .t"),cd=g.querySelector(".nxv .cd");
  fit("--a",q(".k.nx"),.6);
  if(nx&&t&&cd){nx.classList.remove("wrap");const left=W-t.getBoundingClientRect().width-14;
    if(fit("--c",[cd],.8,left)<=.8&&cd.getBoundingClientRect().width>left){nx.classList.add("wrap");fit("--c",[cd],.6)}}
  const rw=q(".thi").map(r=>()=>[...r.children].filter(c=>!c.classList.contains("lastm")).reduce((s,c)=>s+c.getBoundingClientRect().width,12));
  let b=1;g.style.setProperty("--b","1");while(b>.6&&rw.some(f=>f()>W)){b=Math.round((b-.02)*100)/100;g.style.setProperty("--b",String(b))}
  fit("--w",q(".warn"),.55)}

// "Növbəti qatar / Sonrakılar" kartı ekrana sığmasa (dar ekran və ya telefonda iri yazı ayarı), bütün yazılar eyni nisbətdə kiçilir.
// Hər sətir bir xətdə qalır: əvvəl tam ölçü (--s=1) ilə enini ölçür, sığmırsa --s = mövcud en / lazım olan en.
function fitBoard(root){const g=document.querySelector((root||"#info")+" .g2");if(!g||!g.clientWidth)return;
  if(g.classList.contains("lg")){fitBig(g);return}
  g.style.setProperty("--s","1");const need=g.scrollWidth,have=g.clientWidth;
  if(need>have)g.style.setProperty("--s",Math.max(.45,have/need*.97).toFixed(3));
  // 23.12.2026: "XX dəq sonra"dakı rəqəm sətirdə qalan boş yerin hamısını tutana qədər böyüyür (ən çox 2,5 dəfə).
  // Qalan yazılar kiçilmir. Hər dəqiqə yenidən hesablanır, çünki mətn dəyişir ("2 saat 43 dəq" → "2 saat 42 dəq").
  g.style.setProperty("--n","1");g.style.setProperty("--n2","1");
  const gr=()=>g.getBoundingClientRect().right,wsum=a=>a.reduce((t,x)=>t+x.getBoundingClientRect().width,0);
  const cd=g.querySelector(".cd"),nums=[...g.querySelectorAll(".cd .num")];let n=1;
  if(cd&&nums.length){n=Math.min(2.5,1+Math.max(0,gr()-cd.getBoundingClientRect().right-6)/wsum(nums));g.style.setProperty("--n",n.toFixed(3))}
  // 23.12.2026: Sonrakılar-dakı rəqəmlər də boş yer qədər böyüyür — ən çox 2 dəfə və qırmızı rəqəmdən həmişə kiçik qalır
  const rows=[...g.querySelectorAll(".thi")];let n2=2;
  for(const r of rows){const t=[...r.querySelectorAll(".tn")],end=Math.max(...[...r.children].map(c=>c.getBoundingClientRect().right));if(t.length)n2=Math.min(n2,1+Math.max(0,gr()-end-6)/wsum(t))}
  if(rows.length){n2=Math.max(1,Math.min(n2,.85*26*n/15));g.style.setProperty("--n2",n2.toFixed(3))}
  for(let i=0;i<10&&g.scrollWidth>g.clientWidth&&(n>1||n2>1);i++){if(n2>1){n2=Math.max(1,n2-.1);g.style.setProperty("--n2",n2.toFixed(3))}else{n=Math.max(1,n-.1);g.style.setProperty("--n",n.toFixed(3))}}
  // 23.12.2026: "Zabrat 2 stansiyasına dək" — HƏMİŞƏ BİR SƏTİRDƏ. Yazı 1,5 dəfə iri; sığmasa 1,25 dəfəyə qədər kiçilir;
  // yenə sığmasa (iri yazılı telefon) — sola, "Sonrakılar:" yazısının altındakı boş yerə çəkilir; orada da sığmasa — sığana qədər kiçilir
  const gl=Math.min(...[...g.children].map(c=>c.offsetLeft));
  g.querySelectorAll(".warn").forEach(w=>{w.style.marginLeft="";w.style.minWidth="";w.style.whiteSpace="nowrap";w.style.setProperty("--w","1.5");
    // ölçü-yoxla dövrü: telefonun iri yazı ayarı ölçünü dəqiq proporsional dəyişməyə bilər, ona görə hər addımdan sonra yenidən ölçülür
    const room=w.classList.contains("w2")?Math.max(0,w.offsetLeft-gl):0;let k=1.5,x=0;
    for(let i=0;i<10;i++){const cw=w.clientWidth,sw=w.scrollWidth;if(sw<=cw)break;
      if(k>1.25)k=Math.max(1.25,k*cw/sw*.98);
      else if(x<room){x=Math.min(room,x+Math.ceil(sw-cw)+2);w.style.marginLeft=-x+"px";w.style.minWidth=`calc(100% + ${x}px)`;continue}
      else k=k*cw/sw*.98;
      w.style.setProperty("--w",k.toFixed(3))}})}
// 23.12.2026: "İş günü (…) ⇄" sətri tarixin altından başlayır. Sığmasa (rus, ingilis dili, iri yazı), yazı KİÇİLMİR —
// sətir sığana qədər sola sürüşür (ən çox ekranın sol kənarına qədər). Orada da sığmasa, alt sətrə keçir.
function fitHead(){const n=document.querySelector(".nowline"),d=document.querySelector(".daybtn");if(!n||!d||!n.clientWidth)return;
  n.style.marginLeft="0";d.style.whiteSpace="";d.classList.remove("short");
  // ölçülər səhifənin öz piksellərində (offsetWidth/offsetLeft): böyütmə və iri yazı ayarı ölçməni pozmur
  const need=d.offsetWidth,have=n.clientWidth;if(need<=have)return;
  const b=document.querySelector(".top>.brand"),room=Math.max(0,n.offsetLeft-(b?b.offsetLeft:n.offsetLeft));
  let nd=need;if(nd>have+room){d.classList.add("short");nd=d.offsetWidth}
  n.style.marginLeft=-Math.min(room,Math.ceil(nd-have)+2)+"px";
  if(nd>have+room)d.style.whiteSpace="normal"}
// 23.12.2026: ABŞERON ⇄ ÖLKƏDAXİLİ düyməsi — yazı kiçilmir. Tam ad bir sətrə sığmasa, "qatarlar"/"trains" sözləri gizlənir.
function fitRegion(){const r=document.querySelector(".regionrow"),g=$("regbtn");if(!r||!g||!r.clientWidth)return;
  g.classList.remove("short","wrap");if(g.scrollWidth<=r.clientWidth)return;
  g.classList.add("short");if(g.scrollWidth>r.clientWidth)g.classList.add("wrap")}
addEventListener("resize",()=>{fitHead();fitRegion();fitBoard()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{fitHead();fitRegion();fitBoard()});
fitRegion();
tick();render();
let lm=-1;setInterval(()=>{const n=bakuNow();if(n.getMinutes()!==lm){lm=n.getMinutes();tick();if(!st.open&&!st.full){st.keepScroll=true;render()}}},5000);
if("serviceWorker" in navigator&&location.protocol==="https:"&&!location.hostname.endsWith("claude.ai")&&!location.hostname.includes("claudeusercontent"))navigator.serviceWorker.register(CFG.root+"sw.js").catch(()=>{});
}
