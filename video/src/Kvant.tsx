import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e';
const rnd = (i: number) => Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1;

const Bloch: React.FC<{x: number; y: number; r: number; th: number; ph: number; c?: string}> = ({x, y, r, th, ph, c = M}) => {
  const ax = x + r * Math.sin(th) * Math.cos(ph);
  const ay = y - r * Math.cos(th) + r * 0.25 * Math.sin(th) * Math.sin(ph);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`${C}0d`} stroke={C} strokeOpacity=".6" strokeWidth="3" />
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.25} fill="none" stroke={C} strokeOpacity=".35" strokeWidth="2" />
      <line x1={x} y1={y - r} x2={x} y2={y + r} stroke={C} strokeOpacity=".3" strokeWidth="2" strokeDasharray="6 6" />
      <text x={x} y={y - r - 16} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={TX}>|0⟩</text>
      <text x={x} y={y + r + 40} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={TX}>|1⟩</text>
      <line x1={x} y1={y} x2={ax} y2={ay} stroke={c} strokeWidth="6" strokeLinecap="round" />
      <circle cx={ax} cy={ay} r="12" fill={c} style={{filter: `drop-shadow(0 0 10px ${c})`}} />
    </g>
  );
};

/* 1. Bit va kubit */
const BitQubit: React.FC = () => {
  const f = useCurrentFrame();
  const spin = f / 4;
  const th = interpolate(f, [120, 220], [0, Math.PI / 2], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill>
      <Title k="01 · KUBIT" t="0 yoki 1 emas — ikkalasi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <text x="420" y="320" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="34" fill={MU}>Bit</text>
        {[0, 1].map((b, i) => (
          <g key={b}>
            <ellipse cx={300 + i * 240} cy="520" rx="90" ry="90" fill={`${OR}33`} stroke={OR} strokeWidth="5" />
            <text x={300 + i * 240} y="545" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="72" fill={OR}>{b}</text>
          </g>
        ))}
        <text x="420" y="690" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>yotgan tanga: bittasi</text>
        <g opacity={interpolate(f, [60, 90], [0, 1], clamp)}>
          <text x="1000" y="320" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="34" fill={MU}>Aylanayotgan tanga</text>
          <ellipse cx="1000" cy="520" rx={90 * Math.abs(Math.cos(spin))} ry="90" fill={`${M}33`} stroke={M} strokeWidth="5" />
          <text x="1000" y="545" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="64" fill={M} opacity={Math.abs(Math.cos(spin))}>{Math.cos(spin) > 0 ? '0' : '1'}</text>
          <text x="1000" y="690" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>havoda: ikkala imkoniyat</text>
        </g>
        <g opacity={interpolate(f, [110, 140], [0, 1], clamp)}>
          <Bloch x={1520} y={520} r={170} th={th} ph={f / 20} />
          <text x="1520" y="280" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="34" fill={MU}>Kubit</text>
        </g>
      </svg>
      <Caps items={[[10, "Oddiy bit yotgan tangaga o'xshaydi: yo 0, yo 1."], [110, "Kubit aylanayotgan tangaga o'xshaydi: u 0 va 1 ning qo'shilmasida turadi."], [240, "Uning holatini sfera ustidagi strelka bilan tasvirlash mumkin."]]} />
    </AbsoluteFill>
  );
};

/* 2. O'lchash */
const Measure: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [120, 330], [0, 200], clamp));
  let z = 0;
  for (let i = 0; i < n; i++) if (rnd(i) < 0.5) z++;
  const o = n - z;
  const flash = f > 120 && f % 6 < 3;
  return (
    <AbsoluteFill>
      <Title k="02 · O'LCHASH" t="Qaraganda — bitta javob" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <text x="440" y="340" textAnchor="middle" fontFamily={MONO} fontSize="44" fill={TX}>α|0⟩ + β|1⟩</text>
        <g opacity={interpolate(f, [40, 70], [0, 1], clamp)}>
          <text x="440" y="420" textAnchor="middle" fontFamily={MONO} fontSize="26" fill={MU}>|α|² = 0 chiqish ehtimoli</text>
          <text x="440" y="460" textAnchor="middle" fontFamily={MONO} fontSize="26" fill={MU}>|β|² = 1 chiqish ehtimoli</text>
          <rect x="240" y="520" width="160" height="110" rx="16" fill="#0d1526" stroke={C} strokeWidth="4" />
          <text x="320" y="590" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="54" fill={C}>H</text>
          <text x="320" y="670" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>Adamar venti</text>
          <line x1="400" y1="575" x2="500" y2="575" stroke={TX} strokeWidth="4" />
          <rect x="500" y="520" width="160" height="110" rx="16" fill={flash ? `${OR}44` : '#0d1526'} stroke={OR} strokeWidth="4" />
          <path d="M 530 605 Q 580 545 630 605" fill="none" stroke={OR} strokeWidth="4" />
          <line x1="580" y1="605" x2="618" y2="560" stroke={OR} strokeWidth="4" />
          <text x="580" y="670" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>o'lchash</text>
        </g>
        <g transform="translate(1000 300)">
          <line x1="0" y1="460" x2="700" y2="460" stroke="#3a4a6a" strokeWidth="3" />
          {[['0', z, C], ['1', o, M]].map(([l, v, c], i) => (
            <g key={l as string}>
              <rect x={120 + i * 300} y={460 - (v as number) * 3.4} width="160" height={(v as number) * 3.4} rx="10" fill={c as string} opacity=".8" />
              <text x={200 + i * 300} y="505" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="40" fill={c as string}>{l}</text>
              <text x={200 + i * 300} y={440 - (v as number) * 3.4} textAnchor="middle" fontFamily={MONO} fontSize="28" fill={TX}>{v as number}</text>
            </g>
          ))}
          <text x="350" y="20" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>{n} marta o'lchandi</text>
        </g>
      </svg>
      <Caps items={[[10, "Kubit holati: α|0⟩ + β|1⟩. Ikki son 0 va 1 chiqish ehtimolini belgilaydi."], [120, "O'lchaganda tanga tushgandek, faqat bitta javob chiqadi."], [240, "Adamar ventidan keyin ko'p marta o'lchasak, yarmi 0, yarmi 1 bo'ladi."]]} />
    </AbsoluteFill>
  );
};

/* 3. 2^n */
const Exponential: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [30, 300], [1, 50], {...clamp, easing: Easing.in(Easing.quad)}));
  const val = Math.pow(2, n);
  const fmt = n <= 20 ? val.toLocaleString('ru-RU') : `≈ ${(val / Math.pow(10, Math.floor(Math.log10(val)))).toFixed(1).replace('.', ',')} · 10${String(Math.floor(Math.log10(val))).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('')}`;
  const shown = Math.min(n, 50);
  return (
    <AbsoluteFill>
      <Title k="03 · MASSHTAB" t="Har bir kubit — holatlar ×2" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {Array.from({length: shown}).map((_, i) => (
          <circle key={i} cx={260 + (i % 10) * 70} cy={340 + Math.floor(i / 10) * 70} r="24" fill={`${M}33`} stroke={M} strokeWidth="3" />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 1080, top: 320, fontFamily: H, color: TX}}>
        <div style={{fontSize: 32, color: MU}}>kubitlar soni</div>
        <div style={{fontWeight: 900, fontSize: 96, color: M}}>{n}</div>
        <div style={{fontSize: 32, color: MU, marginTop: 20}}>bir vaqtda saqlanadigan amplitudalar: 2<sup>n</sup></div>
        <div style={{fontWeight: 900, fontSize: 64, color: L, fontFamily: n > 20 ? MONO : H}}>{fmt}</div>
      </div>
      <Caps items={[[10, "n ta kubit 2ⁿ ta holat amplitudasini birga saqlaydi."], [130, "Har bir yangi kubit bu sonni ikki baravar oshiradi."], [240, "50 kubit — 10¹⁵ dan ortiq son. Oddiy kompyuterda buni saqlash juda qiyin."]]} />
    </AbsoluteFill>
  );
};

/* 4. Chigallik */
const Entangle: React.FC = () => {
  const f = useCurrentFrame();
  const sep = interpolate(f, [60, 160], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const xa = 960 - 120 - sep * 500, xb = 960 + 120 + sep * 500;
  const measured = f > 200;
  const res = f > 200 ? (Math.floor((f - 200) / 50) % 2) : -1;
  return (
    <AbsoluteFill>
      <Title k="04 · CHIGALLIK" t="Uzoqda ham bog'liq" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <path d={`M ${xa} 520 Q 960 ${400 - 40 * Math.sin(f / 8)} ${xb} 520`} fill="none" stroke={L} strokeWidth="3" strokeDasharray="10 10" opacity={0.7} />
        {[xa, xb].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy="520" r="80" fill={`${M}22`} stroke={M} strokeWidth="5" />
            <text x={x} y="545" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="64" fill={measured ? (res ? M : C) : TX}>{measured ? res : '?'}</text>
          </g>
        ))}
        {measured && <text x={xa} y="660" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={OR}>o'lchandi</text>}
        <g opacity={interpolate(f, [230, 260], [0, 1], clamp)}>
          <text x="960" y="760" textAnchor="middle" fontFamily={MONO} fontSize="30" fill={TX}>(|00⟩ + |11⟩) / √2</text>
          <text x="960" y="805" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>H + CNOT ventlari bilan yaratiladi</text>
        </g>
      </svg>
      <Caps items={[[10, "Ikki kubitni «chigallashtirish» mumkin: ular yagona holatga birlashadi."], [130, "Ularni qanchalik uzoqqa ajratmang, bog'liqlik saqlanadi."], [220, "Birini o'lchasangiz, ikkinchisining natijasi u bilan mos chiqadi."]]} />
    </AbsoluteFill>
  );
};

/* 5. Interferensiya */
const Interference: React.FC = () => {
  const f = useCurrentFrame();
  const N = 8, right = 5;
  const it = interpolate(f, [40, 300], [0, 2], clamp);
  const th = Math.asin(1 / Math.sqrt(N));
  const ampR = Math.sin((2 * it + 1) * th);
  const ampW = Math.cos((2 * it + 1) * th) / Math.sqrt(N - 1);
  return (
    <AbsoluteFill>
      <Title k="05 · INTERFERENSIYA" t="Xatolar so'nadi, to'g'risi kuchayadi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1="260" y1="640" x2="1300" y2="640" stroke="#3a4a6a" strokeWidth="3" />
        {Array.from({length: N}).map((_, i) => {
          const a = i === right ? ampR : ampW;
          const hgt = a * 300;
          return (
            <g key={i}>
              <rect x={300 + i * 125} y={640 - Math.max(0, hgt)} width="80" height={Math.abs(hgt)} rx="8" fill={i === right ? L : C} opacity=".85" />
              <text x={340 + i * 125} y="690" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>{i.toString(2).padStart(3, '0')}</text>
            </g>
          );
        })}
        <text x="780" y="300" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>amplitudalar (8 ta variant)</text>
        <g transform="translate(1420 340)">
          <text x="0" y="0" fontFamily={MONO} fontSize="24" fill={MU}>to'g'ri javob ehtimoli</text>
          <text x="0" y="80" fontFamily={H} fontWeight="900" fontSize="80" fill={L}>{Math.round(ampR * ampR * 100)}%</text>
          <text x="0" y="160" fontFamily={MONO} fontSize="24" fill={MU}>Grover qadami: {Math.floor(it)}</text>
          <text x="0" y="230" fontFamily={MONO} fontSize="24" fill={OR}>√N qadamda qidiruv</text>
        </g>
      </svg>
      <Caps items={[[10, "Boshida barcha javoblar teng ehtimolda: har biri ~12%."], [130, "Kvant algoritm to'lqinlar kabi ishlaydi: noto'g'ri javoblar bir-birini so'ndiradi."], [240, "To'g'ri javob kuchayadi. Shor va Grover algoritmlari shunga asoslangan."]]} />
    </AbsoluteFill>
  );
};

/* 6. Sovutish */
const Cold: React.FC = () => {
  const f = useCurrentFrame();
  const stages = [['300 K', 'xona'], ['4 K', 'suyuq geliy'], ['0,8 K', ''], ['0,1 K', ''], ['~10 mK', 'kvant chip']];
  const lvl = Math.floor(interpolate(f, [20, 220], [0, 4.99], clamp));
  return (
    <AbsoluteFill>
      <Title k="06 · SOVUTISH" t="Kosmosdan ham sovuq" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {stages.map(([t, d], i) => {
          const w = 420 - i * 60, y = 300 + i * 108;
          const on = i <= lvl;
          const col = i === 4 ? M : C;
          return (
            <g key={t} opacity={on ? 1 : 0.25}>
              <rect x={700 - w / 2} y={y} width={w} height="62" rx="10" fill={on ? `${col}22` : '#0d1526'} stroke={col} strokeWidth="3" />
              {i < 4 && [0, 1, 2].map((j) => <line key={j} x1={700 - 60 + j * 60} y1={y + 62} x2={700 - 60 + j * 60 + (j - 1) * 6} y2={y + 108} stroke={OR} strokeWidth="3" opacity=".7" />)}
              <text x={700 + w / 2 + 30} y={y + 42} fontFamily={H} fontWeight="900" fontSize="36" fill={col}>{t}</text>
              <text x={700 + w / 2 + 210} y={y + 42} fontFamily={MONO} fontSize="22" fill={MU}>{d}</text>
            </g>
          );
        })}
        {lvl >= 4 && <rect x="670" y="760" width="60" height="40" rx="6" fill={M} style={{filter: `drop-shadow(0 0 14px ${M})`}} />}
        <g opacity={interpolate(f, [240, 270], [0, 1], clamp)}>
          <text x="200" y="400" fontFamily={MONO} fontSize="24" fill={MU}>kosmos: 2,7 K</text>
          <text x="200" y="460" fontFamily={MONO} fontSize="24" fill={MU}>kogerentlik: ~0,1 ms</text>
          <text x="200" y="520" fontFamily={MONO} fontSize="24" fill={MU}>xato: ~0,1–1%</text>
        </g>
      </svg>
      <Caps items={[[10, "Supero'tkazgich kubitlar «qandil» shaklidagi sovutgich ichida turadi."], [130, "Har qavat sovuqroq: pastda ~10 millikelvin — kosmosdan ham sovuq."], [240, "Har qanday shovqin kvant holatni buzadi (dekogerentlik), shuning uchun xatolarni tuzatish kerak."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="15" t="Kvant kompyuter" />;
const O: React.FC = () => <Outro t="Kubit · qo'shilma · chigallik" />;
const SCENES: Scene[] = [[I, 180], [BitQubit, 370], [Measure, 370], [Exponential, 360], [Entangle, 370], [Interference, 370], [Cold, 380], [O, 210]];
export const KVANT_TOTAL = total(SCENES);
export const Kvant: React.FC = () => <Video scenes={SCENES} />;
