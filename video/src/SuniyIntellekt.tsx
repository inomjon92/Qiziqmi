import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e';

const Cat: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = OR}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="4" strokeLinejoin="round">
    <path d="M -30 -10 L -34 -44 L -12 -26 Q 0 -30 12 -26 L 34 -44 L 30 -10 Q 34 22 0 28 Q -34 22 -30 -10 Z" />
    <circle cx="-11" cy="-4" r="3" fill={c} /><circle cx="11" cy="-4" r="3" fill={c} />
    <path d="M -4 8 L 0 12 L 4 8" />
  </g>
);
const Dog: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = C}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="4" strokeLinejoin="round">
    <path d="M -26 -24 Q 0 -36 26 -24 Q 32 6 0 30 Q -32 6 -26 -24 Z" />
    <path d="M -26 -24 Q -46 -10 -36 18 L -24 4 M 26 -24 Q 46 -10 36 18 L 24 4" />
    <circle cx="-10" cy="-6" r="3" fill={c} /><circle cx="10" cy="-6" r="3" fill={c} />
    <ellipse cx="0" cy="12" rx="7" ry="5" fill={c} />
  </g>
);

/* 1. Misollar */
const Examples: React.FC = () => {
  const f = useCurrentFrame();
  const items = Array.from({length: 12}).map((_, i) => ({cat: (i * 7) % 3 !== 0, i}));
  const guess = interpolate(f, [230, 300], [0, 92], clamp);
  return (
    <AbsoluteFill>
      <Title k="01 · O'RGANISH" t="Qoida emas — misollar" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {items.map(({cat, i}) => {
          const op = interpolate(f, [20 + i * 8, 40 + i * 8], [0, 1], clamp);
          const x = 220 + (i % 4) * 150, y = 340 + Math.floor(i / 4) * 160;
          const fly = interpolate(f, [130 + i * 4, 170 + i * 4], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
          const nx = x + (960 - x) * fly, ny = y + (560 - y) * fly;
          return (
            <g key={i} opacity={op * (1 - fly)}>
              {cat ? <Cat x={nx} y={ny} /> : <Dog x={nx} y={ny} />}
              <text x={nx} y={ny + 62} textAnchor="middle" fontFamily={MONO} fontSize="20" fill={cat ? OR : C}>{cat ? 'mushuk' : 'it'}</text>
            </g>
          );
        })}
        <rect x="860" y="460" width="200" height="200" rx="30" fill="#0d1526" stroke={L} strokeWidth="4" />
        <text x="960" y="575" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="44" fill={L}>AI</text>
        <g opacity={interpolate(f, [200, 230], [0, 1], clamp)}>
          <Cat x={1340} y={560} s={1.6} c={TX} />
          <text x="1340" y="400" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>yangi rasm</text>
          <line x1="1060" y1="560" x2="1260" y2="560" stroke={MU} strokeWidth="3" strokeDasharray="8 8" />
          <text x="1560" y="545" fontFamily={H} fontWeight="900" fontSize="52" fill={OR}>mushuk</text>
          <text x="1560" y="600" fontFamily={MONO} fontSize="30" fill={TX}>{Math.round(guess)}%</text>
        </g>
      </svg>
      <Caps items={[[10, "Bolaga mushukni tanitish uchun qoida yozmaysiz — ko'p rasm ko'rsatasiz."], [130, "AI ham minglab belgilangan misollardan o'xshashliklarni o'zi topadi."], [240, "Keyin u hech ko'rmagan rasmni ham taniy oladi."]]} />
    </AbsoluteFill>
  );
};

/* 2. Neyron */
const Neuron: React.FC = () => {
  const f = useCurrentFrame();
  const xs = [0.8, 0.3, 0.6];
  const ws = [1.2, -0.7, 0.9];
  const b = -0.2;
  const sum = xs.reduce((a, x, i) => a + x * ws[i], 0) + b;
  const out = Math.max(0, sum);
  const p = (s: number) => interpolate(f, [s, s + 30], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="02 · NEYRON" t="Ko'paytir, qo'sh, o'tkaz" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {xs.map((x, i) => {
          const y = 360 + i * 170;
          return (
            <g key={i}>
              <circle cx="300" cy={y} r="46" fill="#1a2b52" stroke={C} strokeWidth="4" />
              <text x="300" y={y + 12} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="32" fill={TX}>{String(x).replace(".", ",")}</text>
              <line x1="346" y1={y} x2="874" y2="530" stroke={ws[i] > 0 ? L : M} strokeWidth={2 + Math.abs(ws[i]) * 6} opacity={0.3 + 0.7 * p(40 + i * 20)} />
              <text x={560} y={y + (530 - y) * 0.45 - 16} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={ws[i] > 0 ? L : M} opacity={p(40 + i * 20)}>w={String(ws[i]).replace(".", ",")}</text>
            </g>
          );
        })}
        <circle cx="960" cy="530" r="86" fill="#0d1526" stroke={OR} strokeWidth="5" />
        <text x="960" y="520" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="44" fill={OR}>Σ</text>
        <text x="960" y="565" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>b = {String(b).replace(".", ",")}</text>
        <g opacity={p(130)}>
          <text x="960" y="680" textAnchor="middle" fontFamily={MONO} fontSize="28" fill={TX}>0,8·1,2 − 0,3·0,7 + 0,6·0,9 − 0,2 = {sum.toFixed(2).replace('.', ',')}</text>
        </g>
        <g opacity={p(190)}>
          <line x1="1046" y1="530" x2="1220" y2="530" stroke={TX} strokeWidth="4" />
          <rect x="1220" y="460" width="200" height="140" rx="18" fill="#0d1526" stroke={C} strokeWidth="4" />
          <polyline points="1250,570 1320,570 1390,490" fill="none" stroke={C} strokeWidth="5" />
          <text x="1320" y="630" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={C}>ReLU</text>
          <line x1="1420" y1="530" x2="1560" y2="530" stroke={TX} strokeWidth="4" />
          <circle cx="1620" cy="530" r="56" fill={`${L}33`} stroke={L} strokeWidth="4" />
          <text x="1620" y="542" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="32" fill={L}>{out.toFixed(2).replace('.', ',')}</text>
        </g>
      </svg>
      <Caps items={[[10, "Sun'iy neyron kirish sonlarini vaznlarga ko'paytiradi."], [130, "Ularni qo'shib, siljish (bias) qo'shadi."], [220, "Natija faollashtirish funksiyasidan (ReLU) o'tib, keyingi neyronga uzatiladi."]]} />
    </AbsoluteFill>
  );
};

/* 3. Tarmoq */
const Network: React.FC = () => {
  const f = useCurrentFrame();
  const layers = [[360, 4], [700, 6], [1040, 6], [1380, 2]] as const;
  const ys = (n: number) => Array.from({length: n}).map((_, i) => 560 + (i - (n - 1) / 2) * 92);
  const wave = interpolate(f, [30, 230], [0, 3], clamp);
  const probs = [92, 8];
  return (
    <AbsoluteFill>
      <Title k="03 · TARMOQ" t="Qatlam-qatlam hisoblash" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {layers.slice(0, -1).map(([x, n], li) => ys(n).map((y1, a) => ys(layers[li + 1][1]).map((y2, b) => {
          const act = wave > li && wave < li + 1.4;
          return <line key={`${li}-${a}-${b}`} x1={x} y1={y1} x2={layers[li + 1][0]} y2={y2} stroke={act ? C : '#3a4a6a'} strokeOpacity={act ? 0.6 : 0.25} strokeWidth="2" />;
        })))}
        {layers.map(([x, n], li) => ys(n).map((y, j) => {
          const on = wave >= li ? 0.4 + 0.6 * Math.abs(Math.sin(j * 1.7 + li)) : 0;
          return <circle key={`${li}-${j}`} cx={x} cy={y} r="26" fill={li === 3 ? `${OR}${Math.round(on * 200).toString(16).padStart(2, '0')}` : `rgba(62,232,255,${on * 0.6})`} stroke={li === 3 ? OR : C} strokeWidth="3" />;
        }))}
        <Cat x={170} y={560} s={1.3} c={TX} />
        {['kirish', 'yashirin', 'yashirin', 'javob'].map((t, i) => <text key={i} x={layers[i][0]} y="850" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>{t}</text>)}
        <g opacity={interpolate(f, [230, 260], [0, 1], clamp)}>
          {['mushuk', 'it'].map((t, i) => (
            <g key={t}>
              <text x="1440" y={ys(2)[i] + 10} fontFamily={H} fontWeight="800" fontSize="32" fill={i === 0 ? OR : MU}>{t}</text>
              <text x="1720" y={ys(2)[i] + 10} textAnchor="end" fontFamily={MONO} fontSize="30" fill={i === 0 ? OR : MU}>{probs[i]}%</text>
            </g>
          ))}
        </g>
        <g opacity={interpolate(f, [120, 150], [0, 1], clamp)} fontFamily={MONO} fontSize="22">
          <text x="700" y="290" textAnchor="middle" fill={C}>chiziqlar, burchaklar</text>
          <text x="1040" y="290" textAnchor="middle" fill={C}>quloq, ko'z, yuz</text>
        </g>
      </svg>
      <Caps items={[[10, "Neyronlar qatlam-qatlam ulanadi: birining chiqishi keyingisining kirishi."], [130, "Birinchi qatlamlar oddiy belgilarni, keyingilari murakkablarini topadi."], [240, "Oxirgi qatlam javob ehtimollarini beradi. Katta modellarda milliardlab vazn bor."]]} />
    </AbsoluteFill>
  );
};

/* 4. O'qitish */
const Training: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [30, 320], [0, 1], clamp);
  const X0 = 220, X1 = 900, Y0 = 820, Hh = 460;
  const loss = (u: number) => 0.08 + 0.9 * Math.exp(-u * 4.5) + 0.03 * Math.sin(u * 40) * (1 - u);
  const pts = Array.from({length: 80}).map((_, i) => (i / 79) * t).map((u) => `${X0 + u * (X1 - X0)},${Y0 - loss(u) * Hh}`).join(' ');
  // bowl
  const bx = 1380, by = 760, W = 360;
  const w = interpolate(t, [0, 1], [-1, 0], {easing: Easing.out(Easing.cubic)});
  const ball = [bx + w * W, by - w * w * 380];
  return (
    <AbsoluteFill>
      <Title k="04 · O'QITISH" t="Xato → tuzatish → takror" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#3a4a6a" strokeWidth="3" />
        <line x1={X0} y1={Y0} x2={X0} y2={Y0 - Hh} stroke="#3a4a6a" strokeWidth="3" />
        <text x={X0} y={Y0 - Hh - 20} fontFamily={MONO} fontSize="22" fill={MU}>xato (loss)</text>
        <text x={X1} y={Y0 + 40} textAnchor="end" fontFamily={MONO} fontSize="22" fill={MU}>o'qitish qadamlari</text>
        <polyline points={pts} fill="none" stroke={M} strokeWidth="5" />
        <path d={`M ${bx - W} ${by - 380} Q ${bx} ${by + 380} ${bx + W} ${by - 380}`} fill="none" stroke={C} strokeWidth="4" />
        <circle cx={ball[0]} cy={ball[1] - 20} r="20" fill={OR} style={{filter: `drop-shadow(0 0 12px ${OR})`}} />
        <text x={bx} y={by + 60} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>gradient tushish</text>
        <text x={bx} y="320" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={OR}>qadam: {Math.round(t * 1000000).toLocaleString('ru-RU')}</text>
      </svg>
      <Caps items={[[10, "Model javob beradi, javob to'g'risi bilan solishtiriladi — xato hisoblanadi."], [130, "Orqaga tarqalish har bir vazn xatoga qancha ta'sir qilganini topadi."], [240, "Gradient tushish vaznlarni biroz o'zgartiradi. Bu millionlab marta takrorlanadi."]]} />
    </AbsoluteFill>
  );
};

/* 5. Keyingi so'z */
const NextToken: React.FC = () => {
  const f = useCurrentFrame();
  const opts = [['poytaxti', 0.87, L], ['eng katta shahri', 0.07, C], ['markazi', 0.04, OR], ['...', 0.02, MU]] as const;
  const grow = interpolate(f, [80, 170], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const chosen = f > 220;
  return (
    <AbsoluteFill>
      <Title k="05 · TIL MODELI" t="Keyingi so'zni bashorat qilish" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <text x="240" y="360" fontFamily={H} fontWeight="800" fontSize="54" fill={TX}>Toshkent — O'zbekistonning <tspan fill={chosen ? L : MU}>{chosen ? 'poytaxti' : '___'}</tspan></text>
        {opts.map(([w, p, c], i) => (
          <g key={w}>
            <text x="240" y={480 + i * 90} fontFamily={H} fontWeight="700" fontSize="34" fill={c}>{w}</text>
            <rect x="620" y={452 + i * 90} width={900 * p * grow} height="38" rx="8" fill={c} opacity={chosen && i !== 0 ? 0.35 : 1} />
            <text x={640 + 900 * p * grow} y={482 + i * 90} fontFamily={MONO} fontSize="28" fill={TX}>{Math.round(p * 100 * grow)}%</text>
          </g>
        ))}
      </svg>
      <Caps items={[[10, "Chatbotlar ulkan matndan bitta narsani o'rganadi: keyingi so'z (token) qaysi?"], [130, "Model har bir variantga ehtimol beradi va eng mosini tanlaydi."], [240, "So'zma-so'z shunday davom etib, butun javob yoziladi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Diqqat */
const Attention: React.FC = () => {
  const f = useCurrentFrame();
  const words = ['Mushuk', 'stol', 'ustiga', 'sakradi,', 'chunki', 'u', 'och', 'edi'];
  const xs = words.map((_, i) => 200 + i * 205);
  const Y = 500;
  const focus = 5;
  const att = [0.62, 0.05, 0.03, 0.12, 0.04, 0, 0.09, 0.05];
  const on = interpolate(f, [60, 140], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="06 · DIQQAT (ATTENTION)" t="Har so'z boshqalarga qaraydi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {words.map((w, i) => i !== focus && (
          <path key={i} d={`M ${xs[focus]} ${Y - 40} Q ${(xs[focus] + xs[i]) / 2} ${Y - 220 - Math.abs(focus - i) * 10} ${xs[i]} ${Y - 40}`} fill="none" stroke={OR} strokeWidth={2 + att[i] * 30 * on} opacity={(0.15 + att[i] * 1.3) * on} />
        ))}
        {words.map((w, i) => (
          <g key={w}>
            <rect x={xs[i] - 92} y={Y - 36} width="184" height="72" rx="14" fill={i === focus ? `${OR}33` : i === 0 ? `${L}${Math.round(on * 60).toString(16).padStart(2, '0')}` : '#0d1526'} stroke={i === focus ? OR : i === 0 ? L : '#3a4a6a'} strokeWidth="3" />
            <text x={xs[i]} y={Y + 12} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="32" fill={TX}>{w}</text>
            <text x={xs[i]} y={Y + 80} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={i === 0 ? L : MU} opacity={on * (i === focus ? 0 : 1)}>{Math.round(att[i] * 100)}%</text>
          </g>
        ))}
        <g opacity={interpolate(f, [200, 230], [0, 1], clamp)}>
          <text x="960" y="700" textAnchor="middle" fontFamily={MONO} fontSize="40" fill={C}>softmax(QKᵀ / √d) · V</text>
          <text x="960" y="760" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>Transformer arxitekturasi · 2017</text>
        </g>
      </svg>
      <Caps items={[[10, "«u» kimni bildiradi? Model buni «diqqat» mexanizmi bilan aniqlaydi."], [130, "Har bir so'z boshqa barcha so'zlarga qanchalik bog'liqligini hisoblaydi."], [240, "2017-yilgi Transformer shu g'oyaga qurilgan — bugungi katta til modellarining asosi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="14" t="Sun'iy intellekt" />;
const O: React.FC = () => <Outro t="Misol · vazn · xato · o'rganish" />;
const SCENES: Scene[] = [[I, 180], [Examples, 370], [Neuron, 360], [Network, 370], [Training, 380], [NextToken, 360], [Attention, 380], [O, 210]];
export const AI_TOTAL = total(SCENES);
export const SuniyIntellekt: React.FC = () => <Video scenes={SCENES} />;
