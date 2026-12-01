import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e';

const Sat: React.FC<{x: number; y: number; s?: number; c?: string; r?: number}> = ({x, y, s = 1, c = C, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x="-70" y="-14" width="48" height="28" fill={`${c}55`} stroke={c} strokeWidth="2" />
    <rect x="22" y="-14" width="48" height="28" fill={`${c}55`} stroke={c} strokeWidth="2" />
    <line x1="-22" y1="0" x2="22" y2="0" stroke={c} strokeWidth="3" />
    <rect x="-16" y="-16" width="32" height="32" rx="4" fill="#1a2b52" stroke={c} strokeWidth="3" />
  </g>
);

const Phone: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-22" y="-40" width="44" height="80" rx="9" fill="#0d1526" stroke={M} strokeWidth="3" />
    <circle cx="0" cy="-6" r="7" fill={M} />
  </g>
);

/* 1. Signal */
const Signal: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 960, cy = 1260, R = 560;
  const sats = [[-560, 400], [-180, 370], [220, 360], [600, 410]];
  const px = 940, py = cy - R;
  return (
    <AbsoluteFill>
      <Title k="01 · SIGNAL" t="«Men shu yerdaman, soat shu»" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <circle cx={cx} cy={cy} r={R} fill="#0d2a4a" stroke={C} strokeWidth="4" />
        {sats.map(([dx, y], i) => {
          const x = cx + dx + 20 * Math.sin(f / 40 + i);
          const t = ((f + i * 25) % 90) / 90;
          return (
            <g key={i}>
              <Sat x={x} y={y} s={0.9} />
              <circle cx={x} cy={y} r={t * 200} fill="none" stroke={C} strokeOpacity={(1 - t) * 0.6} strokeWidth="3" />
              <line x1={x} y1={y} x2={px} y2={py} stroke={C} strokeOpacity=".15" strokeDasharray="6 10" strokeWidth="2" />
              <text x={x} y={y - 40} textAnchor="middle" fontFamily={MONO} fontSize="20" fill={MU} opacity={interpolate(f, [60 + i * 15, 80 + i * 15], [0, 1], clamp)}>t = 12:00:0{i}.{(f * 37 + i * 111) % 1000}</text>
            </g>
          );
        })}
        <Phone x={px} y={py - 40} />
        <text x={px + 50} y={py - 70} fontFamily={H} fontWeight="800" fontSize="30" fill={M} opacity={interpolate(f, [200, 230], [0, 1], clamp)}>faqat tinglaydi</text>
      </svg>
      <Caps items={[[10, "~20 200 km balandlikda 31 dan ortiq GPS yo'ldoshi aylanadi."], [120, "Har biri atom soati bo'yicha vaqt va o'z joyini to'xtovsiz uzatadi."], [240, "Telefon hech narsa yubormaydi — faqat qabul qiladi. Shuning uchun GPS hamma uchun bepul."]]} />
    </AbsoluteFill>
  );
};

/* 2. Masofa = vaqt × c */
const Distance: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [30, 200], [0, 1], clamp);
  const X0 = 360, X1 = 1500, Y = 520;
  const ms = (t * 67.4).toFixed(1).replace('.', ',');
  return (
    <AbsoluteFill>
      <Title k="02 · MASOFA" t="Masofa = kechikish × yorug'lik tezligi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <Sat x={X0} y={Y} s={1.2} />
        <Phone x={X1 + 60} y={Y} />
        <line x1={X0 + 90} y1={Y} x2={X1} y2={Y} stroke="#3a4a6a" strokeWidth="3" strokeDasharray="10 10" />
        {Array.from({length: 3}).map((_, i) => {
          const x = X0 + 90 + Math.max(0, t - i * 0.04) * (X1 - X0 - 90);
          return <circle key={i} cx={x} cy={Y} r={14 - i * 4} fill={C} opacity={1 - i * 0.3} style={{filter: `drop-shadow(0 0 12px ${C})`}} />;
        })}
        <text x={(X0 + X1) / 2} y={Y - 60} textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="60" fill={TX}>{ms} ms</text>
        <text x={(X0 + X1) / 2} y={Y + 80} textAnchor="middle" fontFamily={MONO} fontSize="28" fill={MU}>× 300 000 km/s = {Math.round(t * 20200).toLocaleString('ru-RU')} km</text>
        <g opacity={interpolate(f, [230, 260], [0, 1], clamp)}>
          <rect x="560" y="660" width="800" height="120" rx="20" fill="#0d1526" stroke={M} strokeWidth="3" />
          <text x="960" y="735" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="44" fill={M}>1 µs xato = 300 m xato</text>
        </g>
      </svg>
      <Caps items={[[10, "Signal yorug'lik tezligida keladi: 20 000 km ni ~67 ms da bosib o'tadi."], [130, "Telefon kechikishni o'lchab, yo'ldoshgacha masofani hisoblaydi."], [240, "Juda aniq vaqt kerak — shuning uchun yo'ldoshlarda atom soatlari bor."]]} />
    </AbsoluteFill>
  );
};

/* 3. Trilateratsiya */
const Trilat: React.FC = () => {
  const f = useCurrentFrame();
  const P = [1000, 600];
  const S = [[620, 380, C], [1380, 360, L], [1060, 900, OR]] as const;
  return (
    <AbsoluteFill>
      <Title k="03 · TRILATERATSIYA" t="Doiralar kesishgan joy — siz" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <defs><clipPath id="cl"><rect x="0" y="250" width="1520" height="600" /></clipPath></defs>
        <g clipPath="url(#cl)">
          {S.map(([x, y, c], i) => {
            const d = Math.hypot(P[0] - x, P[1] - y);
            const g = interpolate(f, [30 + i * 70, 90 + i * 70], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={d * g} fill={`${c}10`} stroke={c} strokeWidth="4" />
                <circle cx={x} cy={y} r="10" fill={c} />
              </g>
            );
          })}
        </g>
        {S.map(([x, y, c], i) => y < 850 && <Sat key={i} x={x} y={y} s={0.6} c={c} />)}
        <g opacity={interpolate(f, [250, 280], [0, 1], clamp)}>
          <circle cx={P[0]} cy={P[1]} r={14 + 6 * Math.sin(f / 5)} fill={M} style={{filter: `drop-shadow(0 0 14px ${M})`}} />
          <text x={P[0] + 30} y={P[1] - 24} fontFamily={H} fontWeight="900" fontSize="36" fill={M}>siz</text>
        </g>
        <g fontFamily={MONO} fontSize="24">
          <text x="1560" y="330" fill={C} opacity={interpolate(f, [40, 60], [0, 1], clamp)}>1 ta: doira</text>
          <text x="1560" y="380" fill={L} opacity={interpolate(f, [110, 130], [0, 1], clamp)}>2 ta: 2 nuqta</text>
          <text x="1560" y="430" fill={OR} opacity={interpolate(f, [180, 200], [0, 1], clamp)}>3 ta: 1 nuqta</text>
        </g>
      </svg>
      <Caps items={[[10, "Bitta yo'ldosh: siz shu doira ustida qayerdadir turibsiz."], [120, "Ikkinchi yo'ldosh imkoniyatni ikki nuqtaga qisqartiradi."], [220, "Uchinchisi bitta nuqtani beradi. Fazoda bu doiralar emas, sferalar."]]} />
    </AbsoluteFill>
  );
};

/* 4. To'rtinchi yo'ldosh */
const Fourth: React.FC = () => {
  const f = useCurrentFrame();
  const err = interpolate(f, [120, 280], [60, 0], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const P = [620, 560];
  const S = [[380, 360, C], [880, 340, L], [420, 840, OR], [900, 820, M]] as const;
  const vars = [['x', C], ['y', L], ['z', OR], ['Δt soat', M]] as const;
  return (
    <AbsoluteFill>
      <Title k="04 · TO'RTINCHI YO'LDOSH" t="Telefon soati xatosini topish" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <defs><clipPath id="cl4"><rect x="0" y="250" width="1260" height="600" /></clipPath></defs>
        <g clipPath="url(#cl4)">
          {S.map(([x, y, c], i) => {
            const d = Math.hypot(P[0] - x, P[1] - y) + err;
            return <circle key={i} cx={x} cy={y} r={d} fill="none" stroke={c} strokeWidth="4" opacity={interpolate(f, [i * 20, i * 20 + 20], [0, 1], clamp)} />;
          })}
          <circle cx={P[0]} cy={P[1]} r={err + 10} fill={`${M}22`} stroke={M} strokeDasharray="6 6" strokeWidth="2" />
        </g>
        {err < 2 && <circle cx={P[0]} cy={P[1]} r="14" fill={M} style={{filter: `drop-shadow(0 0 14px ${M})`}} />}
      </svg>
      <div style={{position: 'absolute', left: 1340, top: 300, fontFamily: H, color: TX}}>
        <div style={{fontSize: 30, color: MU}}>4 noma'lum</div>
        <div style={{display: 'flex', gap: 18, marginTop: 14}}>
          {vars.map(([v, c]) => <div key={v} style={{padding: '10px 18px', border: `3px solid ${c}`, borderRadius: 14, fontFamily: MONO, fontSize: 28, color: c}}>{v}</div>)}
        </div>
        <div style={{fontSize: 30, color: MU, marginTop: 40}}>soat xatosi</div>
        <div style={{fontWeight: 900, fontSize: 64, color: err < 2 ? L : M}}>{(err / 60).toFixed(2).replace('.', ',')} µs</div>
        <div style={{fontFamily: MONO, fontSize: 24, color: MU, marginTop: 8}}>≈ {Math.round((err / 60) * 300)} m xato</div>
      </div>
      <Caps items={[[10, "Telefondagi soat atom soati emas: kichik xato ham yuzlab metr beradi."], [130, "4-yo'ldosh 4-tenglamani beradi: x, y, z va soat xatosi topiladi."], [260, "Xato nolga tushganda barcha sferalar bitta nuqtada kesishadi. Aniqlik: 3–5 m."]]} />
    </AbsoluteFill>
  );
};

/* 5. Orbitalar */
const Orbits: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 720, cy = 560, Re = 90;
  const rings = [
    {r: 125, c: C, p: 90 / 60, n: 'LEO', d: "300–2 000 km · ~90 daqiqa", e: 'Starlink, XKS'},
    {r: 230, c: L, p: 12, n: 'MEO', d: '~20 200 km · 12 soat', e: 'GPS, Galileo'},
    {r: 300, c: OR, p: 24, n: 'GEO', d: '35 786 km · 24 soat', e: 'TV, ob-havo'},
  ];
  const earthA = (f / 30 / 24) * 360 * 4;
  return (
    <AbsoluteFill>
      <Title k="05 · ORBITALAR" t="Balandroq — sekinroq" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <circle cx={cx} cy={cy} r={Re} fill="#0d2a4a" stroke={C} strokeWidth="4" />
        <line x1={cx} y1={cy} x2={cx + Re * Math.cos((earthA * Math.PI) / 180)} y2={cy + Re * Math.sin((earthA * Math.PI) / 180)} stroke={L} strokeWidth="4" />
        {rings.map((g, i) => {
          const a = ((f / 30 / g.p) * 360 * 4 * Math.PI) / 180;
          const op = interpolate(f, [20 + i * 70, 50 + i * 70], [0, 1], clamp);
          return (
            <g key={g.n} opacity={op}>
              <circle cx={cx} cy={cy} r={g.r} fill="none" stroke={g.c} strokeOpacity=".5" strokeWidth="3" strokeDasharray="6 8" />
              <circle cx={cx + g.r * Math.cos(a)} cy={cy + g.r * Math.sin(a)} r="12" fill={g.c} />
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 1160, top: 320, fontFamily: H, color: TX}}>
        {rings.map((g, i) => (
          <div key={g.n} style={{opacity: interpolate(f, [20 + i * 70, 50 + i * 70], [0, 1], clamp), marginBottom: 34}}>
            <div style={{fontWeight: 900, fontSize: 44, color: g.c}}>{g.n}</div>
            <div style={{fontFamily: MONO, fontSize: 26, color: TX}}>{g.d}</div>
            <div style={{fontSize: 26, color: MU}}>{g.e}</div>
          </div>
        ))}
      </div>
      <Caps items={[[10, "Past orbitadagi yo'ldosh Yerni ~90 daqiqada aylanib chiqadi."], [130, "GPS o'rta orbitada: bir aylanish 12 soat."], [240, "Geostatsionar yo'ldosh Yer bilan birga aylanadi va osmonda qimirlamay turadi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Nisbiylik */
const Relativity: React.FC = () => {
  const f = useCurrentFrame();
  const days = interpolate(f, [60, 320], [0, 1], clamp);
  const Clock: React.FC<{x: number; c: string; lbl: string; v: string; sub: string; s: number}> = ({x, c, lbl, v, sub, s}) => {
    const a = (f * 6 * s * Math.PI) / 180;
    return (
      <g>
        <circle cx={x} cy="470" r="120" fill="#0d1526" stroke={c} strokeWidth="5" />
        {Array.from({length: 12}).map((_, i) => <line key={i} x1={x + 100 * Math.cos((i * Math.PI) / 6)} y1={470 + 100 * Math.sin((i * Math.PI) / 6)} x2={x + 110 * Math.cos((i * Math.PI) / 6)} y2={470 + 110 * Math.sin((i * Math.PI) / 6)} stroke={MU} strokeWidth="3" />)}
        <line x1={x} y1="470" x2={x + 90 * Math.sin(a)} y2={470 - 90 * Math.cos(a)} stroke={c} strokeWidth="6" strokeLinecap="round" />
        <text x={x} y="640" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="32" fill={c}>{lbl}</text>
        <text x={x} y="690" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="48" fill={TX}>{v}</text>
        <text x={x} y="730" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>{sub}</text>
      </g>
    );
  };
  return (
    <AbsoluteFill>
      <Title k="06 · NISBIYLIK" t="Eynshteynsiz GPS adashardi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <Clock x={380} c={C} lbl="tezlik (3,9 km/s)" v="−7 µs" sub="maxsus nisbiylik" s={0.98} />
        <Clock x={820} c={L} lbl="zaif gravitatsiya" v="+45 µs" sub="umumiy nisbiylik" s={1.03} />
        <text x="1050" y="490" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="60" fill={TX}>=</text>
        <text x="1300" y="470" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="80" fill={OR}>+38 µs</text>
        <text x="1300" y="520" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>har kuni</text>
        <g opacity={interpolate(f, [200, 230], [0, 1], clamp)}>
          <text x="1300" y="640" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>tuzatilmasa xato</text>
          <text x="1300" y="710" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="64" fill={M}>~{Math.round(days * 10)} km</text>
          <text x="1300" y="750" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>bir kunda</text>
        </g>
      </svg>
      <Caps items={[[10, "Yo'ldosh tez harakatlanadi: maxsus nisbiylik soatni kuniga ~7 µs sekinlashtiradi."], [130, "Gravitatsiya zaifroq: umumiy nisbiylik soatni ~45 µs tezlashtiradi. Jami +38 µs."], [250, "Tuzatilmasa xato kuniga ~10 km ga yig'ilardi. Soatlar oldindan sozlanadi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="11" t="Sun'iy yo'ldosh va GPS" />;
const O: React.FC = () => <Outro t="Vaqt · masofa · joy" />;
const SCENES: Scene[] = [[I, 180], [Signal, 370], [Distance, 370], [Trilat, 370], [Fourth, 380], [Orbits, 370], [Relativity, 380], [O, 210]];
export const GPS_TOTAL = total(SCENES);
export const Gps: React.FC = () => <Video scenes={SCENES} />;
