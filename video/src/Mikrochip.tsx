import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

/* 1. Qumdan kremniy quymagacha */
const Ingot: React.FC = () => {
  const f = useCurrentFrame();
  const len = interpolate(f, [150, 370], [20, 420], clamp);
  const melt = interpolate(f, [90, 150], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="01 · XOMASHYO" t="Qumdan toza kremniyga" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080"><g transform="translate(0,-110)">
        {Array.from({length: 70}).map((_, i) => {
          const sx = 260 + (i % 10) * 26 + ((i * 7) % 11), sy = 640 + Math.floor(i / 10) * 18;
          const t = interpolate(f, [60 + (i % 10) * 3, 130 + (i % 10) * 3], [0, 1], clamp);
          return <circle key={i} cx={sx + (900 - sx) * t} cy={sy + (800 - sy) * t} r="7" fill="#e0c27a" opacity={1 - t * 0.9} />;
        })}
        <text x="400" y="800" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="30" fill={TX}>Kvars qumi (SiO₂)</text>
        <path d="M780 760 H1080 V880 Q930 940 780 880 Z" fill="#1b2a44" stroke="#3a4a6a" strokeWidth="4" />
        <path d="M790 790 H1070 V870 Q930 925 790 870 Z" fill={`rgba(255,${120 + 60 * melt},60,${0.25 + 0.5 * melt})`} style={{filter: melt > 0.5 ? 'drop-shadow(0 0 30px #ff7a3a)' : 'none'}} />
        <text x="930" y="980" textAnchor="middle" fontFamily={MONO} fontSize="26" fill={MU}>eritma ~1 420 °C</text>
        <line x1="930" y1="400" x2="930" y2={790 - len} stroke={MU} strokeWidth="4" />
        <g>
          <rect x={930 - 70} y={790 - len} width="140" height={len} rx="40" fill="url(#ing)" stroke={C} strokeWidth="3" />
          <defs><linearGradient id="ing" x1="0" x2="1"><stop offset="0" stopColor="#5a6f92" /><stop offset=".5" stopColor="#c9d6ea" /><stop offset="1" stopColor="#5a6f92" /></linearGradient></defs>
        </g>
        <text x="1260" y="520" fontFamily={H} fontWeight="800" fontSize="40" fill={C} opacity={interpolate(f, [200, 230], [0, 1], clamp)}>Monokristall quyma</text>
        <text x="1260" y="575" fontFamily={MONO} fontSize="30" fill={L} opacity={interpolate(f, [220, 250], [0, 1], clamp)}>tozaligi 99,9999999%</text>
        <text x="1260" y="625" fontFamily={MONO} fontSize="30" fill={MU} opacity={interpolate(f, [240, 270], [0, 1], clamp)}>diametri 300 mm</text>
      </g></svg>
      <Caps items={[[10, "Chip oddiy kvars qumidan boshlanadi. Undan kremniy ajratib olinadi."], [140, "Kremniy eritiladi. Unga kichik «urug'» kristall botirilib, sekin aylantirib tortiladi."], [260, "Natijada bitta yaxlit kristall — quyma o'sadi. Milliard atomdan faqat bittasi begona."]]} />
    </AbsoluteFill>
  );
};

/* 2. Plastina */
const Wafer: React.FC = () => {
  const f = useCurrentFrame();
  const cuts = Math.floor(interpolate(f, [20, 140], [0, 9], clamp));
  const show = interpolate(f, [150, 190], [0, 1], clamp);
  const dies = Math.floor(interpolate(f, [200, 330], [0, 200], clamp));
  let n = 0;
  return (
    <AbsoluteFill>
      <Title k="02 · PLASTINA" t="Quymadan — yupqa «tanga»lar" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="200" y="420" width="520" height="140" rx="60" fill="url(#ing2)" stroke={C} strokeWidth="3" />
        <defs><linearGradient id="ing2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6f92" /><stop offset=".5" stopColor="#c9d6ea" /><stop offset="1" stopColor="#5a6f92" /></linearGradient></defs>
        {Array.from({length: cuts}).map((_, i) => <line key={i} x1={640 - i * 48} y1="400" x2={640 - i * 48} y2="580" stroke={M} strokeWidth="4" style={{filter: `drop-shadow(0 0 8px ${M})`}} />)}
        <text x="460" y="640" textAnchor="middle" fontFamily={MONO} fontSize="26" fill={MU}>olmos arra · ~0,775 mm qalinlik</text>
        <g opacity={show} transform="translate(1260,500)">
          <circle r="300" fill="#1b2a44" stroke={C} strokeWidth="4" />
          {Array.from({length: 24}).flatMap((_, i) => Array.from({length: 24}).map((__, j) => {
            const x = -288 + i * 24, y = -288 + j * 24;
            if ((x + 12) ** 2 + (y + 12) ** 2 > 280 * 280) return null;
            n++;
            const on = n <= dies;
            return <rect key={i + '-' + j} x={x} y={y} width="21" height="21" rx="2" fill={on ? 'rgba(62,232,255,.65)' : '#2a3d60'} />;
          }))}
          <text y="350" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="30" fill={TX}>300 mm plastina (wafer)</text>
        </g>
      </svg>
      <Caps items={[[10, "Quyma olmos arra bilan millimetrdan ham yupqa plastinalarga kesiladi."], [150, "Plastina oynadek silliq bo'lguncha jilolanadi."], [220, "Bitta plastinada yuzlab bir xil chip birdaniga yasaladi."]]} />
    </AbsoluteFill>
  );
};

/* 3. Fotolitografiya */
const LSTEP = ['Fotorezist surtish', 'Niqob orqali EUV nur', 'Ochiltirish', "Yemirish (etching)", 'Lakni tozalash'];
const Lito: React.FC = () => {
  const f = useCurrentFrame();
  const st = Math.min(4, Math.max(0, Math.floor((f - 20) / 70)));
  const X = 560, W = 800, Y = 640;
  const holes = [0, 2, 3, 5, 7];
  return (
    <AbsoluteFill>
      <Title k="03 · FOTOLITOGRAFIYA" t="Nur bilan sxema chizish" />
      <div style={{position: 'absolute', left: 140, top: 300, display: 'flex', flexDirection: 'column', gap: 18}}>
        {LSTEP.map((s, i) => (
          <div key={i} style={{fontFamily: H, fontWeight: 700, fontSize: 30, color: i === st ? C : i < st ? L : MU, borderLeft: `5px solid ${i === st ? C : i < st ? L : '#3a4a6a'}`, paddingLeft: 16}}>{i + 1}. {s}</div>
        ))}
      </div>
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x={X} y={Y} width={W} height="120" fill="#5a6f92" />
        <text x={X + W / 2} y={Y + 75} textAnchor="middle" fontFamily={MONO} fontSize="26" fill="#0a1120">kremniy</text>
        <rect x={X} y={Y - 40} width={W} height="40" fill="#3ee8ff44" stroke={C} strokeWidth="2" />
        {st <= 3 && <rect x={X} y={Y - 80} width={W} height="40" fill={st >= 0 ? '#ff3d9a66' : 'none'} stroke={M} strokeWidth="2" opacity={interpolate(f, [20, 50], [0, 1], clamp)} />}
        {st >= 2 && st <= 3 && holes.map((h) => <rect key={h} x={X + h * 100 + 20} y={Y - 80} width="60" height="40" fill="#05070d" />)}
        {st >= 3 && holes.map((h) => <rect key={'e' + h} x={X + h * 100 + 20} y={Y - 40} width="60" height={interpolate(f, [230, 280], [0, 40], clamp)} fill="#05070d" />)}
        {st === 1 && (
          <g>
            <rect x={X} y="400" width={W} height="26" fill="#1b2a44" stroke={MU} strokeWidth="2" />
            {holes.map((h) => <rect key={'m' + h} x={X + h * 100 + 20} y="400" width="60" height="26" fill="#05070d" />)}
            <text x={X + W + 20} y="420" fontFamily={MONO} fontSize="24" fill={MU}>niqob</text>
            {holes.map((h) => <rect key={'u' + h} x={X + h * 100 + 20} y="426" width="60" height={Y - 80 - 426} fill="rgba(157,123,255,.45)" style={{filter: 'drop-shadow(0 0 12px #9d7bff)'}} />)}
            {Array.from({length: 8}).map((_, i) => <rect key={'b' + i} x={X + i * 100 + 20} y={310 + ((f * 5 + i * 13) % 80)} width="60" height="6" fill="#9d7bff" />)}
            <text x={X + W / 2} y="290" textAnchor="middle" fontFamily={MONO} fontSize="28" fill="#c0a8ff">EUV · 13,5 nm</text>
          </g>
        )}
      </svg>
      <Caps items={[[10, "Plastinaga yorug'likka sezgir lak — fotorezist surtiladi."], [90, "Niqob orqali ekstremal ultrabinafsha nur tushiriladi: sxema lakka «suratga olinadi»."], [160, "Nur tekkan joylar yuvib tashlanadi, so'ng ochiq qolgan qatlam yemiriladi."], [300, "Bu sikl o'nlab marta takrorlanadi. Hammasi chang deyarli yo'q «toza xona»da bo'ladi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Qatlamlar */
const Layers: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [30, 300], [0, 14], clamp));
  return (
    <AbsoluteFill>
      <Title k="04 · QATLAMLAR" t="Ko'p qavatli mitti shahar" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="460" y="800" width="1000" height="70" fill="#5a6f92" />
        <text x="1500" y="845" fontFamily={MONO} fontSize="26" fill={MU}>kremniy</text>
        {Array.from({length: 12}).map((_, i) => <rect key={'t' + i} x={490 + i * 80} y="770" width="40" height="30" fill={f > 20 ? L : '#3a4a6a'} />)}
        <text x="1500" y="790" fontFamily={MONO} fontSize="26" fill={L}>tranzistorlar</text>
        {Array.from({length: n}).map((_, k) => {
          const y = 740 - k * 32, w = 6 + k * 1.6, gap = 30 + k * 6;
          return (
            <g key={k}>
              {Array.from({length: Math.floor(960 / gap)}).map((__, i) => <rect key={i} x={480 + i * gap} y={y} width={gap - w} height="14" fill="#c98a4a" opacity={0.55 + 0.03 * k} />)}
              {Array.from({length: Math.floor(960 / gap / 2)}).map((__, i) => <rect key={'v' + i} x={480 + i * gap * 2 + 6} y={y + 14} width="6" height="18" fill="#e8a86a" />)}
            </g>
          );
        })}
        <text x="1500" y={740 - Math.max(0, n - 1) * 32 + 12} fontFamily={MONO} fontSize="26" fill="#e8a86a">{n > 0 ? `mis qatlam × ${n}` : ''}</text>
      </svg>
      <Caps items={[[10, "Eng pastda — tranzistorlar. Ular atigi bir necha o'n atom kenglikda."], [120, "Ustiga 10–15 dan ortiq mis «yo'l» qatlami quriladi: ular tranzistorlarni bir-biriga ulaydi."], [260, "Pastki simlar ingichka, yuqoridagilari qalinroq — quvvat va signal shu orqali tarqaladi."]]} />
    </AbsoluteFill>
  );
};

/* 5. Tranzistor evolyutsiyasi */
const Fet: React.FC = () => {
  const f = useCurrentFrame();
  const st = Math.min(2, Math.floor(Math.max(0, f - 20) / 120));
  const names = ['Tekis (planar)', 'FinFET', 'GAA (nanoqatlam)'];
  const on = Math.floor(f / 30) % 2 === 0;
  return (
    <AbsoluteFill>
      <Title k="05 · TRANZISTOR" t="Zatvor kanalni o'raydi" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, display: 'flex', justifyContent: 'center', gap: 60}}>
        {names.map((n, i) => (
          <div key={i} style={{fontFamily: H, fontWeight: 800, fontSize: 34, color: i === st ? C : MU, borderBottom: `4px solid ${i === st ? C : 'transparent'}`, paddingBottom: 8}}>{n}</div>
        ))}
      </div>
      <svg style={{position: 'absolute', left: 560, top: 360}} width="800" height="460" viewBox="0 0 800 460">
        <rect x="100" y="330" width="600" height="60" fill="#5a6f92" />
        {st === 0 && <><rect x="150" y="300" width="500" height="30" fill={on ? 'rgba(182,255,62,.6)' : '#2a3d60'} /><rect x="300" y="200" width="200" height="100" rx="8" fill="rgba(255,61,154,.35)" stroke={M} strokeWidth="4" /></>}
        {st === 1 && <><rect x="340" y="150" width="120" height="180" fill={on ? 'rgba(182,255,62,.6)' : '#2a3d60'} /><path d="M300 330 V120 H500 V330 H470 V150 H330 V330 Z" fill="rgba(255,61,154,.35)" stroke={M} strokeWidth="4" /></>}
        {st === 2 && <>{[0, 1, 2].map((k) => <rect key={k} x="330" y={170 + k * 50} width="140" height="26" rx="6" fill={on ? 'rgba(182,255,62,.7)' : '#2a3d60'} />)}<rect x="300" y="140" width="200" height="190" rx="10" fill="rgba(255,61,154,.25)" stroke={M} strokeWidth="4" /></>}
        <text x="400" y="110" textAnchor="middle" fontFamily={MONO} fontSize="26" fill={M}>zatvor</text>
        <text x="400" y="440" textAnchor="middle" fontFamily={MONO} fontSize="28" fill={on ? L : MU}>{on ? 'kanal ochiq → 1' : 'kanal yopiq → 0'}</text>
      </svg>
      <Caps items={[[10, "Tranzistorlar kichraygan sari tok «sizib» keta boshladi. Yechim — zatvorni kanal atrofiga o'rash."], [140, "FinFET: kanal qanotdek tik turadi, zatvor uni uch tomondan ushlaydi."], [260, "GAA: kanal yupqa qatlamlarga bo'lingan, zatvor ularni to'rt tomondan o'raydi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Mur qonuni */
const PTS: [number, number, string][] = [[1971, 2300, 'Intel 4004'], [1985, 275000, 'Intel 386'], [2000, 42e6, 'Pentium 4'], [2010, 2.3e9, 'Xeon'], [2023, 134e9, 'Apple M2 Ultra']];
const Moore: React.FC = () => {
  const f = useCurrentFrame();
  const X0 = 300, X1 = 1600, Y0 = 820, Y1 = 280;
  const px = (y: number) => X0 + ((y - 1970) / 55) * (X1 - X0);
  const py = (v: number) => Y0 - ((Math.log10(v) - 3) / 9) * (Y0 - Y1);
  const p = interpolate(f, [30, 300], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const shown = PTS.filter((_, i) => p >= i / (PTS.length - 1) - 0.001);
  const fmt = (v: number) => v >= 1e9 ? `${Math.round(v / 1e8) / 10} mlrd` : v >= 1e6 ? `${Math.round(v / 1e6)} mln` : v.toLocaleString('ru-RU');
  return (
    <AbsoluteFill>
      <Title k="06 · MUR QONUNI" t="Har ~2 yilda — ikki baravar" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#3a4a6a" strokeWidth="3" />
        <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 20} stroke="#3a4a6a" strokeWidth="3" />
        {[1970, 1980, 1990, 2000, 2010, 2020].map((y) => <text key={y} x={px(y)} y={Y0 + 40} textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>{y}</text>)}
        {[6, 9, 12].map((e) => <text key={e} x={X0 - 20} y={py(10 ** e) + 8} textAnchor="end" fontFamily={MONO} fontSize="24" fill={MU}>10^{e}</text>)}
        <polyline points={shown.map((q) => `${px(q[0])},${py(q[1])}`).join(' ')} fill="none" stroke={C} strokeWidth="5" style={{filter: `drop-shadow(0 0 10px ${C})`}} />
        {shown.map((q, i) => (
          <g key={i}>
            <circle cx={px(q[0])} cy={py(q[1])} r="12" fill={M} style={{filter: `drop-shadow(0 0 10px ${M})`}} />
            <text x={px(q[0]) - 24} y={py(q[1]) - 22} textAnchor="end" fontFamily={H} fontWeight="700" fontSize="28" fill={TX}>{q[2]}</text>
            <text x={px(q[0]) - 24} y={py(q[1]) + 10} textAnchor="end" fontFamily={MONO} fontSize="24" fill={L}>{fmt(q[1])}</text>
          </g>
        ))}
      </svg>
      <Caps items={[[10, "1965-yilda Gordon Mur: chipdagi tranzistorlar soni muntazam ikki baravar oshadi, dedi."], [150, "1971-yilda 2 300 ta edi. Bugun bitta chipda 100 milliarddan ortiq."], [280, "Bu o'sish sekinlashmoqda: atom o'lchamiga yaqinlashib qoldik."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="03" t="Mikrochip" />;
const O: React.FC = () => <Outro t="Qum → kristall → plastina → chip" />;
const SCENES: Scene[] = [[I, 180], [Ingot, 390], [Wafer, 360], [Lito, 400], [Layers, 360], [Fet, 390], [Moore, 390], [O, 210]];
export const MIKROCHIP_TOTAL = total(SCENES);
export const Mikrochip: React.FC = () => <Video scenes={SCENES} />;
void C;
