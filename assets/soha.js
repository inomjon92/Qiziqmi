// Soha sahifasini window.SOHA ma'lumotidan quradi
{
const D=window.SOHA,S=window.SOHALAR,M=document.getElementById('soha');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const idx=S.findIndex(x=>x.slug===D.slug),nx=S[idx+1];
const nn=String(idx+1).padStart(2,'0');
document.title=D.title+' qanday ishlaydi — Qanday ishlaydi';
const sec=(id,kick,title,lead,body)=>`<section class="wrap rv"${id?` id="${id}"`:''}><span class="kick">${esc(kick)}</span><h2>${esc(title)}</h2>${lead?`<p class="lead">${esc(lead)}</p>`:''}${body}</section>`;
let h='';
// hero
h+=`<section class="wrap hero"><div><span class="kick">Soha ${nn} / ${S.length}</span>
<h1>${esc(D.title)} <span class="grad">${esc(D.h1b||'qanday ishlaydi')}</span></h1>
<p class="lead" style="margin-top:18px">${esc(D.lead)}</p>
<div class="ctl"><a class="btn" href="#daraja">Noldan boshlash</a><a class="btn ghost" href="#viktorina">Viktorina</a></div>
<div class="stats">${D.stats.map(s=>`<div class="stat"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div></div>
<div class="fig" aria-hidden="true">${D.hero}</div></section>`;
// darajalar
h+=sec('daraja','Noldan murakkabgacha','Uch darajada tushuntirish','Avval oddiy so\'zlar bilan, keyin mexanizm, oxirida muhandislik va fizika.',
`<div class="lv-tabs" role="tablist">${D.levels.map((l,i)=>`<button role="tab" data-i="${i}" aria-selected="${i===0}"><b>${i+1}</b>${esc(l[0])}</button>`).join('')}</div><div class="panel glow" id="lvp" role="tabpanel"></div>`);
// tuzilish
if(D.parts)h+=sec('tuzilish','Ichki tuzilish',D.parts.title||'Qismni bosing',D.parts.lead||'Sxemadagi qismni bosing — u nima qilishini ko\'rasiz.',
`<div class="g2" style="margin-top:24px"><div class="panel glow"><div class="fig" style="min-height:400px">${D.parts.svg}</div></div><div class="panel info" id="info" aria-live="polite"></div></div>`);
// ishlash
h+=sec('ishlash','Ishlash prinsipi',D.howTitle||'Qadamma-qadam','',`<div class="${D.extra?'g2':''}" style="margin-top:20px"><div class="panel"><ol class="steps">${D.how.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>${D.extra?`<div class="panel glow" id="extra"><span class="kick">${esc(D.extra.kick||'Sinab ko\'ring')}</span><h3 style="font-size:22px">${esc(D.extra.title)}</h3>${D.extra.lead?`<p style="color:var(--mute)">${esc(D.extra.lead)}</p>`:''}<div id="exb">${D.extra.html}</div></div>`:''}</div>`);
// tarix
if(D.timeline)h+=sec('','Tarix',D.tlTitle||'Qanday paydo bo\'lgan','',`<div class="tl" id="tl">${D.timeline.map(t=>`<div class="panel it"><div class="y">${esc(t[0])}</div><b>${esc(t[1])}</b><p>${esc(t[2])}</p></div>`).join('')}</div><div class="tlnav"><button class="btn ghost" id="tlp" aria-label="Oldingi">←</button><button class="btn ghost" id="tln" aria-label="Keyingi">→</button></div>`);
// yasalish
h+=sec('yasalish','Qanday yasaladi',D.makeTitle||'Ishlab chiqarish bosqichlari',D.makeLead||'',`<div class="mk">${D.make.map((m,i)=>`<div class="panel"><div class="no">${String(i+1).padStart(2,'0')}</div><h3>${esc(m[0])}</h3><p>${esc(m[1])}</p></div>`).join('')}</div>`);
// turlari
const T=D.types;
h+=sec('turlari','Turlari',D.typesTitle||'Turlari va taqqoslash','',`<div class="panel scroll" style="margin-top:20px"><table class="stack"><thead><tr>${T[0].map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${T.slice(1).map(r=>`<tr>${r.map((c,i)=>`<td data-l="${esc(T[0][i])}">${i?esc(c):'<b>'+esc(c)+'</b>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
// faktlar
h+=sec('','Qiziq faktlar','Bilasizmi?','',`<div class="facts">${D.facts.map(f=>`<div class="panel"><b>${esc(f[0])}</b><p>${esc(f[1])}</p></div>`).join('')}</div>`);
// video
const V=D.videos||[];
h+=sec('video','Video','Ko\'rib o\'rganing','',`<div class="vid">${V.length?V.map(v=>`<div><div class="frame">${v[0][0]==='/'?`<video src="${esc(v[0])}" poster="${esc(v[0].replace(/\.mp4$/,'.jpg'))}" controls preload="none" playsinline></video>`:`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v[0])}" title="${esc(v[1])}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`}</div><p style="margin-top:8px;font-weight:600">${esc(v[1])}</p></div>`).join(''):(D.videoTitles||[]).map(t=>`<div><div class="frame"><div class="empty"><i>▶</i><span>Video tayyorlanmoqda</span></div></div><p style="margin-top:8px;font-weight:600">${esc(t)}</p></div>`).join('')}</div>`);
// viktorina
h+=sec('viktorina','Viktorina','Bilimingizni sinang','',`<div class="panel glow" id="quiz" style="margin-top:20px"></div>`);
// lug'at
h+=sec('','Lug\'at','Atamalar','',`<dl class="gl">${D.glossary.map(g=>`<div class="panel"><dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd></div>`).join('')}</dl>`);
// keyingi
h+=`<section class="wrap"><div class="panel next">${nx?`<div><span class="tag">Keyingi soha · ${String(idx+2).padStart(2,'0')}</span><h3 style="font-size:26px;margin:6px 0 0">${esc(nx.t)} qanday ishlaydi</h3></div><a class="btn" href="/sohalar/${nx.slug}/">Davom etish →</a>`:`<div><span class="tag">Oxirgi soha</span><h3 style="font-size:26px;margin:6px 0 0">Barcha sohalar</h3></div><a class="btn" href="/#sohalar">Bosh sahifa →</a>`}</div></section>`;
M.innerHTML=h;

// darajalar
const lvp=document.getElementById('lvp');
const showLv=i=>{const l=D.levels[i];document.querySelectorAll('.lv-tabs button').forEach(b=>b.setAttribute('aria-selected',+b.dataset.i===i));
  lvp.innerHTML=`<div class="lv"><div>${l[1].map(p=>`<p>${esc(p)}</p>`).join('')}</div><div class="side"><h3>${esc(l[2])}</h3><ul>${l[3].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`;};
document.querySelector('.lv-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showLv(+b.dataset.i)});
showLv(0);
// tuzilish
if(D.parts){const I=D.parts.items,info=document.getElementById('info');
  const show=k=>{const p=I[k];if(!p)return;document.querySelectorAll('.hot').forEach(x=>x.classList.toggle('on',x.dataset.k===k));
    info.innerHTML=`<span class="kick">Tanlangan qism</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p>${p[2]&&p[2].length?`<dl class="spec">${p[2].map(r=>`<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>`:''}${p[3]?`<p style="margin-top:14px;color:var(--mute)">${esc(p[3])}</p>`:''}`;};
  document.querySelectorAll('.hot').forEach(x=>{x.setAttribute('tabindex','0');x.setAttribute('role','button');x.addEventListener('click',()=>show(x.dataset.k));x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(x.dataset.k)}})});
  show(D.parts.first||Object.keys(I)[0]);}
// tarix
const tl=document.getElementById('tl');
if(tl){document.getElementById('tlp').onclick=()=>tl.scrollBy({left:-280,behavior:RM?'auto':'smooth'});document.getElementById('tln').onclick=()=>tl.scrollBy({left:280,behavior:RM?'auto':'smooth'});}
// interaktiv
if(D.extra&&D.extra.init){try{D.extra.init(document.getElementById('exb'),{esc,RM})}catch(e){console.error(e)}}
// viktorina
const Q=D.quiz;let qi=0,sc=0;const z=document.getElementById('quiz');
const drawQ=()=>{
  if(qi>=Q.length){const t=sc>=Q.length-1?'Ajoyib! Siz haqiqiy mutaxassissiz.':sc>=Q.length*.6?'Yaxshi natija!':'Sahifani yana bir ko\'rib chiqing.';
    z.innerHTML=`<div class="pbar"><i style="width:100%"></i></div><p class="q">Natija: <span class="grad">${sc} / ${Q.length}</span></p><p>${t}</p><button class="btn" id="qre">Qaytadan</button>`;document.getElementById('qre').onclick=()=>{qi=0;sc=0;drawQ()};return;}
  const [q,o]=Q[qi];
  z.innerHTML=`<div class="pbar"><i style="width:${qi/Q.length*100}%"></i></div><p style="margin:12px 0 0;color:var(--mute);font-size:14px">Savol ${qi+1} / ${Q.length}</p><p class="q">${esc(q)}</p><div class="opts">${o.map((a,i)=>`<button data-i="${i}">${esc(a)}</button>`).join('')}</div><p class="ex" id="qex"></p>`;
  z.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const r=Q[qi][2];if(+b.dataset.i===r)sc++;
    z.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(+x.dataset.i===r)x.classList.add('ok');else if(x===b)x.classList.add('no')});
    document.getElementById('qex').textContent=Q[qi][3]||'';setTimeout(()=>{qi++;drawQ()},1800)});
};
drawQ();
// paydo bo'lish
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
M.querySelectorAll('.rv').forEach(el=>io.observe(el));
}
