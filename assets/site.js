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
    hdr.innerHTML=`<div class="wrap"><a class="logo" href="${pre}"><i></i>Qanday ishlaydi</a>
    <nav class="hnav" aria-label="Sohalar">${SOHALAR.filter(x=>x.slug===here).map(x=>`<a href="${pre}sohalar/${x.slug}/"${x.slug===here?' class="on" aria-current="page"':''}>${esc(x.t)}</a>`).join('')}<a href="${pre}#sohalar">Barcha sohalar</a></nav>
    <button class="tbtn" id="tbtn" aria-label="Yorug'/qorong'i rejim">◐</button></div>`;
    document.getElementById('tbtn').onclick=()=>{const n=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=n;try{localStorage.setItem('qi-theme',n)}catch(e){}};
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
