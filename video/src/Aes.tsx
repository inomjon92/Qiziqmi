import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e', RED = '#ff5a5a', VI = '#9d7bff';

/* 1. Bo'linish */
const Fission: React.FC = () => {
  const f = useCurrentFrame();
  const hit = 90;
  const nx = interpolate(f, [20, hit], [300, 900], clamp);
  const sp = interpolate(f, [hit, hit + 60], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const flash = interpolate(f, [hit, hit + 6, hit + 30], [0, 1, 0], clamp);
  const nucleus = (cx: number, cy: number, r: number, n: number) => Array.from({length: n}).map((_, i) => {
    const a = i * 2.4, rr = Math.sqrt(i / n) * r;
    return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r="13" fill={i % 2 ? RED : '#6b8cff'} />;
  });
  const outs = [-0.5, 0.15, 0.7];
  return (
    <AbsoluteFill>
      <Title k="01 · BO'LINISH" t="Bitta neytron — ulkan energiya" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {f < hit + 2 && <circle cx={nx} cy={560} r="14" fill={TX} style={{filter: `drop-shadow(0 0 10px ${TX})`}} />}
        {f < hit ? nucleus(960, 560, 90, 60) : (
          <g>
            <g transform={`translate(${-sp * 320},${-sp * 160})`}>{nucleus(960, 560, 60, 30)}</g>
            <g transform={`translate(${sp * 320},${sp * 160})`}>{nucleus(960, 560, 60, 30)}</g>
            {outs.map((a, i) => <circle key={i} cx={960 + Math.cos(a) * sp * 600} cy={560 + Math.sin(a) * sp * 380} r="14" fill={TX} style={{filter: `drop-shadow(0 0 10px ${TX})`}} />)}
            <circle cx="960" cy="560" r={40 + sp * 300} fill="none" stroke={OR} strokeWidth="6" opacity={1 - sp} />
          </g>
        )}
        <circle cx="960" cy="560" r="400" fill={`rgba(255,226,122,${flash * 0.35})`} />
        <text x="960" y="370" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="40" fill={TX} opacity={f < hit ? 1 : 0}>U-235</text>
        <text x="960" y="860" textAnchor="middle" fontFamily={MONO} fontSize="34" fill={OR} opacity={sp}>~200 MeV + 2–3 yangi neytron</text>
      </svg>
      <Caps items={[[10, "AES yuragi — uran-235 yadrosi. Unga sekin neytron tegsa, yadro ikkiga bo'linadi."], [130, "Bo'laklar katta tezlikda uchib, yoqilg'ini qizdiradi. Yana 2–3 ta neytron chiqadi."], [250, "Yangi neytronlar keyingi yadrolarni bo'ladi — zanjir reaksiya boshqariladi."]]} />
    </AbsoluteFill>
  );
};

/* 2. Reaktor va sterjenlar */
const Reactor: React.FC = () => {
  const f = useCurrentFrame();
  const scram = f > 300;
  const rod = scram ? interpolate(f, [300, 315], [120, 320], clamp) : interpolate(f, [30, 120, 180, 260], [320, 120, 120, 220], clamp);
  const power = Math.max(0, Math.min(100, Math.round(((320 - rod) / 200) * 100)));
  const X = 620, Y = 340, W = 520, Hh = 440;
  return (
    <AbsoluteFill>
      <Title k="02 · REAKTOR" t="Boshqaruv sterjenlari" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x={X} y={Y} width={W} height={Hh} rx="40" fill="rgba(62,232,255,.06)" stroke={C} strokeWidth="5" />
        {Array.from({length: 7}).map((_, i) => (
          <rect key={'f' + i} x={X + 50 + i * 66} y={Y + 120} width="26" height="300" rx="8" fill={`rgba(255,${200 - power},80,${0.35 + power / 200})`} style={{filter: power > 30 ? `drop-shadow(0 0 ${power / 6}px ${OR})` : 'none'}} />
        ))}
        {Array.from({length: 6}).map((_, i) => (
          <rect key={'r' + i} x={X + 92 + i * 66} y={Y - 200 + rod} width="18" height="300" rx="6" fill="#3a4a6a" stroke={TX} strokeWidth="2" />
        ))}
        {scram && <text x={X + W / 2} y={Y - 40} textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="56" fill={RED}>SCRAM</text>}
      </svg>
      <div style={{position: 'absolute', left: 1260, top: 380, fontFamily: H, color: TX}}>
        <div style={{fontSize: 30, color: MU}}>reaktor quvvati</div>
        <div style={{fontWeight: 900, fontSize: 96, color: power > 70 ? OR : power > 5 ? C : MU}}>{power}%</div>
        <div style={{width: 420, height: 16, borderRadius: 8, background: '#1b2a44', marginTop: 10}}><div style={{width: `${power}%`, height: '100%', borderRadius: 8, background: `linear-gradient(90deg, ${C}, ${OR})`}} /></div>
        <div style={{fontFamily: MONO, fontSize: 26, color: MU, marginTop: 24}}>sterjenlar: bor / kadmiy</div>
      </div>
      <Caps items={[[10, "Yoqilg'i — uran tabletkalari solingan uzun sterjenlar. Ular suv ichida turadi."], [130, "Boshqaruv sterjenlari neytronlarni yutadi: tushirilsa quvvat kamayadi, ko'tarilsa oshadi."], [300, "Xavf bo'lsa, barcha sterjenlar bir necha soniyada tushadi — reaksiya to'xtaydi."]]} />
    </AbsoluteFill>
  );
};

/* 3. Ikki kontur */
const Loops: React.FC = () => {
  const f = useCurrentFrame();
  const dots = (pts: [number, number][], col: string, n: number, speed: number) => {
    const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const L0 = segs.reduce((a, b) => a + b, 0);
    return Array.from({length: n}).map((_, k) => {
      let d = (f * speed + (k * L0) / n) % L0;
      let i = 0;
      while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; }
      const t = d / segs[i];
      const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t;
      return <circle key={k} cx={x} cy={y} r="8" fill={col} />;
    });
  };
  const p1: [number, number][] = [[340, 440], [340, 330], [620, 330], [620, 700], [340, 700], [340, 600]];
  const p2: [number, number][] = [[700, 420], [700, 330], [1060, 330], [1060, 420], [1060, 640], [1060, 720], [700, 720], [700, 620]];
  const show = (s: number) => interpolate(f, [s, s + 20], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="03 · ISSIQLIKDAN ELEKTRGA" t="Ikki kontur, bitta turbina" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <polyline points={p1.map((p) => p.join(',')).join(' ')} fill="none" stroke={RED} strokeOpacity=".35" strokeWidth="14" />
        {dots(p1, RED, 14, 4)}
        <rect x="250" y="440" width="180" height="160" rx="30" fill="rgba(255,176,62,.25)" stroke={OR} strokeWidth="4" />
        <text x="340" y="530" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="28" fill={TX}>Reaktor</text>
        <g opacity={show(80)}>
          <polyline points={p2.map((p) => p.join(',')).join(' ')} fill="none" stroke={C} strokeOpacity=".35" strokeWidth="14" />
          {dots(p2, f % 2 ? '#e8f1ff' : C, 16, 5)}
          <rect x="600" y="420" width="160" height="200" rx="20" fill="#0d1526" stroke={TX} strokeWidth="4" />
          <text x="680" y="510" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="24" fill={TX}>Bug'</text>
          <text x="680" y="540" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="24" fill={TX}>generatori</text>
        </g>
        <g opacity={show(160)}>
          <polygon points="1000,420 1120,380 1120,660 1000,620" fill="rgba(62,232,255,.15)" stroke={C} strokeWidth="4" />
          <text x="1060" y="530" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="24" fill={TX}>Turbina</text>
          <line x1="1120" y1="520" x2="1220" y2="520" stroke={TX} strokeWidth="10" />
          <rect x="1220" y="450" width="160" height="140" rx="20" fill="rgba(182,255,62,.15)" stroke={L} strokeWidth="4" />
          <text x="1300" y="528" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="24" fill={TX}>Generator</text>
          <path d="M1380 520 H1520" stroke={L} strokeWidth="6" strokeDasharray="14 10" strokeDashoffset={-f * 3} />
          <text x="1600" y="530" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="44" fill={L}>⚡</text>
        </g>
        <g opacity={show(250)}>
          <path d="M1500 820 Q1540 640 1500 600 H1720 Q1680 640 1720 820 Z" fill="rgba(142,163,196,.15)" stroke={MU} strokeWidth="4" />
          {Array.from({length: 5}).map((_, i) => <circle key={i} cx={1610 + Math.sin(f / 10 + i) * 20} cy={580 - ((f * 1.5 + i * 30) % 150)} r={18 + i * 3} fill="rgba(232,241,255,.12)" />)}
          <text x="1610" y="860" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>sovutish minorasi (faqat bug')</text>
        </g>
      </svg>
      <Caps items={[[10, "1-kontur: reaktordagi suv ~300 °C gacha qiziydi, lekin yuqori bosim tufayli qaynamaydi."], [90, "Bug' generatorida bu issiqlik 2-kontur suviga o'tadi va u bug'ga aylanadi."], [170, "Bug' turbinani aylantiradi, turbina esa generatorni — elektr hosil bo'ladi."], [260, "Minoradan chiqayotgan oq bulut — oddiy suv bug'i. Radioaktiv suv 1-konturdan chiqmaydi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Generator */
const Gen: React.FC = () => {
  const f = useCurrentFrame();
  const a = f * 0.1;
  const cx = 600, cy = 580;
  const wave = Array.from({length: 120}).map((_, i) => `${1060 + i * 6},${580 - Math.sin(a - i * 0.1) * 140}`).join(' ');
  return (
    <AbsoluteFill>
      <Title k="04 · GENERATOR" t="Aylanuvchi magnit → tok" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <circle cx={cx} cy={cy} r="240" fill="none" stroke={OR} strokeWidth="22" strokeDasharray="30 18" />
        <g transform={`rotate(${(a * 180) / Math.PI} ${cx} ${cy})`}>
          <rect x={cx - 50} y={cy - 190} width="100" height="190" fill={M} />
          <rect x={cx - 50} y={cy} width="100" height="190" fill={C} />
          <text x={cx} y={cy - 90} textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="44" fill="#05070d">N</text>
          <text x={cx} y={cy + 110} textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="44" fill="#05070d">S</text>
        </g>
        <text x={cx + 290} y={cy - 230} fontFamily={MONO} fontSize="26" fill={OR}>mis chulg'am</text>
        <line x1="1060" y1="580" x2="1780" y2="580" stroke="#3a4a6a" strokeWidth="2" />
        <polyline points={wave} fill="none" stroke={L} strokeWidth="5" style={{filter: `drop-shadow(0 0 8px ${L})`}} />
        <text x="1420" y="380" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="40" fill={TX}>50 Hz o'zgaruvchan tok</text>
        <text x="1420" y="820" textAnchor="middle" fontFamily={MONO} fontSize="28" fill={MU}>3 000 ayl/min</text>
      </svg>
      <Caps items={[[10, "Generator ichida magnit aylanadi, atrofida esa mis simlar o'ralgan."], [130, "O'zgaruvchan magnit maydon simlarda tok hosil qiladi — bu elektromagnit induksiya."], [240, "Bir blok ~1 000 MVt beradi: bu yuz minglab xonadonni elektr bilan ta'minlaydi."]]} />
    </AbsoluteFill>
  );
};

/* 5. Xavfsizlik to'siqlari */
const BAR: [string, string, string][] = [['Yoqilg\'i tabletkasi', 'keramik UO₂', OR], ['Sterjen qobig\'i', 'sirkoniy qotishma', VI], ['Reaktor korpusi', '~20 sm po\'lat', C], ['Himoya qobig\'i', '1+ m temirbeton', L]];
const Safety: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 620, cy = 590;
  return (
    <AbsoluteFill>
      <Title k="05 · XAVFSIZLIK" t="To'siq ustiga to'siq" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {BAR.map((b, i) => {
          const k = BAR.length - 1 - i;
          const r = 60 + k * 70;
          const o = interpolate(f, [20 + k * 50, 50 + k * 50], [0, 1], clamp);
          return <circle key={i} cx={cx} cy={cy} r={r} fill={`${BAR[k][2]}14`} stroke={BAR[k][2]} strokeWidth={k === 3 ? 14 : 6} opacity={o} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 1080, top: 330, display: 'flex', flexDirection: 'column', gap: 26}}>
        {BAR.map((b, i) => (
          <div key={i} style={{borderLeft: `6px solid ${b[2]}`, paddingLeft: 20, opacity: interpolate(f, [20 + i * 50, 50 + i * 50], [0, 1], clamp)}}>
            <div style={{fontFamily: H, fontWeight: 800, fontSize: 38, color: TX}}>{i + 1}. {b[0]}</div>
            <div style={{fontFamily: MONO, fontSize: 26, color: b[2]}}>{b[1]}</div>
          </div>
        ))}
      </div>
      <Caps items={[[10, "Radioaktiv moddalarni bir nechta mustaqil to'siq ushlab turadi."], [130, "Tashqi himoya qobig'i samolyot urilishiga ham bardosh beradigan qilib quriladi."], [250, "Elektr o'chsa ham, ko'p reaktorlar o'zini tabiiy sirkulyatsiya bilan sovuta oladi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Taqqoslash */
const CO2: [string, number, string][] = [['Ko\'mir', 820, '#8ea3c4'], ['Gaz', 490, OR], ['Quyosh', 45, '#ffe27a'], ['AES', 12, C], ['Shamol', 11, L]];
const Compare: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Title k="06 · TAQQOSLASH" t="Kichik yoqilg'i, kam CO₂" />
      <div style={{position: 'absolute', left: 140, top: 300, width: 640, fontFamily: H, color: TX}}>
        <div style={{fontSize: 34, color: MU}}>1 kg uran-235 bo'linsa:</div>
        <div style={{fontWeight: 900, fontSize: 110, color: C, opacity: interpolate(f, [20, 50], [0, 1], clamp)}}>≈ 2 700 t</div>
        <div style={{fontSize: 40, fontWeight: 700}}>ko'mirchalik issiqlik</div>
      </div>
      <div style={{position: 'absolute', left: 900, top: 290, display: 'flex', flexDirection: 'column', gap: 22}}>
        <div style={{fontFamily: MONO, fontSize: 26, color: MU}}>g CO₂ / kVt·soat (butun hayot sikli)</div>
        {CO2.map((c, i) => {
          const w = interpolate(f, [120 + i * 20, 170 + i * 20], [0, Math.max(10, c[1] * 0.8)], {...clamp, easing: Easing.out(Easing.cubic)});
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: 130, fontFamily: H, fontWeight: 700, fontSize: 30, color: TX}}>{c[0]}</div>
              <div style={{width: w, height: 48, borderRadius: 10, background: `${c[2]}33`, border: `3px solid ${c[2]}`}} />
              <div style={{fontFamily: MONO, fontSize: 28, color: c[2]}}>~{c[1]}</div>
            </div>
          );
        })}
      </div>
      <Caps items={[[10, "Yadro yoqilg'isi juda zich: bir necha tonna yoqilg'i reaktorni 1,5–2 yil ishlatadi."], [140, "AES ishlayotganda CO₂ chiqarmaydi. Butun hayot siklida — shamol darajasida."], [260, "Asosiy muammo — ishlatilgan yoqilg'ini xavfsiz saqlash. U ko'p yillar sovutiladi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="06" t="AES" />;
const O: React.FC = () => <Outro t="Bo'linish → issiqlik → bug' → elektr" />;
const SCENES: Scene[] = [[I, 180], [Fission, 360], [Reactor, 400], [Loops, 400], [Gen, 360], [Safety, 360], [Compare, 380], [O, 210]];
export const AES_TOTAL = total(SCENES);
export const Aes: React.FC = () => <Video scenes={SCENES} />;
