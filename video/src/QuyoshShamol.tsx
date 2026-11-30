import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const SUN = '#ffe27a', OR = '#ffb03e';

/* 1. Fotoeffekt */
const Photo: React.FC = () => {
  const f = useCurrentFrame();
  const X = 460, W = 1000, Y = 420;
  const photons = Array.from({length: 6}).map((_, i) => {
    const t = ((f + i * 22) % 130) / 60;
    return {x: X + 120 + i * 150, t};
  });
  return (
    <AbsoluteFill>
      <Title k="01 · FOTOEFFEKT" t="Yorug'lik elektronni uradi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x={X} y={Y} width={W} height="110" fill="rgba(62,232,255,.18)" stroke={C} strokeWidth="3" />
        <rect x={X} y={Y + 110} width={W} height="230" fill="rgba(255,61,154,.14)" stroke={M} strokeWidth="3" />
        <text x={X - 20} y={Y + 65} textAnchor="end" fontFamily={H} fontWeight="800" fontSize="34" fill={C}>n</text>
        <text x={X - 20} y={Y + 235} textAnchor="end" fontFamily={H} fontWeight="800" fontSize="34" fill={M}>p</text>
        <line x1={X} y1={Y + 110} x2={X + W} y2={Y + 110} stroke={SUN} strokeWidth="4" strokeDasharray="10 8" />
        <text x={X + W + 20} y={Y + 118} fontFamily={MONO} fontSize="24" fill={SUN}>p-n o'tish</text>
        {photons.map((p, i) => {
          if (p.t < 1) {
            const y = 220 + p.t * (Y + 150 - 220);
            return <g key={i}><path d={`M ${p.x - 10} ${y - 40} q 10 10 0 20 q -10 10 0 20`} fill="none" stroke={SUN} strokeWidth="4" /><circle cx={p.x} cy={y} r="8" fill={SUN} style={{filter: `drop-shadow(0 0 10px ${SUN})`}} /></g>;
          }
          const k = Math.min(1, p.t - 1);
          return (
            <g key={i}>
              <circle cx={p.x} cy={Y + 150 - k * 110} r="11" fill={C} style={{filter: `drop-shadow(0 0 8px ${C})`}} />
              <circle cx={p.x} cy={Y + 150 + k * 130} r="11" fill="none" stroke={M} strokeWidth="4" />
            </g>
          );
        })}
        <path d={`M ${X + 40} ${Y} V ${Y - 60} H ${X + W + 120} V ${Y + 380} H ${X + 40} V ${Y + 340}`} fill="none" stroke="#3a4a6a" strokeWidth="6" />
        <circle cx={X + W + 120} cy={Y + 160} r="34" fill={SUN} opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 10))} style={{filter: `drop-shadow(0 0 20px ${SUN})`}} />
      </svg>
      <div style={{position: 'absolute', left: 140, top: 820, fontFamily: MONO, fontSize: 26, color: MU}}><span style={{color: C}}>●</span> elektron  <span style={{color: M}}>○</span> teshik</div>
      <Caps items={[[10, "Quyosh paneli kremniydan: yuqorisi n-qatlam, pastki qismi p-qatlam."], [130, "Foton urilganda elektron bo'shaydi va «teshik» qoladi."], [250, "p-n o'tishdagi maydon ularni ikki tomonga ajratadi — zanjirda tok oqadi."]]} />
    </AbsoluteFill>
  );
};

/* 2. Panel va burchak */
const Panel: React.FC = () => {
  const f = useCurrentFrame();
  const ang = interpolate(f, [40, 200, 300], [60, 0, 30], {...clamp, easing: Easing.inOut(Easing.quad)});
  const eff = Math.cos((ang * Math.PI) / 180);
  const P = Math.round(400 * eff);
  return (
    <AbsoluteFill>
      <Title k="02 · PANEL" t="Burchak muhim" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <circle cx="420" cy="300" r="70" fill={SUN} style={{filter: `drop-shadow(0 0 40px ${SUN})`}} />
        {Array.from({length: 5}).map((_, i) => <line key={i} x1={470 + i * 30} y1={340 + i * 10} x2={760 + i * 30} y2={600 + i * 10} stroke={SUN} strokeOpacity=".5" strokeWidth="3" strokeDasharray="12 10" strokeDashoffset={-f * 3} />)}
        <g transform={`rotate(${ang - 42} 820 640)`}>
          <rect x="620" y="620" width="400" height="40" rx="6" fill="#1b3a6b" stroke={C} strokeWidth="3" />
          {Array.from({length: 8}).map((_, i) => <line key={i} x1={620 + i * 50} y1="620" x2={620 + i * 50} y2="660" stroke={C} strokeOpacity=".5" />)}
        </g>
        <line x1="820" y1="660" x2="820" y2="820" stroke="#3a4a6a" strokeWidth="10" />
      </svg>
      <div style={{position: 'absolute', left: 1160, top: 340, fontFamily: H, color: TX}}>
        <div style={{fontSize: 30, color: MU}}>nur tushish burchagi</div>
        <div style={{fontWeight: 900, fontSize: 80, color: ang < 10 ? L : OR}}>{Math.round(ang)}°</div>
        <div style={{fontSize: 30, color: MU, marginTop: 20}}>400 Vt panel beradi</div>
        <div style={{fontWeight: 900, fontSize: 80, color: L}}>{P} Vt</div>
      </div>
      <Caps items={[[10, "Yacheykalar ketma-ket ulanib panel hosil qiladi: 30–50 V doimiy kuchlanish."], [130, "Nur panelga tik tushsa, eng ko'p energiya olinadi. Qiya tushsa — kamroq."], [260, "Yaxshi panel tushgan yorug'likning 20–24% ini elektrga aylantiradi."]]} />
    </AbsoluteFill>
  );
};

/* 3. Invertor */
const Inverter: React.FC = () => {
  const f = useCurrentFrame();
  const wave = Array.from({length: 100}).map((_, i) => `${1180 + i * 6},${560 - Math.sin(f / 6 - i * 0.12) * 130}`).join(' ');
  return (
    <AbsoluteFill>
      <Title k="03 · INVERTOR" t="Doimiy tok → o'zgaruvchan" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1="200" y1="560" x2="740" y2="560" stroke="#3a4a6a" strokeWidth="2" />
        <line x1="200" y1="440" x2="740" y2="440" stroke={C} strokeWidth="6" style={{filter: `drop-shadow(0 0 8px ${C})`}} />
        <text x="470" y="400" textAnchor="middle" fontFamily={MONO} fontSize="28" fill={C}>panel: doimiy tok (DC)</text>
        <rect x="800" y="440" width="300" height="240" rx="24" fill="#0d1526" stroke={M} strokeWidth="4" style={{filter: `drop-shadow(0 0 20px ${M}66)`}} />
        <text x="950" y="555" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="40" fill={TX}>Invertor</text>
        <text x="950" y="600" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={M}>~97% FIK</text>
        <line x1="1180" y1="560" x2="1780" y2="560" stroke="#3a4a6a" strokeWidth="2" />
        <polyline points={wave} fill="none" stroke={L} strokeWidth="5" style={{filter: `drop-shadow(0 0 8px ${L})`}} />
        <text x="1480" y="380" textAnchor="middle" fontFamily={MONO} fontSize="28" fill={L}>tarmoq: 220 V · 50 Gs (AC)</text>
      </svg>
      <Caps items={[[10, "Panel doimiy tok beradi, uy va tarmoq esa o'zgaruvchan tok bilan ishlaydi."], [130, "Invertor tranzistorlar bilan tokni sekundiga minglab marta almashtirib, sinusoida yasaydi."], [250, "Ortiqcha elektr tarmoqqa beriladi yoki batareyada saqlanadi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Shamol turbinasi */
const Turbine: React.FC = () => {
  const f = useCurrentFrame();
  const a = f * 2.2;
  const cx = 620, cy = 500;
  const cut = f > 180;
  return (
    <AbsoluteFill>
      <Title k="04 · SHAMOL TURBINASI" t="Qanot → val → generator" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {Array.from({length: 6}).map((_, i) => <line key={i} x1={100 + ((f * 6 + i * 90) % 300)} y1={260 + i * 40} x2={160 + ((f * 6 + i * 90) % 300)} y2={260 + i * 40} stroke={C} strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />)}
        <polygon points={`${cx - 14},${cy} ${cx + 14},${cy} ${cx + 26},860 ${cx - 26},860`} fill="#8ea3c4" />
        <g transform={`rotate(${a} ${cx} ${cy})`}>
          {[0, 120, 240].map((r) => <path key={r} d={`M ${cx} ${cy} q 20 -90 0 -220 q -14 120 0 220`} fill="#e8f1ff" transform={`rotate(${r} ${cx} ${cy})`} />)}
        </g>
        <rect x={cx - 10} y={cy - 40} width="190" height="80" rx="30" fill="#0d1526" stroke={TX} strokeWidth="4" />
        <circle cx={cx} cy={cy} r="24" fill={TX} />
        {cut && (
          <g opacity={interpolate(f, [180, 210], [0, 1], clamp)}>
            <line x1={cx + 180} y1={cy} x2="1060" y2="420" stroke={MU} strokeDasharray="8 8" />
            <rect x="1060" y="300" width="720" height="260" rx="30" fill="#0d1526" stroke={C} strokeWidth="4" />
            <line x1="1100" y1="430" x2="1740" y2="430" stroke={TX} strokeWidth="10" />
            <rect x="1250" y="370" width="150" height="120" rx="14" fill={`${OR}26`} stroke={OR} strokeWidth="4" />
            <text x="1325" y="520" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={OR}>reduktor</text>
            <rect x="1520" y="360" width="180" height="140" rx="14" fill={`${L}26`} stroke={L} strokeWidth="4" />
            <text x="1610" y="530" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={L}>generator</text>
            <text x="1420" y="610" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="30" fill={TX}>~15 ayl/min → ~1 500 ayl/min</text>
          </g>
        )}
      </svg>
      <Caps items={[[10, "Shamol qanotlarni itaradi: ular samolyot qanotiga o'xshash ko'tarish kuchi bilan aylanadi."], [180, "Gondola ichida reduktor sekin aylanishni tezlashtiradi, generator esa elektr beradi."], [290, "Bitta zamonaviy turbina 3–15 MVt quvvatga ega, qanoti 100 m dan uzun bo'lishi mumkin."]]} />
    </AbsoluteFill>
  );
};

/* 5. v³ qonuni */
const Cube: React.FC = () => {
  const f = useCurrentFrame();
  const vs = [4, 6, 8, 10, 12];
  return (
    <AbsoluteFill>
      <Title k="05 · SHAMOL TEZLIGI" t="Tezlik ×2 → quvvat ×8" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1="260" y1="780" x2="1200" y2="780" stroke="#3a4a6a" strokeWidth="3" />
        {vs.map((v, i) => {
          const hh = interpolate(f, [20 + i * 25, 60 + i * 25], [0, (v ** 3 / 1728) * 500], {...clamp, easing: Easing.out(Easing.cubic)});
          return (
            <g key={v}>
              <rect x={300 + i * 180} y={780 - hh} width="120" height={hh} rx="10" fill={`${C}33`} stroke={C} strokeWidth="3" />
              <text x={360 + i * 180} y="818" textAnchor="middle" fontFamily={MONO} fontSize="26" fill={MU}>{v} m/s</text>
              <text x={360 + i * 180} y={770 - hh} textAnchor="middle" fontFamily={MONO} fontSize="24" fill={TX} opacity={hh > 4 ? 1 : 0}>{Math.round((v ** 3 / 64) * 10) / 10}×</text>
            </g>
          );
        })}
        <g opacity={interpolate(f, [220, 260], [0, 1], clamp)}>
          <circle cx="1540" cy="560" r="180" fill="none" stroke="#1b2a44" strokeWidth="30" />
          <circle cx="1540" cy="560" r="180" fill="none" stroke={L} strokeWidth="30" strokeDasharray={`${0.593 * 1131} 1131`} transform="rotate(-90 1540 560)" />
          <text x="1540" y="575" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="64" fill={L}>59,3%</text>
          <text x="1540" y="800" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="30" fill={TX}>Bets chegarasi</text>
        </g>
      </svg>
      <Caps items={[[10, "Turbina quvvati shamol tezligining kubiga bog'liq: P ~ v³."], [130, "Shamol 2 baravar kuchaysa, quvvat 8 baravar oshadi. Shuning uchun turbinalar baland quriladi."], [250, "Lekin turbina shamol energiyasining 59,3% idan ko'pini ola olmaydi — bu Bets chegarasi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Kun va tun */
const Grid: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [20, 300], [0, 1], clamp);
  const X0 = 240, X1 = 1240, Y0 = 820, Hh = 380;
  const solar = (x: number) => Math.max(0, Math.sin((x - 0.25) * 2 * Math.PI)) ;
  const demand = (x: number) => 0.45 + 0.15 * Math.sin((x - 0.4) * 2 * Math.PI) + 0.2 * Math.exp(-((x - 0.8) ** 2) / 0.005);
  const pts = (fn: (x: number) => number) => Array.from({length: 80}).map((_, i) => i / 79).filter((x) => x <= p).map((x) => `${X0 + x * (X1 - X0)},${Y0 - fn(x) * Hh}`).join(' ');
  const hour = Math.round(p * 24);
  const charging = solar(p) > demand(p);
  const soc = Math.round(interpolate(p, [0, 0.3, 0.7, 1], [20, 20, 95, 30]));
  return (
    <AbsoluteFill>
      <Title k="06 · TARMOQ" t="Quyosh botganda nima bo'ladi?" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#3a4a6a" strokeWidth="3" />
        {[0, 6, 12, 18, 24].map((h) => <text key={h} x={X0 + (h / 24) * (X1 - X0)} y={Y0 + 40} textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>{h}:00</text>)}
        <polyline points={pts(solar)} fill="none" stroke={SUN} strokeWidth="5" />
        <polyline points={pts(demand)} fill="none" stroke={M} strokeWidth="5" />
        <text x={X0 + 10} y={Y0 - Hh - 40} fontFamily={MONO} fontSize="24" fill={SUN}>quyosh ishlab chiqarishi</text>
        <text x={X0 + 400} y={Y0 - Hh - 40} fontFamily={MONO} fontSize="24" fill={M}>iste'mol</text>
        <text x={X1 - 10} y={Y0 - Hh - 40} textAnchor="end" fontFamily={H} fontWeight="900" fontSize="44" fill={TX}>{String(hour).padStart(2, '0')}:00</text>
      </svg>
      <div style={{position: 'absolute', left: 1420, top: 360, width: 300, fontFamily: H, color: TX, textAlign: 'center'}}>
        <div style={{fontSize: 30, color: MU}}>batareya</div>
        <div style={{margin: '16px auto', width: 160, height: 300, borderRadius: 24, border: `4px solid ${L}`, position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${soc}%`, background: `${L}55`}} />
        </div>
        <div style={{fontWeight: 900, fontSize: 52, color: L}}>{soc}%</div>
        <div style={{fontFamily: MONO, fontSize: 24, color: charging ? L : OR}}>{charging ? 'zaryadlanmoqda' : 'uyga bermoqda'}</div>
      </div>
      <Caps items={[[10, "Quyosh kunduzi ko'p, kechasi esa umuman elektr bermaydi. Iste'mol esa kechqurun eng yuqori."], [130, "Kunduzgi ortiqcha energiya katta batareyalarda saqlanadi va kechqurun ishlatiladi."], [250, "O'zbekistonda yiliga ~300 quyoshli kun bor — quyosh energetikasi uchun qulay."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="08" t="Quyosh va shamol" />;
const O: React.FC = () => <Outro t="Foton · shamol · toza elektr" />;
const SCENES: Scene[] = [[I, 180], [Photo, 370], [Panel, 380], [Inverter, 360], [Turbine, 400], [Cube, 370], [Grid, 380], [O, 210]];
export const QUYOSH_TOTAL = total(SCENES);
export const QuyoshShamol: React.FC = () => <Video scenes={SCENES} />;
