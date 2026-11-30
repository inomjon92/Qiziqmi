import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const P = '#ff5a5a', N = '#6b8cff', OR = '#ffb03e';
const Nuc: React.FC<{cx: number; cy: number; r: number; n: number; s?: number}> = ({cx, cy, r, n, s = 11}) => (
  <g>{Array.from({length: n}).map((_, i) => { const a = i * 2.4, rr = Math.sqrt(i / n) * r; return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={s} fill={i % 2 ? P : N} />; })}</g>
);

/* 1. Atom */
const Atom: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [150, 260], [1, 0.12], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const cx = 760, cy = 580;
  return (
    <AbsoluteFill>
      <Title k="01 · ATOM" t="Yadro — atomning markazi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <g transform={`translate(${cx},${cy}) scale(${zoom}) translate(${-cx},${-cy})`}><Nuc cx={cx} cy={cy} r={150} n={60} s={20} /></g>
        {[0, 1, 2].map((k) => (
          <g key={k} opacity={interpolate(f, [150, 220], [0, 1], clamp)}>
            <ellipse cx={cx} cy={cy} rx="330" ry="110" fill="none" stroke={C} strokeOpacity=".5" strokeWidth="3" transform={`rotate(${k * 60} ${cx} ${cy})`} />
            <circle cx={cx + Math.cos(f / 15 + k * 2) * 330} cy={cy + Math.sin(f / 15 + k * 2) * 110} r="12" fill={C} transform={`rotate(${k * 60} ${cx} ${cy})`} style={{filter: `drop-shadow(0 0 8px ${C})`}} />
          </g>
        ))}
      </svg>
      <div style={{position: 'absolute', left: 1240, top: 380, fontFamily: H, color: TX, lineHeight: 1.7}}>
        <div style={{fontSize: 38, fontWeight: 800}}><span style={{color: P}}>●</span> proton (+)</div>
        <div style={{fontSize: 38, fontWeight: 800}}><span style={{color: N}}>●</span> neytron (0)</div>
        <div style={{fontSize: 38, fontWeight: 800, opacity: interpolate(f, [160, 200], [0, 1], clamp)}}><span style={{color: C}}>●</span> elektron (−)</div>
      </div>
      <Caps items={[[10, "Yadro proton va neytronlardan iborat. Ularni kuchli yadro kuchi ushlab turadi."], [150, "Yadro atomdan ~100 000 marta kichik, lekin atom massasining 99,9% i shunda."], [270, "Yadro texnologiyasi aynan shu kuchlar ichidagi energiyadan foydalanadi."]]} />
    </AbsoluteFill>
  );
};

/* 2. E = mc² */
const Emc: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [120, 170], [0, -6], clamp);
  return (
    <AbsoluteFill>
      <Title k="02 · E = mc²" t="Yo'qolgan massa — energiya" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <polygon points="960,820 920,880 1000,880" fill="#3a4a6a" />
        <g transform={`rotate(${tilt} 960 820)`}>
          <line x1="560" y1="820" x2="1360" y2="820" stroke={TX} strokeWidth="8" />
          <g><Nuc cx={640} cy={720} r={70} n={40} s={12} /><text x="640" y="610" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="28" fill={TX}>U-235 + n</text></g>
          <g><Nuc cx={1220} cy={735} r={45} n={20} s={11} /><Nuc cx={1320} cy={735} r={40} n={18} s={11} /><text x="1270" y="640" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="28" fill={TX}>bo'laklar + neytronlar</text></g>
        </g>
        <text x="960" y="420" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="110" fill={C} opacity={interpolate(f, [180, 220], [0, 1], clamp)} style={{filter: `drop-shadow(0 0 20px ${C})`}}>E = mc²</text>
        <text x="1300" y="900" textAnchor="middle" fontFamily={MONO} fontSize="28" fill={OR} opacity={interpolate(f, [150, 180], [0, 1], clamp)}>~0,1% massa yengilroq</text>
      </svg>
      <Caps items={[[10, "Bo'linishdan keyin bo'laklarning umumiy massasi boshlang'ichdan biroz kam bo'ladi."], [150, "«Yo'qolgan» massa energiyaga aylangan. Eynshteyn formulasi: E = mc²."], [260, "c² juda katta son — shuning uchun ozgina massa ulkan energiya beradi."]]} />
    </AbsoluteFill>
  );
};

/* 3. Zanjir reaksiya */
const Chain: React.FC = () => {
  const f = useCurrentFrame();
  const gen = Math.min(4, Math.floor(f / 45));
  const tree = (x: number, y: number, w: number, branches: number, col: string, label: string, mx: number) => {
    const els: React.ReactNode[] = [];
    let level = [x];
    for (let g = 0; g <= Math.min(gen, mx); g++) {
      const yy = y + g * 110;
      level.forEach((xx, i) => els.push(<circle key={`${g}-${i}-${xx}`} cx={xx} cy={yy} r={branches > 1 ? Math.max(5, 14 - g * 2.5) : 14} fill={col} style={{filter: `drop-shadow(0 0 8px ${col})`}} />));
      const next: number[] = [];
      if (g < Math.min(gen, mx)) level.forEach((xx) => { for (let b = 0; b < branches; b++) { const nx = branches > 1 ? xx + (b - 1) * (w / Math.pow(3, g + 1)) : xx; next.push(nx); els.push(<line key={`l${g}-${xx}-${b}`} x1={xx} y1={yy} x2={nx} y2={yy + 110} stroke={col} strokeOpacity=".4" strokeWidth="2" />); } });
      level = next;
    }
    els.push(<text key="t" x={x} y={y - 50} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="34" fill={col}>{label}</text>);
    return els;
  };
  return (
    <AbsoluteFill>
      <Title k="03 · ZANJIR REAKSIYA" t="1 → 3 → 9 → 27 …" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {tree(560, 330, 900, 3, P, 'Boshqarilmagan', 4)}
        {tree(1420, 330, 0, 1, L, 'Boshqariladigan (AES)', 4)}
        <text x="560" y="900" textAnchor="middle" fontFamily={MONO} fontSize="28" fill={P}>{Math.pow(3, gen)} ta bo'linish</text>
        <text x="1420" y="900" textAnchor="middle" fontFamily={MONO} fontSize="28" fill={L}>har doim 1 ta</text>
      </svg>
      <Caps items={[[10, "Har bo'linish 2–3 neytron chiqaradi. Ular yangi yadrolarni bo'lsa — zanjir reaksiya."], [140, "Boshqarilmasa, bo'linishlar soni ko'chkidek o'sadi."], [250, "Reaktorda ortiqcha neytronlar yutiladi: har bo'linishdan faqat bittasi davom etadi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Sintez */
const Fusion: React.FC = () => {
  const f = useCurrentFrame();
  const hit = 120;
  const d = interpolate(f, [20, hit], [380, 30], {...clamp, easing: Easing.in(Easing.quad)});
  const sp = interpolate(f, [hit, hit + 50], [0, 1], clamp);
  const cx = 700, cy = 580;
  return (
    <AbsoluteFill>
      <Title k="04 · SINTEZ" t="Yulduzlar energiyasi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {f < hit ? (
          <g>
            <Nuc cx={cx - d} cy={cy} r={16} n={2} s={16} />
            <Nuc cx={cx + d} cy={cy} r={22} n={3} s={16} />
            <text x={cx - d} y={cy - 50} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={TX}>deyteriy</text>
            <text x={cx + d} y={cy - 50} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={TX}>tritiy</text>
          </g>
        ) : (
          <g>
            <circle cx={cx} cy={cy} r={60 + sp * 260} fill="none" stroke="#ffe27a" strokeWidth="6" opacity={1 - sp} />
            <g transform={`translate(${-sp * 180},0)`}><Nuc cx={cx} cy={cy} r={20} n={4} s={16} /><text x={cx} y={cy - 50} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={TX}>geliy</text></g>
            <circle cx={cx + sp * 300} cy={cy} r="14" fill={TX} style={{filter: `drop-shadow(0 0 10px ${TX})`}} />
            <text x={cx} y={cy + 140} textAnchor="middle" fontFamily={MONO} fontSize="32" fill={OR} opacity={sp}>+ 17,6 MeV</text>
          </g>
        )}
        <g transform="translate(1440,580)" opacity={interpolate(f, [200, 240], [0, 1], clamp)}>
          <ellipse rx="300" ry="150" fill="none" stroke="#3a4a6a" strokeWidth="50" />
          <ellipse rx="300" ry="150" fill="none" stroke={M} strokeWidth="14" strokeDasharray="40 24" strokeDashoffset={-f * 4} style={{filter: `drop-shadow(0 0 16px ${M})`}} />
          <text y="240" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="32" fill={TX}>Tokamak: plazma ~150 mln °C</text>
        </g>
      </svg>
      <Caps items={[[10, "Sintez — bo'linishning teskarisi: yengil yadrolar qo'shilib, og'irrog'ini hosil qiladi."], [130, "Quyosh shunday ishlaydi: har soniyada ~4 mln tonna massasi energiyaga aylanadi."], [240, "Yerda sintez uchun plazma magnit maydonda ~150 mln °C gacha qizdiriladi."]]} />
    </AbsoluteFill>
  );
};

/* 5. Yarim yemirilish */
const Decay: React.FC = () => {
  const f = useCurrentFrame();
  const T = 80;
  const t = Math.max(0, f - 20);
  const cols = 16, rows = 10, n = cols * rows;
  const alive = (i: number) => { const x0 = Math.sin(i * 12.9898 + 4.1) * 43758.5453; const r = x0 - Math.floor(x0); return t / T < Math.log2(1 / Math.max(r, 1e-6)); };
  const count = Array.from({length: n}).filter((_, i) => alive(i)).length;
  const curve = Array.from({length: 60}).map((_, i) => i / 59).filter((x) => x * 320 <= t).map((x) => `${1220 + x * 520},${820 - 400 * Math.pow(0.5, (x * 320) / T)}`).join(' ');
  return (
    <AbsoluteFill>
      <Title k="05 · RADIOAKTIVLIK" t="Yarim yemirilish davri" />
      <div style={{position: 'absolute', left: 180, top: 320, display: 'grid', gridTemplateColumns: `repeat(${cols}, 44px)`, gap: 8}}>
        {Array.from({length: n}).map((_, i) => <div key={i} style={{width: 44, height: 44, borderRadius: 22, background: alive(i) ? L : '#1b2a44', boxShadow: alive(i) ? `0 0 10px ${L}88` : 'none'}} />)}
      </div>
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1="1220" y1="820" x2="1760" y2="820" stroke="#3a4a6a" strokeWidth="3" />
        <line x1="1220" y1="820" x2="1220" y2="400" stroke="#3a4a6a" strokeWidth="3" />
        <polyline points={curve} fill="none" stroke={L} strokeWidth="5" />
        {[1, 2, 3].map((k) => <text key={k} x={1220 + ((k * T) / 320) * 520} y="860" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>{k}T</text>)}
        <text x="1490" y="380" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="60" fill={TX}>{count} / {n}</text>
      </svg>
      <Caps items={[[10, "Beqaror yadrolar o'z-o'zidan nurlanib, boshqa yadroga aylanadi."], [100, "Qaysi atom qachon yemirilishini bilib bo'lmaydi, lekin yarmi T vaqtda yemiriladi."], [230, "Uglerod-14 da T ≈ 5 730 yil — arxeologlar qadimiy topilmalar yoshini shunday aniqlaydi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Qo'llanilishi */
const USES: [string, string, string][] = [['Energetika', 'AES — dunyo elektrining ~10%', C], ['Tibbiyot', 'PET, nur terapiyasi — yiliga ~40 mln muolaja', M], ['Kosmos', 'Voyager 1977-yildan beri radioizotop batareyada', L], ['Fan', 'Radiouglerod bilan yoshni aniqlash', OR]];
const Uses: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Title k="06 · QO'LLANILISHI" t="Faqat elektr emas" />
      <div style={{position: 'absolute', left: 160, right: 160, top: 300, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34}}>
        {USES.map((u, i) => {
          const o = interpolate(f, [20 + i * 40, 50 + i * 40], [0, 1], clamp);
          return (
            <div key={i} style={{opacity: o, transform: `translateY(${(1 - o) * 30}px)`, border: `3px solid ${u[2]}`, borderRadius: 24, background: `${u[2]}14`, padding: '34px 40px', boxShadow: `0 0 40px ${u[2]}33`}}>
              <div style={{fontFamily: H, fontWeight: 900, fontSize: 50, color: u[2]}}>{u[0]}</div>
              <div style={{fontFamily: H, fontSize: 32, color: TX, marginTop: 10}}>{u[1]}</div>
            </div>
          );
        })}
      </div>
      <Caps items={[[10, "Yadro texnologiyasi elektr stansiyalardan tashqari ko'p joyda ishlatiladi."], [140, "Shifokorlar radioizotoplar bilan kasallikni aniqlaydi va o'smalarni davolaydi."], [260, "Quyoshdan uzoqdagi kosmik apparatlar yadro batareyasi bilan o'n yillab ishlaydi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="07" t="Yadro" />;
const O: React.FC = () => <Outro t="Bo'linish · sintez · nurlanish" />;
const SCENES: Scene[] = [[I, 180], [Atom, 380], [Emc, 370], [Chain, 360], [Fusion, 370], [Decay, 370], [Uses, 380], [O, 210]];
export const YADRO_TOTAL = total(SCENES);
export const Yadro: React.FC = () => <Video scenes={SCENES} />;
