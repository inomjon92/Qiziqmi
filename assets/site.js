// Umumiy: sohalar ro'yxati, sarlavha, fon, animatsiyalar
window.SOHALAR = [
  {slug:'kompyuter',t:'Kompyuter',s:'Protsessor, xotira, turlari',ready:true},
  {slug:'smartfon',t:'Smartfon',s:'Ekran, chip, aloqa',ready:true},
  {slug:'mikrochip',t:'Mikrochip',s:'Kremniydan protsessorgacha',ready:true},
  {slug:'avtomobil',t:'Avtomobil',s:'Ichki yonuv, elektr, gibrid',ready:true},
  {slug:'batareyalar',t:'Batareyalar',s:'Litiy-ion va kelajak',ready:true},
  {slug:'aes',t:'Atom elektr stansiyasi',s:'Reaktor, bug\', turbina',ready:true},
  {slug:'yadro',t:'Yadro texnologiyasi',s:'Bo\'linish va sintez',ready:true},
  {slug:'quyosh-shamol',t:'Quyosh va shamol',s:'Panel, turbina, energiya',ready:true},
  {slug:'samolyot',t:'Samolyot',s:'Ko\'tarish kuchi, dvigatel',ready:true},
  {slug:'raketa',t:'Raketa',s:'Reaktiv harakat, orbita',ready:true},
  {slug:'gps',t:'Sun\'iy yo\'ldosh va GPS',s:'Orbita, atom soati',ready:true},
  {slug:'internet',t:'Internet',s:'Paketlar, optik tola',ready:true},
  {slug:'bankomat',t:'Bankomat',s:'Karta, PIN, pul kassetalari',ready:true},
  {slug:'suniy-intellekt',t:'Sun\'iy intellekt',s:'Neyron tarmoqlar',ready:true},
  {slug:'kvant-kompyuter',t:'Kvant kompyuter',s:'Kubitlar, superpozitsiya',ready:true},
  {slug:'robotlar',t:'Robotlar',s:'Sensor, miya, harakat',ready:true},
  {slug:'3d-printer',t:'3D printer',s:'Qatlam-qatlam ishlab chiqarish',ready:true},
  {slug:'tibbiy-texnika',t:'Tibbiy texnika',s:'MRT, rentgen, UZI',ready:true}
];
{
  const root=document.documentElement;
  try{const t=localStorage.getItem('qi-theme');if(t)root.dataset.theme=t;}catch(e){}
  const here=document.body.dataset.slug||'';
  const pre=document.body.dataset.root||'/';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const hdr=document.getElementById('hdr');
  if(hdr){
    hdr.className='hdr';
    const ready=SOHALAR.filter(x=>x.ready);
    hdr.innerHTML=`<div class="wrap"><button class="burger" id="burger" aria-label="Bo'limlar menyusi" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span></button>
    <a class="logo" href="${pre}"><i></i><span>Qanday <em>ishlaydi</em></span></a>
    <nav class="hnav" aria-label="Sohalar">${SOHALAR.filter(x=>x.slug===here).map(x=>`<a href="${pre}sohalar/${x.slug}/" class="on" aria-current="page">${esc(x.t)}</a>`).join('')}<a href="${pre}#sohalar">Barcha sohalar</a></nav>
    <button class="tbtn" id="tbtn" aria-label="Yorug'/qorong'i rejim">◐</button></div><div class="sprog" id="sprog"></div>`;
    document.getElementById('tbtn').onclick=()=>{const n=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=n;try{localStorage.setItem('qi-theme',n)}catch(e){}};
    // menyu
    const dr=document.createElement('div');
    dr.id='drawer';dr.className='drawer';dr.setAttribute('role','dialog');dr.setAttribute('aria-modal','true');dr.setAttribute('aria-label','Bo\'limlar');
    dr.innerHTML=`<div class="dr-bg" data-close></div><aside class="dr-panel">
      <div class="dr-top"><a class="logo" href="${pre}"><i></i><span>Qanday <em>ishlaydi</em></span></a><button class="dr-x" data-close aria-label="Yopish">✕</button></div>
      <label class="dr-search"><input id="drq" type="search" placeholder="Sohani qidiring…" autocomplete="off"><kbd>/</kbd></label>
      <a class="dr-home${here?'':' on'}" href="${pre}">Bosh sahifa</a>
      <div class="dr-h">Sohalar · ${ready.length}</div>
      <ul class="dr-list" id="drl">${SOHALAR.map((x,i)=>`<li data-q="${esc((x.t+' '+x.s).toLowerCase())}"><a href="${pre}sohalar/${x.slug}/"${x.slug===here?' class="on" aria-current="page"':''}><b>${String(i+1).padStart(2,'0')}</b><span>${esc(x.t)}<small>${esc(x.s)}</small></span></a></li>`).join('')}</ul>
      <p class="dr-empty" id="dre" hidden>Hech narsa topilmadi</p>
    </aside>`;
    document.body.appendChild(dr);
    const bg=document.getElementById('burger'),q=dr.querySelector('#drq');
    const open=v=>{dr.classList.toggle('open',v);bg.classList.toggle('x',v);bg.setAttribute('aria-expanded',v);document.documentElement.classList.toggle('noscroll',v);if(v){setTimeout(()=>q.focus(),180);const on=dr.querySelector('.dr-list a.on');on&&on.scrollIntoView({block:'center'})}else bg.focus()};
    bg.onclick=()=>open(!dr.classList.contains('open'));
    dr.addEventListener('click',e=>{if(e.target.closest('[data-close]'))open(false)});
    q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let n=0;dr.querySelectorAll('.dr-list li').forEach(li=>{const ok=!v||li.dataset.q.includes(v);li.hidden=!ok;if(ok)n++});dr.querySelector('#dre').hidden=n>0});
    q.addEventListener('keydown',e=>{if(e.key==='Enter'){const a=dr.querySelector('.dr-list li:not([hidden]) a');if(a)location.href=a.href}});
    addEventListener('keydown',e=>{if(e.key==='Escape'&&dr.classList.contains('open'))open(false);else if((e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();open(true)}});
    // skroll: progress, ixcham sarlavha, yuqoriga tugmasi
    const sp=document.getElementById('sprog');
    const up=document.createElement('button');up.className='totop';up.setAttribute('aria-label','Yuqoriga');up.innerHTML='↑';document.body.appendChild(up);
    up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
    const onS=()=>{const h=document.documentElement.scrollHeight-innerHeight;const p=h>0?scrollY/h:0;sp.style.transform=`scaleX(${p})`;hdr.classList.toggle('mini',scrollY>40);up.classList.toggle('show',scrollY>innerHeight)};
    addEventListener('scroll',onS,{passive:true});onS();
  }
  const ft=document.getElementById('ftr');
  if(ft)ft.innerHTML=`<div class="wrap"><span>© ${new Date().getFullYear()} Qanday ishlaydi — ta'limiy loyiha</span><span>Raqamlar taxminiy; model va ishlab chiqaruvchiga qarab farq qiladi.</span></div>`;

  // yulduzlar foni
  const cv=document.getElementById('stars');
  if(cv&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const x=cv.getContext('2d');let W,H,P=[];
    const rs=()=>{W=cv.width=innerWidth*devicePixelRatio;H=cv.height=innerHeight*devicePixelRatio;P=Array.from({length:Math.min(140,innerWidth/8)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,v:Math.random()*.25+.05}))};
    rs();addEventListener('resize',rs);
    const tick=()=>{x.clearRect(0,0,W,H);const light=root.dataset.theme==='light';x.fillStyle=light?'rgba(0,80,160,.35)':'rgba(180,230,255,.8)';for(const p of P){p.y-=p.v;if(p.y<0)p.y=H;x.beginPath();x.arc(p.x,p.y,p.r*devicePixelRatio,0,7);x.fill()}requestAnimationFrame(tick)};tick();
  }
  // paydo bo'lish
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
  // mobil jadval yorliqlari
  document.querySelectorAll('table.stack').forEach(t=>{if(!t.rows.length)return;const h=[...t.rows[0].cells].map(c=>c.textContent);for(const r of [...t.rows].slice(1))[...r.cells].forEach((c,i)=>c.dataset.l=h[i]||'')});
}
