import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const Box: React.FC<{x: number; y: number; w: number; t: string; s: string; c: string; o: number}> = ({x, y, w, t, s, c, o}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, padding: '22px 0', borderRadius: 18, border: `3px solid ${c}`, background: `${c}1f`, boxShadow: `0 0 40px ${c}55`, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}>
    <div style={{fontFamily: H, fontWeight: 800, fontSize: 38, color: TX}}>{t}</div>
    <div style={{fontFamily: MONO, fontSize: 24, color: c, marginTop: 6}}>{s}</div>
  </div>
);

/* 1. Energiya zanjiri */
const Chain: React.FC = () => {
  const f = useCurrentFrame();
  const o = (s: number) => interpolate(f, [s, s + 20], [0, 1], clamp);
  const ev = f > 200;
  return (
    <AbsoluteFill>
      <Title k="01 · ASOS" t="Energiya → aylanish → harakat" />
      <Box x={160} y={430} w={380} t={ev ? 'Batareya' : 'Benzin'} s={ev ? '400–800 V' : '~12 000 Vt·soat/kg'} c={ev ? L : '#ffb03e'} o={o(20)} />
      <Box x={770} y={430} w={380} t={ev ? 'Elektr motor' : 'Dvigatel'} s={ev ? 'FIK ~90%' : 'FIK 25–40%'} c={ev ? C : M} o={o(70)} />
      <Box x={1380} y={430} w={380} t="G'ildiraklar" s="uzatma orqali" c="#9d7bff" o={o(120)} />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {[[540, 770], [1150, 1380]].map(([a, b], i) => (
          <g key={i} opacity={o(70 + i * 50)}>
            <line x1={a + 20} y1="505" x2={b - 20} y2="505" stroke="#3a4a6a" strokeWidth="6" />
            {Array.from({length: 4}).map((_, k) => <circle key={k} cx={a + 20 + ((f * 4 + k * 50) % (b - a - 40))} cy="505" r="9" fill={ev ? L : '#ffb03e'} />)}
          </g>
        ))}
      </svg>
      <Caps items={[[10, "Mashina yurishi uchun energiya kerak: benzin, dizel yoki elektr."], [100, "Dvigatel bu energiyani aylanishga, uzatmalar esa g'ildirak harakatiga aylantiradi."], [210, "Elektromobilda batareya motorni aylantiradi. U energiyaning ~90% ini ishga sarflaydi."]]} />
    </AbsoluteFill>
  );
};

/* 2. 4 taktli dvigatel */
const PH: [string, string, string][] = [['KIRITISH', "havo + yoqilg'i so'riladi", C], ['SIQISH', 'aralashma ~10 marta siqiladi', L], ['YONISH', 'uchqun! gaz porshenni itaradi', M], ['CHIQARISH', 'ishlatilgan gaz chiqadi', '#8ea3c4']];
const Engine: React.FC = () => {
  const f = useCurrentFrame();
  const ang = Math.max(0, f - 20) * 0.045; // rad
  const ph = Math.floor((ang % (Math.PI * 4)) / Math.PI);
  const cx = 760, cy = 760, r = 70, rod = 230;
  const px = cx + r * Math.sin(ang), py = cy - r * Math.cos(ang);
  const pistonY = py - Math.sqrt(rod * rod - (px - cx) ** 2);
  const top = 300;
  const p = PH[ph];
  return (
    <AbsoluteFill>
      <Title k="02 · DVIGATEL" t="To'rt taktli sikl" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x={640} y={top} width="240" height="380" fill="none" stroke="#3a4a6a" strokeWidth="8" />
        <rect x={646} y={top + 4} width="228" height={pistonY - 60 - top} fill={ph === 2 ? 'rgba(255,61,154,.45)' : ph === 1 ? 'rgba(182,255,62,.25)' : ph === 0 ? 'rgba(62,232,255,.2)' : 'rgba(142,163,196,.2)'} />
        {ph === 2 && <circle cx={760} cy={top + 20} r={20 + (f % 10)} fill="#ffe27a" opacity=".8" style={{filter: 'drop-shadow(0 0 20px #ffe27a)'}} />}
        <rect x={650} y={pistonY - 60} width="220" height="80" rx="8" fill="#5a6f92" stroke={TX} strokeWidth="3" />
        <line x1={760} y1={pistonY - 20} x2={px} y2={py} stroke={TX} strokeWidth="14" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={r + 30} fill="none" stroke="#3a4a6a" strokeWidth="6" />
        <circle cx={px} cy={py} r="14" fill={M} />
        <circle cx={cx} cy={cy} r="10" fill={TX} />
        <rect x={690} y={top - 40} width="30" height="40" fill={ph === 0 ? C : '#3a4a6a'} />
        <rect x={800} y={top - 40} width="30" height="40" fill={ph === 3 ? '#8ea3c4' : '#3a4a6a'} />
        <text x={705} y={top - 55} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>kirish</text>
        <text x={815} y={top - 55} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>chiqish</text>
      </svg>
      <div style={{position: 'absolute', left: 1100, top: 360, display: 'flex', flexDirection: 'column', gap: 20}}>
        {PH.map((q, i) => (
          <div key={i} style={{borderLeft: `6px solid ${i === ph ? q[2] : '#3a4a6a'}`, paddingLeft: 20, opacity: i === ph ? 1 : 0.45}}>
            <div style={{fontFamily: H, fontWeight: 800, fontSize: 40, color: i === ph ? q[2] : TX}}>{i + 1}. {q[0]}</div>
            <div style={{fontFamily: H, fontSize: 28, color: MU}}>{q[1]}</div>
          </div>
        ))}
      </div>
      <Caps items={[[10, `${p[0][0]}${p[0].slice(1).toLowerCase()}: ${p[1]}.`]]} key={ph} />
    </AbsoluteFill>
  );
};

/* 3. Uzatmalar */
const Gear: React.FC<{cx: number; cy: number; r: number; teeth: number; a: number; c: string}> = ({cx, cy, r, teeth, a, c}) => {
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const t = a + (i * Math.PI) / teeth, rr = i % 2 ? r : r + 18;
    pts.push(`${cx + rr * Math.cos(t)},${cy + rr * Math.sin(t)}`);
  }
  return <g><polygon points={pts.join(' ')} fill={`${c}33`} stroke={c} strokeWidth="4" /><circle cx={cx} cy={cy} r="14" fill={c} /><line x1={cx} y1={cy} x2={cx + r * 0.7 * Math.cos(a)} y2={cy + r * 0.7 * Math.sin(a)} stroke={c} strokeWidth="6" /></g>;
};
const Gears: React.FC = () => {
  const f = useCurrentFrame();
  const low = f < 200;
  const k = interpolate(f, [180, 220], [0, 1], clamp);
  const r1 = 70 + 70 * k, r2 = 210 - 70 * k;
  const a1 = f * 0.08, a2 = -a1 * (r1 / r2);
  return (
    <AbsoluteFill>
      <Title k="03 · UZATMALAR QUTISI" t="Kuchmi yoki tezlikmi?" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <Gear cx={560} cy={560} r={r1} teeth={Math.round(r1 / 10)} a={a1} c={C} />
        <Gear cx={560 + r1 + r2 + 18} cy={560} r={r2} teeth={Math.round(r2 / 10)} a={a2} c={M} />
        <text x={560} y={850} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={C}>dvigatel</text>
        <text x={560 + r1 + r2 + 18} y={850} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={M}>g'ildirakka</text>
      </svg>
      <div style={{position: 'absolute', left: 1280, top: 400, fontFamily: H, color: TX}}>
        <div style={{fontWeight: 800, fontSize: 56, color: low ? L : C}}>{low ? '1-uzatma' : '5-uzatma'}</div>
        <div style={{fontFamily: MONO, fontSize: 32, marginTop: 16, color: MU}}>nisbat {(r2 / r1).toFixed(1)} : 1</div>
        <div style={{fontSize: 34, marginTop: 24}}>{low ? 'kuch ko\'p, tezlik kam' : 'tezlik ko\'p, kuch kam'}</div>
      </div>
      <Caps items={[[10, "Kichik shesterna katta shesternani aylantirsa, aylanish sekinlashadi, lekin kuch oshadi."], [110, "Shuning uchun joyidan qo'zg'alish 1-uzatmada bo'ladi."], [210, "Yuqori uzatmada dvigatel sekin aylanadi, mashina esa tez yuradi — yoqilg'i tejaladi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Elektr motor */
const EMotor: React.FC = () => {
  const f = useCurrentFrame();
  const field = f * 0.06;
  const rotor = field - 0.25;
  const cx = 700, cy = 560, N = 6;
  const regen = f > 260;
  return (
    <AbsoluteFill>
      <Title k="04 · ELEKTR MOTOR" t="Aylanuvchi magnit maydon" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <circle cx={cx} cy={cy} r="250" fill="none" stroke="#3a4a6a" strokeWidth="26" />
        {Array.from({length: N}).map((_, i) => {
          const a = (i * Math.PI * 2) / N;
          const act = Math.cos(a - field);
          const col = act > 0.5 ? M : act < -0.5 ? C : '#3a4a6a';
          return <rect key={i} x={cx - 40} y={cy - 235} width="80" height="66" rx="10" fill={col} opacity={0.35 + Math.abs(act) * 0.65} transform={`rotate(${(a * 180) / Math.PI} ${cx} ${cy})`} style={{filter: Math.abs(act) > 0.5 ? `drop-shadow(0 0 16px ${col})` : 'none'}} />;
        })}
        <g transform={`rotate(${(rotor * 180) / Math.PI} ${cx} ${cy})`}>
          <circle cx={cx} cy={cy} r="140" fill="#0d1526" stroke={TX} strokeWidth="4" />
          <rect x={cx - 40} y={cy - 130} width="80" height="130" fill={M} opacity=".8" />
          <rect x={cx - 40} y={cy} width="80" height="130" fill={C} opacity=".8" />
          <text x={cx} y={cy - 60} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="40" fill="#05070d">N</text>
          <text x={cx} y={cy + 80} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="40" fill="#05070d">S</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 1160, top: 380, fontFamily: H, color: TX, lineHeight: 1.6}}>
        <div style={{fontSize: 34, color: MU}}>stator: 3 fazali tok</div>
        <div style={{fontSize: 34, color: MU}}>rotor: magnit</div>
        <div style={{fontWeight: 800, fontSize: 52, color: regen ? L : C, marginTop: 20}}>{regen ? 'Tormoz → zaryad' : 'FIK 90–97%'}</div>
        {regen && <div style={{fontFamily: MONO, fontSize: 30, color: L}}>batareya +{Math.round((f - 260) / 4)}%</div>}
      </div>
      <Caps items={[[10, "Stator g'altaklariga navbat bilan tok beriladi: magnit maydon aylana bo'ylab yuguradi."], [130, "Rotordagi magnit shu maydon ortidan ergashadi — motor aylanadi."], [260, "Tormozlaganda motor generatorga aylanadi va batareyani zaryadlaydi (rekuperatsiya)."]]} />
    </AbsoluteFill>
  );
};

/* 5. Tormoz va ABS */
const Brake: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [60, 320], [100, 0], clamp);
  const abs = f > 60 && f < 320;
  const pulse = abs ? (Math.floor(f / 3) % 2) : 0;
  const rot = f * 0.04 * (v / 100 + 0.02) * 30;
  const pts = Array.from({length: 60}).map((_, i) => {
    const t = f - 60 + i * 0.0;
    void t;
    const x = 1100 + i * 11;
    const fr = f - (59 - i) * 2;
    const y = fr < 60 ? 760 : 760 - (Math.floor(fr / 3) % 2 ? 120 : 60);
    return `${x},${fr > 320 ? 760 : y}`;
  }).join(' ');
  return (
    <AbsoluteFill>
      <Title k="05 · TORMOZ VA ABS" t="To'xtash — energiyani issiqlikka aylantirish" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <g transform={`rotate(${rot} 600 580)`}>
          <circle cx="600" cy="580" r="220" fill={`rgba(255,${200 - (100 - v) * 1.2},80,${0.15 + (100 - v) / 250})`} stroke="#8ea3c4" strokeWidth="6" />
          {Array.from({length: 10}).map((_, i) => <circle key={i} cx={600 + 160 * Math.cos(i * 0.628)} cy={580 + 160 * Math.sin(i * 0.628)} r="12" fill="#05070d" />)}
          <circle cx="600" cy="580" r="60" fill="#3a4a6a" />
        </g>
        <rect x="740" y={420 + (abs && pulse ? 0 : 0)} width="110" height="160" rx="16" fill={abs ? (pulse ? M : '#7a3a5a') : '#3a4a6a'} transform={`translate(${abs && pulse ? -8 : 0},0)`} style={{filter: abs && pulse ? `drop-shadow(0 0 20px ${M})` : 'none'}} />
        <text x="795" y="400" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>kolodka</text>
        <polyline points={pts} fill="none" stroke={L} strokeWidth="4" />
        <text x="1100" y="610" fontFamily={MONO} fontSize="26" fill={L}>ABS: tormoz bosimi</text>
        <text x="1100" y="470" fontFamily={H} fontWeight="800" fontSize="70" fill={TX}>{Math.round(v)} km/soat</text>
      </svg>
      <Caps items={[[10, "Pedal bosilganda gidravlika kolodkalarni aylanayotgan diskka qisadi."], [110, "Harakat energiyasi issiqlikka aylanadi: disk 300–600 °C gacha qiziydi."], [220, "ABS g'ildirak qulflanib qolmasligi uchun bosimni sekundiga 15–20 marta bo'shatib-qisadi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Xavfsizlik */
const Crash: React.FC = () => {
  const f = useCurrentFrame();
  const hit = 120;
  const x = interpolate(f, [20, hit], [200, 980], {...clamp, easing: Easing.in(Easing.quad)});
  const crush = interpolate(f, [hit, hit + 12], [0, 110], clamp);
  const bag = interpolate(f, [hit + 2, hit + 10], [0, 1], clamp);
  const W = 520;
  return (
    <AbsoluteFill>
      <Title k="06 · XAVFSIZLIK" t="Ezilish zonasi va yostiq" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x={1500} y={330} width="60" height="440" fill="#3a4a6a" />
        <line x1="0" y1="770" x2="1920" y2="770" stroke="#3a4a6a" strokeWidth="4" />
        <g transform={`translate(${x + crush},0)`}>
          <rect x="0" y="560" width={W - crush} height="150" rx="30" fill="#0d1526" stroke={C} strokeWidth="5" />
          <rect x={W - 170 - crush} y="565" width={170} height="140" fill={crush > 0 ? 'rgba(255,61,154,.35)' : 'rgba(62,232,255,.08)'} />
          <rect x="120" y="470" width="240" height="100" rx="30" fill="rgba(182,255,62,.08)" stroke={L} strokeWidth="5" />
          <text x="240" y="450" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={L}>xavfsiz qafas</text>
          <circle cx="320" cy="525" r={bag * 40} fill="rgba(255,255,255,.85)" />
          <circle cx="110" cy="720" r="45" fill="#05070d" stroke={TX} strokeWidth="5" />
          <circle cx={W - 120 - crush * 0.5} cy="720" r="45" fill="#05070d" stroke={TX} strokeWidth="5" />
        </g>
        {f > hit && <text x="1390" y="830" textAnchor="middle" fontFamily={MONO} fontSize="28" fill={M}>ezilish zonasi</text>}
      </svg>
      <Caps items={[[10, "To'qnashuvda mashinaning old qismi ataylab eziladi — bu «ezilish zonasi»."], [140, "U zarba vaqtini cho'zadi, shuning uchun odamga ta'sir qiluvchi kuch kamayadi."], [250, "Salon esa mustahkam «qafas». Yostiq ~0,03 soniyada ochiladi — ko'z ochib-yumishdan ham tez."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="04" t="Avtomobil" />;
const O: React.FC = () => <Outro t="Yoqilg'i → aylanish → g'ildirak" />;
const SCENES: Scene[] = [[I, 180], [Chain, 330], [Engine, 420], [Gears, 340], [EMotor, 390], [Brake, 360], [Crash, 360], [O, 210]];
export const AVTOMOBIL_TOTAL = total(SCENES);
export const Avtomobil: React.FC = () => <Video scenes={SCENES} />;
