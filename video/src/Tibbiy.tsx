import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e';
const BONE = '#e9f1ff';

/* simple arm: soft tissue + bone */
const Limb: React.FC<{x: number; y: number; xray?: number}> = ({x, y, xray = 0}) => (
  <g>
    <rect x={x} y={y} width="420" height="130" rx="65" fill={`rgba(255,176,62,${0.25 * (1 - xray)})`} stroke={OR} strokeOpacity={0.6 * (1 - xray) + 0.1} strokeWidth="3" />
    <rect x={x + 40} y={y + 50} width="340" height="30" rx="15" fill={BONE} opacity={0.3 + xray * 0.7} />
    <circle cx={x + 40} cy={y + 65} r="26" fill={BONE} opacity={0.3 + xray * 0.7} />
    <circle cx={x + 380} cy={y + 65} r="26" fill={BONE} opacity={0.3 + xray * 0.7} />
  </g>
);

/* 1. Rentgen */
const Xray: React.FC = () => {
  const f = useCurrentFrame();
  const on = interpolate(f, [40, 70], [0, 1], clamp);
  const img = interpolate(f, [130, 190], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="01 · RENTGEN" t="Suyak nurni ushlab qoladi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="160" y="420" width="120" height="120" rx="12" fill="#1a2b52" stroke={M} strokeWidth="3" />
        <text x="220" y="585" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>trubka</text>
        {Array.from({length: 9}, (_, i) => {
          const yy = 330 + i * 38;
          const hitBone = yy > 440 && yy < 520;
          const end = hitBone ? 640 : 1000;
          const dash = (f * 6) % 40;
          return <line key={i} x1="280" y1="480" x2={end} y2={yy} stroke={hitBone ? M : '#9b7bff'} strokeWidth="3" strokeDasharray="14 10" strokeDashoffset={-dash} opacity={on * 0.8} />;
        })}
        <Limb x={420} y={415} />
        <rect x="1000" y="300" width="20" height="360" fill="#1a2b52" stroke={C} strokeWidth="2" />
        <rect x="1080" y="300" width="560" height="360" rx="10" fill="#0a0f1c" stroke="#24324f" strokeWidth="2" />
        <g opacity={img} transform="translate(1150,415)">
          <rect x="0" y="0" width="420" height="130" rx="65" fill="rgba(233,241,255,.12)" />
          <rect x="40" y="50" width="340" height="30" rx="15" fill={BONE} />
          <circle cx="40" cy="65" r="26" fill={BONE} />
          <circle cx="380" cy="65" r="26" fill={BONE} />
        </g>
        <text x="1360" y="700" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>suyak — oq, to'qima — qora</text>
      </svg>
      <Caps items={[[10, "Rentgen trubkasida 50–150 kV bilan tezlashgan elektronlar volframga urilib nur chiqaradi."], [130, "Yumshoq to'qima nurni o'tkazadi, kalsiyga boy suyak esa ushlab qoladi."], [250, "Shuning uchun suratda suyak oq ko'rinadi. 1895-yilda kashf etilgan."]]} />
    </AbsoluteFill>
  );
};

/* 2. KT */
const Ct: React.FC = () => {
  const f = useCurrentFrame();
  const a = f * 4;
  const recon = interpolate(f, [120, 300], [0, 1], clamp);
  const cx = 560, cy = 560;
  return (
    <AbsoluteFill>
      <Title k="02 · KT" t="Yuzlab burchakdan — 3D" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <circle cx={cx} cy={cy} r="240" fill="none" stroke="#24324f" strokeWidth="30" />
        <ellipse cx={cx} cy={cy} rx="130" ry="95" fill="rgba(255,176,62,.18)" stroke={OR} strokeWidth="3" />
        <circle cx={cx - 50} cy={cy} r="30" fill="rgba(62,232,255,.25)" />
        <circle cx={cx + 50} cy={cy} r="30" fill="rgba(62,232,255,.25)" />
        <circle cx={cx} cy={cy + 70} r="18" fill={BONE} opacity=".8" />
        <g transform={`rotate(${a} ${cx} ${cy})`}>
          <rect x={cx - 30} y={cy - 270} width="60" height="40" rx="6" fill={M} />
          <path d={`M${cx} ${cy - 230} L${cx - 170} ${cy + 230} L${cx + 170} ${cy + 230} Z`} fill={M} opacity=".1" />
          <path d={`M${cx - 180} ${cy + 240} Q ${cx} ${cy + 275} ${cx + 180} ${cy + 240}`} stroke={C} strokeWidth="14" fill="none" />
        </g>
        {/* reconstruction */}
        <g transform="translate(1150,330)">
          <rect x="0" y="0" width="460" height="460" rx="10" fill="#0a0f1c" stroke="#24324f" strokeWidth="2" />
          <g opacity={recon}>
            <ellipse cx="230" cy="230" rx="170" ry="125" fill="rgba(233,241,255,.18)" />
            <ellipse cx="164" cy="230" rx="44" ry="50" fill="#05070d" />
            <ellipse cx="296" cy="230" rx="44" ry="50" fill="#05070d" />
            <circle cx="230" cy="322" r="24" fill={BONE} />
          </g>
          <text x="230" y="500" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>ko'ndalang kesim</text>
        </g>
      </svg>
      <Caps items={[[10, "Kompyuter tomografiyada trubka va detektorlar bemor atrofida aylanadi."], [130, "Yuzlab burchakdan o'lchangan ma'lumotdan kompyuter tananing «tilimini» tiklaydi."], [250, "Tilimlar ustma-ust qo'yilib, 3D tasvir hosil bo'ladi."]]} />
    </AbsoluteFill>
  );
};

/* 3. UZI */
const Us: React.FC = () => {
  const f = useCurrentFrame();
  const T = 90;
  const t = (f % T) / T;
  const depth = 320;
  const out = t < 0.5;
  const py = out ? 340 + t * 2 * depth : 340 + (1 - t) * 2 * depth;
  return (
    <AbsoluteFill>
      <Title k="03 · ULTRATOVUSH" t="Aks-sadodan rasm" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="200" y="330" width="700" height="460" rx="20" fill="rgba(255,176,62,.1)" stroke={OR} strokeOpacity=".5" strokeWidth="3" />
        <ellipse cx="550" cy={340 + depth + 30} rx="150" ry="60" fill="rgba(255,61,154,.2)" stroke={M} strokeWidth="3" />
        <rect x="500" y="270" width="100" height="60" rx="12" fill="#1a2b52" stroke={C} strokeWidth="3" />
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M${490 - k * 6} ${py - 8 + k * 12} Q 550 ${py + (out ? 20 : -20) + k * 12} ${610 + k * 6} ${py - 8 + k * 12}`} stroke={out ? C : L} strokeWidth="4" fill="none" opacity={1 - k * 0.3} />
        ))}
        <line x1="960" y1="340" x2="960" y2={340 + depth} stroke={MU} strokeWidth="2" strokeDasharray="6 6" />
        <text x="980" y={340 + depth / 2} fontFamily={MONO} fontSize="26" fill={MU}>d</text>
      </svg>
      <div style={{position: 'absolute', left: 1100, top: 350, fontFamily: H, color: TX}}>
        <div style={{fontFamily: MONO, fontSize: 44, color: L, marginBottom: 30}}>d = v · t / 2</div>
        {[['~1 540 m/s', 'to\'qimada tovush tezligi', C], ['2–18 MGs', 'chastota — quloq eshitmaydi', OR], ['pyezokristall', 'tovush chiqaradi va qabul qiladi', M]].map(([a, b, c], i) => (
          <div key={a} style={{opacity: interpolate(f, [60 + i * 50, 90 + i * 50], [0, 1], clamp), marginBottom: 24}}>
            <div style={{fontWeight: 900, fontSize: 38, color: c}}>{a}</div>
            <div style={{fontSize: 26, color: MU}}>{b}</div>
          </div>
        ))}
      </div>
      <Caps items={[[10, "UZI datchigi quloq eshitmaydigan baland tovush yuboradi."], [120, "Tovush organlardan qaytadi; qaytish vaqtidan chuqurlik hisoblanadi."], [240, "Nurlanish yo'q — shuning uchun homiladorlikda ham xavfsiz ishlatiladi."]]} />
    </AbsoluteFill>
  );
};

/* 4. MRT */
const Mri: React.FC = () => {
  const f = useCurrentFrame();
  const align = interpolate(f, [30, 100], [0, 1], clamp);
  const pulse = f > 150 && f < 175;
  const tip = f < 150 ? 0 : f < 175 ? (f - 150) / 25 : Math.exp(-(f - 175) / 60);
  const sig = f > 175 ? Math.exp(-(f - 175) / 60) : 0;
  const pts = Array.from({length: 20}, (_, i) => [300 + (i % 5) * 110, 410 + Math.floor(i / 5) * 110, (i * 137) % 360]);
  return (
    <AbsoluteFill>
      <Title k="04 · MRT" t="Protonlarni «kuylatish»" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <text x="250" y="330" fontFamily={MONO} fontSize="26" fill={C}>B₀ ↑ 1,5–3 Tl</text>
        {pts.map(([x, y, r0], i) => {
          const base = r0 * (1 - align);
          const prec = tip * 90 * Math.sin((f / 3 + i) * 0.6) * 0 + tip * 90;
          const ang = ((base + prec) * Math.PI) / 180;
          const wob = tip > 0.05 ? Math.sin(f / 2 + i) * 20 * tip : 0;
          const dx = Math.sin(ang) * 40 + wob, dy = -Math.cos(ang) * 40;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="14" fill={M} opacity=".8" />
              <line x1={x - dx * 0.3} y1={y - dy * 0.3} x2={x + dx} y2={y + dy} stroke={TX} strokeWidth="4" />
              <circle cx={x + dx} cy={y + dy} r="5" fill={TX} />
            </g>
          );
        })}
        {pulse && <rect x="230" y="350" width="560" height="460" rx="12" fill={L} opacity={0.12} />}
        <g transform="translate(1000,420)">
          <rect x="0" y="0" width="640" height="260" rx="10" fill="#0a0f1c" stroke="#24324f" strokeWidth="2" />
          <path d={Array.from({length: 120}, (_, i) => {
            const x = 20 + i * 5;
            const k = Math.max(0, f - 175 - (120 - i) * 0.5);
            const y = 130 - (f > 175 ? Math.sin(i * 0.9) * 90 * sig * Math.exp(-i / 80) : 0);
            return `${i ? 'L' : 'M'}${x} ${k >= 0 ? y : 130}`;
          }).join(' ')} stroke={L} strokeWidth="3" fill="none" />
          <text x="20" y="-16" fontFamily={MONO} fontSize="24" fill={MU}>radiosignal (≈64 MGs, 1,5 Tl da)</text>
        </g>
      </svg>
      <Caps items={[[10, "Kuchli magnit maydonda vodorod yadrolari — protonlar — maydon bo'ylab tekislanadi."], [140, "Radio impuls ularni og'diradi; impuls o'chgach protonlar qaytayotib signal chiqaradi."], [260, "To'qimalarda qaytish tezligi turlicha — shundan miya va mushaklar aniq ko'rinadi."]]} />
    </AbsoluteFill>
  );
};

/* 5. EKG va boshqalar */
const Ecg: React.FC = () => {
  const f = useCurrentFrame();
  const W = 1400;
  const beat = (x: number) => {
    const p = x % 280;
    if (p > 100 && p < 115) return -(p - 100) * 2;
    if (p >= 115 && p < 125) return -30 + (p - 115) * 18;
    if (p >= 125 && p < 135) return 150 - (p - 125) * 24;
    if (p >= 135 && p < 145) return -90 + (p - 135) * 9;
    if (p > 180 && p < 220) return -Math.sin(((p - 180) / 40) * Math.PI) * 30;
    if (p > 40 && p < 70) return -Math.sin(((p - 40) / 30) * Math.PI) * 15;
    return 0;
  };
  const head = (f * 8) % W;
  const d = Array.from({length: W / 4}, (_, i) => {
    const x = i * 4;
    return `${i ? 'L' : 'M'}${260 + x} ${430 - beat(x) * 0.9}`;
  }).join(' ');
  return (
    <AbsoluteFill>
      <Title k="05 · EKG VA BOSHQALAR" t="Yurakning elektr signali" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <clipPath id="ek"><rect x="260" y="290" width={head} height="300" /></clipPath>
        <path d={d} stroke={L} strokeWidth="5" fill="none" clipPath="url(#ek)" />
        <circle cx={260 + head} cy={430 - beat(head) * 0.9} r="9" fill={L} />
      </svg>
      <div style={{position: 'absolute', left: 260, top: 610, display: 'flex', gap: 24, fontFamily: H}}>
        {[['Endoskop', 'tolali kamera', C], ['PET', 'belgili glyukoza', M], ['Dializ', 'qonni tozalaydi', OR], ['Kardiostimulyator', 'yurak ritmi', L]].map(([a, b, c], i) => {
          const o = interpolate(f, [120 + i * 35, 150 + i * 35], [0, 1], clamp);
          return (
            <div key={a} style={{opacity: o, padding: '20px 26px', border: `2px solid ${c}`, borderRadius: 14, background: '#0b1224', width: 340}}>
              <div style={{fontWeight: 900, fontSize: 32, color: c}}>{a}</div>
              <div style={{fontSize: 24, color: MU}}>{b}</div>
            </div>
          );
        })}
      </div>
      <Caps items={[[10, "EKG yurak har urganda hosil bo'ladigan millivoltli elektr signalini yozadi."], [120, "Endoskop, PET, dializ va kardiostimulyator ham fizika va elektronikaga tayanadi."], [240, "Har bir apparat — fizikaning hayot saqlovchi qo'llanilishi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Doza */
const Dose: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, number, string, string][] = [
    ['Ko\'krak rentgeni', 0.1, '~0,1 mZv', C],
    ['Bosh KT', 2, '~2 mZv', OR],
    ['Yillik tabiiy fon', 2.5, '~2–3 mZv', L],
    ['UZI va MRT', 0, 'nurlanish yo\'q', M],
  ];
  return (
    <AbsoluteFill>
      <Title k="06 · XAVFSIZLIK" t="Qancha nurlanish?" />
      <div style={{position: 'absolute', left: 200, top: 320, fontFamily: H, width: 1500}}>
        {rows.map(([a, v, t, c], i) => {
          const g = interpolate(f, [20 + i * 40, 80 + i * 40], [0, 1], clamp);
          return (
            <div key={a} style={{display: 'flex', alignItems: 'center', marginBottom: 40}}>
              <div style={{width: 380, fontSize: 34, color: TX, fontWeight: 700}}>{a}</div>
              <div style={{height: 44, width: Math.max(8, v * 360) * g, background: c, borderRadius: 8, opacity: v ? 0.85 : 0.4}} />
              <div style={{marginLeft: 24, fontFamily: MONO, fontSize: 30, color: c, opacity: g}}>{t}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 200, top: 700, fontFamily: MONO, fontSize: 30, color: TX, opacity: interpolate(f, [220, 250], [0, 1], clamp)}}>
        ALARA — <span style={{color: L}}>oqilona erishish mumkin bo'lgan eng past doza</span>
      </div>
      <Caps items={[[10, "Bitta ko'krak rentgeni ~0,1 mZv — bir necha kunlik tabiiy fon nurlanishiga teng."], [130, "Bosh KT ~2 mZv; inson yiliga tabiiy fondan 2–3 mZv oladi."], [240, "UZI va MRT da ionlovchi nurlanish umuman yo'q."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="18" t="Tibbiy texnika" />;
const O: React.FC = () => <Outro t="Kesmasdan ichkariga qarash" />;
const SCENES: Scene[] = [[I, 180], [Xray, 370], [Ct, 370], [Us, 370], [Mri, 380], [Ecg, 360], [Dose, 360], [O, 210]];
export const TIBBIY_TOTAL = total(SCENES);
export const Tibbiy: React.FC = () => <Video scenes={SCENES} />;
