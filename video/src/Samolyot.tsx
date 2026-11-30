import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e';

const Plane: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -260 0 Q -250 -26 -200 -28 L 200 -30 Q 270 -28 300 0 Q 270 26 200 28 L -200 28 Q -250 26 -260 0 Z" fill="#0d1526" stroke={C} strokeWidth="4" />
    <path d="M -230 -20 L -270 -110 H -235 L -170 -24 Z" fill={`${C}22`} stroke={C} strokeWidth="4" />
    <path d="M -40 6 L 60 6 L 20 60 L -60 60 Z" fill={`${C}22`} stroke={C} strokeWidth="4" />
    <rect x="-10" y="34" width="80" height="26" rx="13" fill="#1a2b52" stroke={M} strokeWidth="3" />
    {[150, 180, 210].map((cx) => <circle key={cx} cx={cx} cy="-6" r="6" fill={C} />)}
  </g>
);

const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; c: string; w?: number}> = ({x1, y1, x2, y2, c, w = 10}) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 30;
  const p1 = `${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)}`;
  const p2 = `${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}`;
  return (
    <g style={{filter: `drop-shadow(0 0 10px ${c})`}}>
      <line x1={x1} y1={y1} x2={x2 - 18 * Math.cos(a)} y2={y2 - 18 * Math.sin(a)} stroke={c} strokeWidth={w} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} fill={c} />
    </g>
  );
};

/* 1. To'rt kuch */
const Forces: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 960, cy = 560;
  const g = (s: number) => interpolate(f, [s, s + 30], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const F = [
    {s: 20, x2: cx, y2: cy - 280, c: L, t: "Ko'tarish kuchi", tx: cx + 30, ty: cy - 250, a: 'start'},
    {s: 60, x2: cx, y2: cy + 270, c: M, t: "Og'irlik", tx: cx + 30, ty: cy + 250, a: 'start'},
    {s: 100, x2: cx + 520, y2: cy, c: C, t: 'Tortish', tx: cx + 520, ty: cy - 30, a: 'end'},
    {s: 140, x2: cx - 520, y2: cy, c: OR, t: 'Qarshilik', tx: cx - 520, ty: cy - 30, a: 'start'},
  ];
  return (
    <AbsoluteFill>
      <Title k="01 · KUCHLAR" t="Samolyotga 4 kuch ta'sir qiladi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {Array.from({length: 6}).map((_, i) => {
          const x = 1900 - ((f * 14 + i * 330) % 2000);
          return <line key={i} x1={x} y1={300 + i * 90} x2={x + 120} y2={300 + i * 90} stroke={MU} strokeOpacity=".3" strokeWidth="3" />;
        })}
        <Plane x={cx} y={cy + 4 * Math.sin(f / 15)} s={0.9} />
        {F.map((k) => {
          const p = g(k.s);
          return (
            <g key={k.t} opacity={p}>
              <Arrow x1={cx + (k.x2 - cx) * 0.18} y1={cy + (k.y2 - cy) * 0.18} x2={cx + (k.x2 - cx) * (0.18 + 0.82 * p)} y2={cy + (k.y2 - cy) * (0.18 + 0.82 * p)} c={k.c} />
              <text x={k.tx} y={k.ty} textAnchor={k.a as 'start' | 'end'} fontFamily={H} fontWeight="800" fontSize="36" fill={k.c}>{k.t}</text>
            </g>
          );
        })}
      </svg>
      <Caps items={[[10, "Og'irlik pastga tortadi, qanot esa ko'tarish kuchi bilan yuqoriga itaradi."], [130, "Dvigatel oldinga tortadi, havo esa qarshilik bilan orqaga ushlaydi."], [240, "Kruizda kuchlar muvozanatda: samolyot ~900 km/soat bilan tekis uchadi."]]} />
    </AbsoluteFill>
  );
};

/* 2. Qanot profili */
const AIRFOIL = 'M 0 0 C 60 -70 260 -90 640 -6 C 300 30 80 30 0 0 Z';
const Wing: React.FC = () => {
  const f = useCurrentFrame();
  const X = 640, Y = 560;
  const lines = [-200, -140, -80, 80, 140, 200];
  const flowY = (base: number, x: number) => {
    const t = (x - X) / 640;
    if (t < -0.3 || t > 1.4) return base + (t > 1.4 ? (base < 0 ? 60 : 30) : 0);
    const bump = base < 0 ? -Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * 70 * (260 / (Math.abs(base) + 60)) : Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * 15;
    const down = t > 0.5 ? (t - 0.5) * (base < 0 ? 70 : 34) : 0;
    return base + bump + down;
  };
  const path = (b: number) => Array.from({length: 60}).map((_, i) => {
    const x = 180 + i * 26;
    return `${i ? 'L' : 'M'} ${x} ${Y + flowY(b, x)}`;
  }).join(' ');
  const pOn = interpolate(f, [150, 190], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="02 · QANOT" t="Havoni pastga og'diradi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {lines.map((b) => <path key={b} d={path(b)} fill="none" stroke={C} strokeOpacity=".35" strokeWidth="3" />)}
        {lines.map((b) => Array.from({length: 4}).map((_, j) => {
          const sp = b < 0 ? 15 : 11;
          const x = 180 + ((f * sp + j * 390 + (b + 200) * 2) % 1540);
          return <circle key={`${b}-${j}`} cx={x} cy={Y + flowY(b, x)} r="7" fill={b < 0 ? C : L} />;
        }))}
        <g transform={`translate(${X} ${Y}) rotate(5)`}>
          <path d={AIRFOIL} fill="#0d1526" stroke={TX} strokeWidth="5" />
        </g>
        <g opacity={pOn}>
          <text x={X + 300} y={Y - 300} textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="40" fill={C}>past bosim · tez oqim</text>
          <text x={X + 300} y={Y + 260} textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="40" fill={M}>yuqori bosim</text>
          <Arrow x1={X + 330} y1={Y + 180} x2={X + 330} y2={Y + 60} c={L} w={8} />
          <Arrow x1={X + 330} y1={Y + 50} x2={X + 330} y2={Y - 150} c={L} w={8} />
        </g>
      </svg>
      <Caps items={[[10, "Qanot ustidan havo tezroq oqadi va u yerda bosim pasayadi."], [140, "Pastda bosim yuqoriroq: farq qanotni yuqoriga itaradi."], [250, "Qanot havoni pastga og'diradi — Nyutonning 3-qonuni bo'yicha havo qanotni ko'taradi."]]} />
    </AbsoluteFill>
  );
};

/* 3. Hujum burchagi va stall */
const Stall: React.FC = () => {
  const f = useCurrentFrame();
  const ang = interpolate(f, [30, 280], [0, 20], clamp);
  const cl = ang <= 15 ? 0.25 + ang * 0.09 : 1.6 - (ang - 15) * 0.18;
  const stalled = ang > 15;
  const X = 260, Y = 560;
  return (
    <AbsoluteFill>
      <Title k="03 · HUJUM BURCHAGI" t="Juda qiya bo'lsa — stall" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {[-150, -90, 90, 150].map((b, i) => (
          <line key={b} x1={120} y1={Y + b} x2={1020} y2={Y + b} stroke={C} strokeOpacity=".3" strokeWidth="3" />
        ))}
        {stalled && Array.from({length: 7}).map((_, i) => {
          const x = X + 330 + i * 60 + ((f * 3) % 60);
          const y = Y - 120 - 30 * Math.sin(f / 6 + i);
          return <circle key={i} cx={x} cy={y} r={18 + 8 * Math.sin(f / 5 + i * 2)} fill="none" stroke={M} strokeWidth="4" opacity=".8" />;
        })}
        <g transform={`translate(${X} ${Y}) rotate(${-ang})`}>
          <path d={AIRFOIL} fill="#0d1526" stroke={stalled ? M : TX} strokeWidth="5" />
        </g>
        <text x={X + 320} y={Y + 200} textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="80" fill={stalled ? M : OR}>{ang.toFixed(0)}°</text>
        {/* grafik */}
        <rect x="1150" y="280" width="640" height="460" rx="20" fill="#0b1222" stroke="#1b2a44" strokeWidth="3" />
        <line x1="1210" y1="680" x2="1750" y2="680" stroke="#3a4a6a" strokeWidth="3" />
        <line x1="1210" y1="680" x2="1210" y2="320" stroke="#3a4a6a" strokeWidth="3" />
        <polyline fill="none" stroke="#3a4a6a" strokeWidth="4" strokeDasharray="8 8" points={Array.from({length: 21}).map((_, a) => `${1210 + a * 25},${680 - (a <= 15 ? 0.25 + a * 0.09 : 1.6 - (a - 15) * 0.18) * 200}`).join(' ')} />
        <polyline fill="none" stroke={stalled ? M : L} strokeWidth="6" points={Array.from({length: Math.floor(ang) + 1}).map((_, a) => `${1210 + a * 25},${680 - (a <= 15 ? 0.25 + a * 0.09 : 1.6 - (a - 15) * 0.18) * 200}`).join(' ')} />
        <circle cx={1210 + ang * 25} cy={680 - cl * 200} r="12" fill={stalled ? M : L} />
        <line x1={1210 + 15 * 25} y1="330" x2={1210 + 15 * 25} y2="680" stroke={M} strokeDasharray="6 8" strokeWidth="2" />
        <text x={1210 + 15 * 25} y="320" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={M}>~15°</text>
        <text x="1480" y="720" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>hujum burchagi</text>
        <text x="1230" y="340" fontFamily={MONO} fontSize="22" fill={MU}>ko'tarish</text>
      </svg>
      <Caps items={[[10, "Qanot havoga qiyaroq tursa (hujum burchagi), ko'tarish kuchi oshadi."], [160, "Lekin ~15° dan keyin havo oqimi qanot ustidan uziladi."], [260, "Bu «stall»: ko'tarish keskin tushadi. Uchuvchilar buni maxsus ogohlantirish orqali sezadi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Uchish: tezlik va ko'tarish */
const Takeoff: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [20, 260], [0, 290], {...clamp, easing: Easing.in(Easing.quad)});
  const lift = Math.min(1.4, (v / 260) ** 2);
  const px = interpolate(f, [20, 330], [380, 1100], {...clamp, easing: Easing.in(Easing.quad)});
  const py = 700 - Math.max(0, f - 247) * 1.6;
  const rot = f > 247 ? -Math.min(8, (f - 247) * 0.4) : 0;
  return (
    <AbsoluteFill>
      <Title k="04 · UCHISH" t="Tezlik ×2 → ko'tarish ×4" />
      <div style={{position: 'absolute', left: 1240, top: 250, fontFamily: H, color: TX}}>
        <div style={{fontFamily: MONO, fontSize: 30, color: C}}>L = ½ · ρ · v² · S · C<sub>L</sub></div>
      </div>
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="0" y="780" width="1920" height="12" fill="#1b2a44" />
        {Array.from({length: 12}).map((_, i) => <rect key={i} x={((i * 180 - f * v / 40) % 1920 + 1920) % 1920} y="783" width="90" height="6" fill="#3a4a6a" />)}
        <Plane x={px} y={py} s={0.55} r={rot} />
        {/* bars */}
        <g transform="translate(1300 330)">
          <text x="0" y="40" fontFamily={MONO} fontSize="24" fill={MU}>tezlik</text>
          <text x="440" y="40" textAnchor="end" fontFamily={H} fontWeight="900" fontSize="44" fill={C}>{Math.round(v)} km/soat</text>
          <text x="0" y="140" fontFamily={MONO} fontSize="24" fill={L}>ko'tarish</text>
          <rect x="0" y="160" width="440" height="34" rx="8" fill="#0d1526" stroke="#1b2a44" strokeWidth="2" />
          <rect x="0" y="160" width={Math.min(440, lift * 314)} height="34" rx="8" fill={L} />
          <text x="0" y="250" fontFamily={MONO} fontSize="24" fill={M}>og'irlik</text>
          <rect x="0" y="270" width="440" height="34" rx="8" fill="#0d1526" stroke="#1b2a44" strokeWidth="2" />
          <rect x="0" y="270" width="314" height="34" rx="8" fill={M} />
          <line x1="314" y1="150" x2="314" y2="314" stroke={TX} strokeDasharray="6 6" strokeWidth="2" />
          <text x="220" y="370" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="34" fill={f > 247 ? L : MU}>{f > 247 ? 'Havoga ko\'tarildi!' : 'yugurish...'}</text>
        </g>
      </svg>
      <Caps items={[[10, "Ko'tarish kuchi tezlikning kvadratiga bog'liq: L = ½ρv²SC_L."], [130, "Samolyot yo'lakda tezlik oladi. Katta laynerga ~250–290 km/soat kerak."], [260, "Ko'tarish og'irlikdan oshganda g'ildiraklar yerdan uziladi."]]} />
    </AbsoluteFill>
  );
};

/* 5. Turboventilyator */
const Engine: React.FC = () => {
  const f = useCurrentFrame();
  const a = f * 18;
  const Y = 560;
  const parts = [
    {x: 560, w: 70, c: C, t: 'ventilyator', s: 20},
    {x: 700, w: 230, c: C, t: 'kompressor', s: 70},
    {x: 950, w: 150, c: OR, t: 'yonish', s: 120},
    {x: 1120, w: 170, c: M, t: 'turbina', s: 170},
  ];
  return (
    <AbsoluteFill>
      <Title k="05 · DVIGATEL" t="Turboventilyator" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <path d={`M 520 ${Y - 230} H 1360 L 1460 ${Y - 150}`} fill="none" stroke={TX} strokeWidth="6" />
        <path d={`M 520 ${Y + 230} H 1360 L 1460 ${Y + 150}`} fill="none" stroke={TX} strokeWidth="6" />
        <rect x="680" y={Y - 100} width="640" height="200" rx="40" fill="#0d1526" stroke="#3a4a6a" strokeWidth="4" />
        {/* fan */}
        {Array.from({length: 9}).map((_, i) => {
          const yy = Y - 205 + ((i * 47 + a) % 400);
          return <line key={i} x1="580" y1={yy} x2="620" y2={yy + 14} stroke={C} strokeWidth="8" strokeLinecap="round" />;
        })}
        <rect x="590" y={Y - 30} width="20" height="60" rx="8" fill={TX} />
        {/* core stages */}
        {Array.from({length: 8}).map((_, i) => <line key={i} x1={710 + i * 28} y1={Y - 80 + i * 6} x2={710 + i * 28} y2={Y + 80 - i * 6} stroke={C} strokeWidth="6" strokeOpacity={0.5 + 0.5 * Math.abs(Math.sin((f + i * 4) / 6))} />)}
        <rect x="950" y={Y - 50} width="150" height="100" rx="20" fill={`${OR}33`} stroke={OR} strokeWidth="4" />
        {Array.from({length: 5}).map((_, i) => <circle key={i} cx={980 + i * 24} cy={Y + 12 * Math.sin(f / 3 + i)} r={10 + 4 * Math.sin(f / 2 + i)} fill={OR} opacity=".8" style={{filter: `drop-shadow(0 0 10px ${OR})`}} />)}
        {Array.from({length: 5}).map((_, i) => <line key={i} x1={1140 + i * 32} y1={Y - 60 - i * 6} x2={1140 + i * 32} y2={Y + 60 + i * 6} stroke={M} strokeWidth="6" strokeOpacity={0.5 + 0.5 * Math.abs(Math.sin((f + i * 4) / 6))} />)}
        <line x1="600" y1={Y} x2="1300" y2={Y} stroke={MU} strokeWidth="6" />
        {/* bypass flow */}
        {Array.from({length: 12}).map((_, i) => {
          const x = 540 + ((f * 16 + i * 120) % 900);
          const top = i % 2 === 0;
          return <circle key={i} cx={x} cy={top ? Y - 165 : Y + 165} r="8" fill={C} opacity=".8" />;
        })}
        {Array.from({length: 4}).map((_, i) => {
          const x = 540 + ((f * 10 + i * 330) % 900);
          return <circle key={i} cx={x} cy={Y} r="9" fill={x > 950 ? OR : C} />;
        })}
        {parts.map((p) => (
          <g key={p.t} opacity={interpolate(f, [p.s, p.s + 25], [0, 1], clamp)}>
            <line x1={p.x + p.w / 2} y1={Y + 238} x2={p.x + p.w / 2} y2={Y + 255} stroke={p.c} strokeWidth="3" />
            <text x={p.x + p.w / 2} y={Y + 282} textAnchor="middle" fontFamily={MONO} fontSize="24" fill={p.c}>{p.t}</text>
          </g>
        ))}
        <g opacity={interpolate(f, [220, 250], [0, 1], clamp)}>
          <text x="1500" y={Y - 230} fontFamily={H} fontWeight="900" fontSize="56" fill={C}>10 : 1</text>
          <text x="1500" y={Y - 190} fontFamily={MONO} fontSize="22" fill={MU}>aylanma havo : yadro</text>
          <text x="1500" y={Y + 60} fontFamily={H} fontWeight="900" fontSize="56" fill={OR}>~1 600 °C</text>
          <text x="1500" y={Y + 100} fontFamily={MONO} fontSize="22" fill={MU}>turbina oldida</text>
        </g>
      </svg>
      <Caps items={[[10, "Oldingi katta ventilyator havoning ko'p qismini dvigatel atrofidan orqaga haydaydi."], [130, "Kichik qismi siqiladi, kerosin bilan yonadi va turbinani aylantiradi."], [250, "Turbina esa ventilyator va kompressorni aylantiradi. Tortishning asosiy qismi ventilyatordan."]]} />
    </AbsoluteFill>
  );
};

/* 6. Boshqaruv sirtlari */
const Controls: React.FC = () => {
  const f = useCurrentFrame();
  const phase = f < 130 ? 0 : f < 260 ? 1 : 2;
  const loc = f - [10, 130, 260][phase];
  const w = Math.sin(Math.max(0, loc) / 14);
  const cx = 960, cy = 560;
  const roll = phase === 0 ? w * 25 : 0;
  const pitch = phase === 1 ? w * 14 : 0;
  const yaw = phase === 2 ? w * 18 : 0;
  const names = [['Eleron', 'kren · yonboshga', C], ['Balandlik ruli', "tangaj · burun yuqori/past", L], ["Yo'nalish ruli", "chap / o'ng", OR]] as const;
  return (
    <AbsoluteFill>
      <Title k="06 · BOSHQARUV" t="Uch o'q bo'yicha burilish" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <g transform={`translate(${cx} ${cy}) rotate(${yaw}) scale(${Math.cos((roll * Math.PI) / 180)} 1)`}>
          {/* top view */}
          <path d="M 0 -300 Q 30 -280 32 -200 L 32 220 L 0 280 L -32 220 L -32 -200 Q -30 -280 0 -300 Z" fill="#0d1526" stroke={TX} strokeWidth="4" transform={`scale(1 ${1 - Math.abs(pitch) / 60})`} />
          <path d="M 32 -60 L 420 60 L 420 100 L 32 60 Z M -32 -60 L -420 60 L -420 100 L -32 60 Z" fill="#0d1526" stroke={TX} strokeWidth="4" />
          <path d="M 300 76 L 400 106 L 400 132 L 300 102 Z" fill={phase === 0 ? C : '#1b2a44'} transform={`translate(0 ${phase === 0 ? -w * 8 : 0})`} />
          <path d="M -300 76 L -400 106 L -400 132 L -300 102 Z" fill={phase === 0 ? C : '#1b2a44'} transform={`translate(0 ${phase === 0 ? w * 8 : 0})`} />
          <path d="M 30 200 L 170 250 L 170 270 L 30 250 Z M -30 200 L -170 250 L -170 270 L -30 250 Z" fill="#0d1526" stroke={TX} strokeWidth="3" />
          <path d="M 40 248 L 165 268 L 165 284 L 40 266 Z M -40 248 L -165 268 L -165 284 L -40 266 Z" fill={phase === 1 ? L : '#1b2a44'} />
          <rect x="-8" y="180" width="16" height="110" rx="6" fill={phase === 2 ? OR : '#1b2a44'} transform={`rotate(${phase === 2 ? -w * 20 : 0} 0 200)`} />
          {[-250, -175].map((x) => <rect key={x} x={x - 20} y="-10" width="40" height="60" rx="16" fill="#1a2b52" stroke={M} strokeWidth="3" />)}
          {[175, 250].map((x) => <rect key={x} x={x - 20} y="-10" width="40" height="60" rx="16" fill="#1a2b52" stroke={M} strokeWidth="3" />)}
        </g>
        {names.map(([n, d, c], i) => (
          <g key={n} opacity={i === phase ? 1 : 0.3}>
            <text x="1440" y={360 + i * 140} fontFamily={H} fontWeight="900" fontSize="44" fill={c}>{n}</text>
            <text x="1440" y={400 + i * 140} fontFamily={MONO} fontSize="24" fill={MU}>{d}</text>
          </g>
        ))}
      </svg>
      <Caps items={[[10, "Qanot uchidagi eleronlar qarama-qarshi ishlaydi va samolyotni yonboshga og'diradi."], [130, "Dumdagi balandlik ruli burnini ko'taradi yoki tushiradi."], [260, "Yo'nalish ruli esa samolyot burnini chapga yoki o'ngga buradi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="09" t="Samolyot" />;
const O: React.FC = () => <Outro t="Qanot · dvigatel · fizika" />;
const SCENES: Scene[] = [[I, 180], [Forces, 370], [Wing, 380], [Stall, 380], [Takeoff, 380], [Engine, 380], [Controls, 390], [O, 210]];
export const SAMOLYOT_TOTAL = total(SCENES);
export const Samolyot: React.FC = () => <Video scenes={SCENES} />;
