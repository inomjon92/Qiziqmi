import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

const C = '#3ee8ff', M = '#ff3d9a', L = '#b6ff3e', BG = '#05070d', TX = '#e8f1ff', MU = '#8ea3c4';
const H = "'Inter Display', 'Inter', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const SCENES: [string, number][] = [
  ['intro', 180], ['bit', 390], ['tranz', 420], ['qism', 570], ['sikl', 450], ['xotira', 390], ['chip', 420], ['outro', 210],
];
export const TOTAL = SCENES.reduce((a, s) => a + s[1], 0);

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const x = 50 + Math.sin(f / 90) * 20, y = 40 + Math.cos(f / 120) * 15;
  return (
    <AbsoluteFill style={{background: BG}}>
      <AbsoluteFill style={{background: `radial-gradient(900px 600px at ${x}% ${y}%, rgba(62,232,255,.14), transparent 60%), radial-gradient(700px 500px at ${100 - x}% ${100 - y}%, rgba(255,61,154,.12), transparent 60%)`}} />
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(62,232,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(62,232,255,.06) 1px, transparent 1px)', backgroundSize: '64px 64px', backgroundPosition: `0 ${f * 0.4}px`}} />
    </AbsoluteFill>
  );
};

const Fade: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 15, d - 15, d], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

const Title: React.FC<{k: string; t: string}> = ({k, t}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 18}});
  return (
    <div style={{position: 'absolute', left: 120, top: 90, transform: `translateY(${(1 - s) * 30}px)`, opacity: s}}>
      <div style={{fontFamily: MONO, color: C, fontSize: 24, letterSpacing: 4}}>{k}</div>
      <div style={{fontFamily: H, fontWeight: 800, color: TX, fontSize: 68, marginTop: 8}}>{t}</div>
    </div>
  );
};

const Caps: React.FC<{items: [number, string][]}> = ({items}) => {
  const f = useCurrentFrame();
  let cur = -1;
  items.forEach((it, i) => { if (f >= it[0]) cur = i; });
  if (cur < 0) return null;
  const st = items[cur][0];
  const o = interpolate(f - st, [0, 12], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center'}}>
      <div style={{maxWidth: 1500, padding: '22px 40px', background: 'rgba(10,16,30,.78)', border: '1px solid rgba(62,232,255,.3)', borderRadius: 18, color: TX, fontFamily: H, fontSize: 38, fontWeight: 500, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 12}px)`, boxShadow: '0 0 40px rgba(62,232,255,.12)'}}>
        {items[cur][1]}
      </div>
    </div>
  );
};

const glow = (c: string, a = 0.6) => `0 0 24px ${c}${Math.round(a * 255).toString(16).padStart(2, '0')}`;

/* 1. Intro */
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 10, fps, config: {damping: 14}});
  const s2 = spring({frame: f - 35, fps, config: {damping: 16}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
      <div style={{fontFamily: MONO, color: C, fontSize: 28, letterSpacing: 8, opacity: s}}>SOHA 01 / 18</div>
      <div style={{fontFamily: H, fontWeight: 900, fontSize: 150, color: TX, transform: `scale(${0.8 + s * 0.2})`, opacity: s, textShadow: glow(C, 0.4)}}>Kompyuter</div>
      <div style={{fontFamily: H, fontWeight: 800, fontSize: 84, opacity: s2, background: `linear-gradient(90deg, ${C}, ${M})`, WebkitBackgroundClip: 'text', color: 'transparent'}}>qanday ishlaydi?</div>
      <div style={{marginTop: 40, width: interpolate(f, [40, 120], [0, 700], clamp), height: 3, background: `linear-gradient(90deg, transparent, ${C}, ${M}, transparent)`}} />
    </AbsoluteFill>
  );
};

/* 2. Bit */
const Bit: React.FC = () => {
  const f = useCurrentFrame();
  const A = '01000001';
  const count = Math.floor(interpolate(f, [30, 170], [0, 255], clamp));
  const bits = f < 190 ? count.toString(2).padStart(8, '0') : A;
  return (
    <AbsoluteFill>
      <Title k="01 · ASOS" t="Hammasi 0 va 1 dan boshlanadi" />
      <div style={{position: 'absolute', top: 330, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 34}}>
        {bits.split('').map((b, i) => {
          const on = b === '1';
          const col = f >= 190 ? L : C;
          return (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
              <div style={{width: 120, height: 120, borderRadius: 60, background: on ? col : '#111a2c', boxShadow: on ? `0 0 50px ${col}` : 'none', border: `3px solid ${on ? col : '#26344f'}`}} />
              <div style={{fontFamily: MONO, fontSize: 64, color: on ? col : MU, fontWeight: 700}}>{b}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: MONO, fontSize: 46, color: TX}}>
        {f < 190 ? <>o'nlik: <span style={{color: C}}>{count}</span></> : <>01000001 = <span style={{color: L, fontSize: 80, fontFamily: H, fontWeight: 900}}>«A»</span></>}
      </div>
      <Caps items={[[10, "Kompyuter faqat ikki holatni biladi: tok bor (1) yoki tok yo'q (0). Bu — bit."], [120, '8 ta bit = 1 bayt. 8 bit bilan 0 dan 255 gacha son yozish mumkin.'], [200, "Harf, rasm, musiqa — hammasi sonlarga, sonlar esa bitlarga aylanadi."]]} />
    </AbsoluteFill>
  );
};

/* 3. Tranzistor + mantiq */
const Tranz: React.FC = () => {
  const f = useCurrentFrame();
  const on = Math.floor(f / 45) % 2 === 1;
  const p1 = f < 210;
  const A = Math.floor(f / 50) % 2, B = Math.floor(f / 100) % 2, Y = A & B;
  return (
    <AbsoluteFill>
      <Title k="02 · TRANZISTOR" t={p1 ? 'Mitti elektr kalit' : "Kalitlardan — mantiq"} />
      {p1 ? (
        <svg viewBox="0 0 1000 400" style={{position: 'absolute', top: 300, left: 360, width: 1200}}>
          <rect x="120" y="190" width="760" height="80" rx="14" fill="#0d1526" stroke="#26344f" strokeWidth="3" />
          <rect x="120" y="190" width="160" height="80" rx="14" fill="rgba(62,232,255,.25)" stroke={C} strokeWidth="3" />
          <rect x="720" y="190" width="160" height="80" rx="14" fill="rgba(62,232,255,.25)" stroke={C} strokeWidth="3" />
          <rect x="360" y="90" width="280" height="70" rx="12" fill={on ? 'rgba(182,255,62,.3)' : '#111a2c'} stroke={on ? L : '#3a4a6a'} strokeWidth="3" />
          <text x="500" y="135" textAnchor="middle" fill={on ? L : MU} fontSize="30" fontFamily={MONO}>ZATVOR: {on ? '1' : '0'}</text>
          <text x="200" y="320" textAnchor="middle" fill={MU} fontSize="26" fontFamily={MONO}>manba</text>
          <text x="800" y="320" textAnchor="middle" fill={MU} fontSize="26" fontFamily={MONO}>chiqish</text>
          {on && <rect x="280" y="215" width="440" height="30" fill="rgba(182,255,62,.15)" />}
          {on && Array.from({length: 9}).map((_, i) => {
            const x = 150 + ((f * 6 + i * 80) % 720);
            return <circle key={i} cx={x} cy={230} r="9" fill={L} style={{filter: `drop-shadow(0 0 8px ${L})`}} />;
          })}
          <circle cx="940" cy="230" r="36" fill={on ? L : '#111a2c'} stroke={on ? L : '#3a4a6a'} strokeWidth="3" style={{filter: on ? `drop-shadow(0 0 20px ${L})` : 'none'}} />
        </svg>
      ) : (
        <div style={{position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 70}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 50}}>
            {[['A', A], ['B', B]].map(([n, v]) => (
              <div key={n as string} style={{fontFamily: MONO, fontSize: 56, color: v ? C : MU, display: 'flex', alignItems: 'center', gap: 20}}>
                {n} = {v}<div style={{width: 46, height: 46, borderRadius: 23, background: v ? C : '#111a2c', boxShadow: v ? `0 0 30px ${C}` : 'none'}} />
              </div>
            ))}
          </div>
          <svg width="380" height="300" viewBox="0 0 380 300">
            <line x1="0" y1="95" x2="110" y2="95" stroke={A ? C : '#3a4a6a'} strokeWidth="6" />
            <line x1="0" y1="205" x2="110" y2="205" stroke={B ? C : '#3a4a6a'} strokeWidth="6" />
            <path d="M110 40 H200 A110 110 0 0 1 200 260 H110 Z" fill="#0d1526" stroke={M} strokeWidth="5" />
            <text x="190" y="165" textAnchor="middle" fill={TX} fontSize="46" fontFamily={H} fontWeight="800">VA</text>
            <line x1="310" y1="150" x2="380" y2="150" stroke={Y ? L : '#3a4a6a'} strokeWidth="6" />
          </svg>
          <div style={{fontFamily: MONO, fontSize: 64, color: Y ? L : MU, display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 90, height: 90, borderRadius: 45, background: Y ? L : '#111a2c', boxShadow: Y ? `0 0 50px ${L}` : 'none', border: `3px solid ${Y ? L : '#3a4a6a'}`}} />
            {Y}
          </div>
        </div>
      )}
      <Caps items={[[10, "Tranzistor — tokni o'tkazadigan yoki to'xtatadigan mitti kalit."], [100, "Zatvorga kuchlanish berilsa (1), tok oqadi. Berilmasa (0), to'xtaydi."], [215, "Tranzistorlarni ulab mantiqiy elementlar yasaladi. «VA» faqat ikkala kirish 1 bo'lsa 1 beradi."], [320, "Zamonaviy protsessorda shunday kalitlardan o'n milliardlab bor."]]} />
    </AbsoluteFill>
  );
};

/* 4. Qismlar */
const PARTS: [string, string, number, number, number, number, string][] = [
  ['CPU', 'Protsessor — buyruqlarni bajaradigan «miya»', 760, 260, 320, 260, C],
  ['RAM', "Operativ xotira — hozir ishlayotgan ma'lumot", 1160, 230, 120, 340, L],
  ['GPU', 'Videokarta — minglab yadro bilan tasvir chizadi', 560, 640, 640, 130, M],
  ['SSD', "Doimiy xotira — o'chirilganda ham saqlaydi", 1320, 640, 220, 130, '#ffb03e'],
  ['PSU', "Quvvat bloki — 220 V ni 12 V, 5 V, 3.3 V ga aylantiradi", 300, 260, 200, 330, '#9d7bff'],
];
const Qism: React.FC = () => {
  const f = useCurrentFrame();
  const step = 90;
  const active = Math.min(PARTS.length - 1, Math.max(0, Math.floor((f - 40) / step)));
  return (
    <AbsoluteFill>
      <Title k="03 · ICHKI QISMLAR" t="Ona plata va uning a'zolari" />
      <div style={{position: 'absolute', left: 260, top: 210, width: 1400, height: 600, borderRadius: 24, border: '2px solid #26344f', background: 'rgba(13,21,38,.6)'}} />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {PARTS.map((p, i) => i === 0 ? null : (
          <line key={i} x1={920} y1={390} x2={p[2] + p[4] / 2} y2={p[3] + p[5] / 2} stroke={i === active ? p[6] : '#26344f'} strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-f * 2} />
        ))}
      </svg>
      {PARTS.map((p, i) => {
        const vis = interpolate(f, [20 + i * 8, 40 + i * 8], [0, 1], clamp);
        const act = f >= 40 && i === active;
        return (
          <div key={i} style={{position: 'absolute', left: p[2], top: p[3], width: p[4], height: p[5], borderRadius: 14, opacity: vis, border: `3px solid ${act ? p[6] : '#3a4a6a'}`, background: act ? `${p[6]}22` : '#0d1526', boxShadow: act ? `0 0 50px ${p[6]}88` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: act ? p[6] : MU, transform: `scale(${act ? 1.04 : 1})`}}>
            {p[0]}
          </div>
        );
      })}
      <Caps items={PARTS.map((p, i) => [40 + i * step, `${p[0]}: ${p[1]}`] as [number, string]).concat([[40 + PARTS.length * step, "Hammasi ona plata orqali ulanadi: u — qismlar o'rtasidagi «yo'llar shahri»."]])} />
    </AbsoluteFill>
  );
};

/* 5. Sikl */
const STEPS = ['OLISH', 'DEKODLASH', 'BAJARISH', 'YOZISH'];
const STXT = ["1. Olish: protsessor navbatdagi buyruqni xotiradan oladi.", "2. Dekodlash: buyruq nima qilishni so'rayotganini aniqlaydi.", "3. Bajarish: arifmetik-mantiqiy blok (ALU) hisoblaydi.", "4. Yozish: natija registr yoki xotiraga saqlanadi."];
const Sikl: React.FC = () => {
  const f = useCurrentFrame();
  const ang = interpolate(f, [30, 420], [0, Math.PI * 2 * 4], {...clamp, easing: Easing.inOut(Easing.quad)});
  const idx = Math.floor(((ang / (Math.PI * 2)) * 4) % 4);
  const cx = 620, cy = 560, R = 250;
  const r1 = 5, r2 = 7;
  return (
    <AbsoluteFill>
      <Title k="04 · PROTSESSOR SIKLI" t="Olish → dekodlash → bajarish" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#26344f" strokeWidth="4" />
        {STEPS.map((s, i) => {
          const a = -Math.PI / 2 + (i * Math.PI) / 2;
          const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
          const on = i === idx;
          return (
            <g key={s}>
              <circle cx={x} cy={y} r={on ? 56 : 46} fill={on ? 'rgba(62,232,255,.25)' : '#0d1526'} stroke={on ? C : '#3a4a6a'} strokeWidth="4" style={{filter: on ? `drop-shadow(0 0 20px ${C})` : 'none'}} />
              <text x={x} y={y + 12} textAnchor="middle" fontSize="34" fill={on ? C : MU} fontFamily={MONO} fontWeight="700">{i + 1}</text>
              <text x={x + (i === 1 ? 80 : i === 3 ? -80 : 0)} y={y + (i === 0 ? -80 : i === 2 ? 100 : 12)} textAnchor={i === 1 ? 'start' : i === 3 ? 'end' : 'middle'} fontSize="30" fill={on ? TX : MU} fontFamily={H} fontWeight="700">{s}</text>
            </g>
          );
        })}
        <circle cx={cx + Math.cos(ang - Math.PI / 2) * R} cy={cy + Math.sin(ang - Math.PI / 2) * R} r="14" fill={M} style={{filter: `drop-shadow(0 0 14px ${M})`}} />
      </svg>
      <div style={{position: 'absolute', left: 1240, top: 330, width: 620, fontFamily: MONO, fontSize: 36, color: TX, lineHeight: 1.7}}>
        <div style={{color: MU}}>buyruq:</div>
        <div style={{fontSize: 52, color: C}}>ADD R1, R2</div>
        <div style={{marginTop: 20}}>R1 = <span style={{color: L}}>{r1}</span>  R2 = <span style={{color: L}}>{r2}</span></div>
        <div>R1 ← <span style={{color: idx >= 3 || f > 400 ? L : MU}}>{idx >= 3 || f > 400 ? r1 + r2 : '?'}</span></div>
        <div style={{marginTop: 40, fontFamily: H, fontWeight: 800, fontSize: 44, color: M}}>3 GHz = 3 000 000 000 takt/s</div>
      </div>
      {f < 400 && <Caps items={[[0, STXT[idx]]]} key={idx} />}
      {f >= 400 && <Caps items={[[0, "Bu sikl sekundiga milliardlab marta takrorlanadi."]]} />}
    </AbsoluteFill>
  );
};

/* 6. Xotira ierarxiyasi */
const MEM: [string, string, string, number, string][] = [
  ['Registr', '< 1 ns', 'baytlar', 560, M],
  ['Kesh (L1–L3)', '1–10 ns', 'MB', 720, '#ff7ad1'],
  ['RAM', '~100 ns', 'GB', 880, C],
  ['SSD', '~0.1 ms', 'TB', 1040, L],
  ['HDD', '~10 ms', "o'nlab TB", 1200, '#ffb03e'],
];
const Xotira: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Title k="05 · XOTIRA" t="Tez — kichik, katta — sekin" />
      <div style={{position: 'absolute', top: 270, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        {MEM.map((m, i) => {
          const w = interpolate(f, [20 + i * 25, 60 + i * 25], [0, m[3]], {...clamp, easing: Easing.out(Easing.cubic)});
          return (
            <div key={i} style={{width: w, height: 88, borderRadius: 14, background: `${m[4]}22`, border: `3px solid ${m[4]}`, boxShadow: `0 0 30px ${m[4]}44`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', boxSizing: 'border-box', overflow: 'hidden', whiteSpace: 'nowrap'}}>
              <span style={{fontFamily: H, fontWeight: 800, fontSize: 34, color: TX}}>{m[0]}</span>
              <span style={{fontFamily: MONO, fontSize: 28, color: m[4]}}>{m[1]} · {m[2]}</span>
            </div>
          );
        })}
      </div>
      <Caps items={[[10, "Protsessorga eng yaqin xotira eng tez, lekin eng kichik."], [140, "Ma'lumot kerak bo'lsa, avval keshdan qidiriladi, keyin RAM dan, oxirida diskdan."], [270, "RAM elektr o'chsa tozalanadi; SSD va HDD esa saqlab qoladi."]]} />
    </AbsoluteFill>
  );
};

/* 7. Chip yasash */
const CH: [string, string][] = [['Qum', 'SiO₂'], ['Kremniy quyma', '99.9999999%'], ['Plastina', '300 mm'], ['Litografiya', 'EUV 13.5 nm'], ['Chip', 'mlrd tranzistor']];
const Chip: React.FC = () => {
  const f = useCurrentFrame();
  const st = Math.min(CH.length - 1, Math.max(0, Math.floor((f - 30) / 70)));
  const prog = interpolate(f, [30, 30 + 70 * 4], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="06 · ISHLAB CHIQARISH" t="Qumdan protsessorgacha" />
      <div style={{position: 'absolute', top: 300, left: 200, right: 200, height: 4, background: '#26344f'}} />
      <div style={{position: 'absolute', top: 300, left: 200, width: 1520 * prog, height: 4, background: `linear-gradient(90deg, ${C}, ${M})`, boxShadow: glow(C)}} />
      {CH.map((c, i) => {
        const x = 200 + i * 380;
        const on = i <= st && f >= 30;
        return (
          <div key={i} style={{position: 'absolute', top: 270, left: x - 30, width: 60, height: 60, borderRadius: 30, background: on ? C : '#111a2c', border: `3px solid ${on ? C : '#3a4a6a'}`, boxShadow: on ? glow(C) : 'none'}}>
            <div style={{position: 'absolute', top: 80, left: -120, width: 300, textAlign: 'center', fontFamily: H, fontWeight: 800, fontSize: 32, color: on ? TX : MU}}>{c[0]}</div>
            <div style={{position: 'absolute', top: 124, left: -120, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: on ? L : MU}}>{c[1]}</div>
          </div>
        );
      })}
      <svg style={{position: 'absolute', left: 760, top: 500}} width="400" height="300" viewBox="0 0 400 300">
        {st <= 1 && Array.from({length: 60}).map((_, i) => (
          <circle key={i} cx={200 + Math.cos(i * 2.4) * (i * 2.2) * (st === 1 ? 0.4 : 1)} cy={150 + Math.sin(i * 2.4) * (i * 1.4) * (st === 1 ? 0.4 : 1)} r={st === 1 ? 6 : 4} fill={st === 1 ? '#9fb3d1' : '#e0c27a'} />
        ))}
        {st >= 2 && (
          <g>
            <circle cx="200" cy="150" r="140" fill="#1b2a44" stroke={C} strokeWidth="3" />
            {Array.from({length: 11}).flatMap((_, i) => Array.from({length: 11}).map((__, j) => {
              const x = 200 - 125 + i * 23, y = 150 - 125 + j * 23;
              if ((x - 200 + 10) ** 2 + (y - 150 + 10) ** 2 > 128 * 128) return null;
              const lit = st >= 3 && (i + j) % 11 < ((f - 170) / 6) % 11;
              return <rect key={i + '-' + j} x={x} y={y} width="19" height="19" rx="2" fill={st === 4 ? (i === 5 && j === 5 ? M : '#3a4a6a') : lit ? 'rgba(62,232,255,.7)' : '#2a3d60'} />;
            }))}
            {st === 3 && <rect x={0} y={((f * 4) % 300)} width="400" height="6" fill="rgba(157,123,255,.7)" />}
          </g>
        )}
      </svg>
      <Caps items={[[10, "Protsessor oddiy qumdan boshlanadi: undan juda toza kremniy olinadi."], [170, "Kremniy yupqa plastinalarga kesiladi. Ultrabinafsha nur bilan unga sxema «chiziladi»."], [310, "Bitta plastinadan yuzlab chip chiqadi. Jarayon oylab davom etadi."]]} />
    </AbsoluteFill>
  );
};

/* 8. Outro */
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 16}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30}}>
      <div style={{fontFamily: H, fontWeight: 900, fontSize: 90, color: TX, opacity: s, transform: `scale(${0.9 + 0.1 * s})`, textAlign: 'center'}}>Bit → tranzistor → protsessor</div>
      <div style={{fontFamily: H, fontWeight: 700, fontSize: 44, color: MU, opacity: s}}>Batafsil, simulyator va viktorina — saytda</div>
      <div style={{fontFamily: MONO, fontSize: 52, color: C, opacity: interpolate(f, [30, 50], [0, 1], clamp), textShadow: glow(C)}}>qiziqmi.vercel.app</div>
    </AbsoluteFill>
  );
};

const MAP: Record<string, React.FC> = {intro: Intro, bit: Bit, tranz: Tranz, qism: Qism, sikl: Sikl, xotira: Xotira, chip: Chip, outro: Outro};

export const Kompyuter: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill>
      <Bg />
      {SCENES.map(([k, d]) => {
        const S = MAP[k];
        const el = (
          <Sequence key={k} from={from} durationInFrames={d}>
            <Fade d={d}><S /></Fade>
          </Sequence>
        );
        from += d;
        return el;
      })}
    </AbsoluteFill>
  );
};
