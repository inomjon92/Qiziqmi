import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total, glow} from './ui';

const Phone: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number; children?: React.ReactNode}> = ({x, y, w = 360, h = 720, rot = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 54, border: '6px solid #3a4a6a', background: '#0a1120', boxShadow: `0 0 60px rgba(62,232,255,.18)`, transform: `rotate(${rot}deg)`, overflow: 'hidden'}}>
    <div style={{position: 'absolute', top: 18, left: '50%', width: 90, height: 24, marginLeft: -45, borderRadius: 12, background: '#000'}} />
    {children}
  </div>
);

/* 1. Sensorli ekran */
const Touch: React.FC = () => {
  const f = useCurrentFrame();
  const tx = interpolate(f, [40, 150, 260, 360], [3, 9, 5, 2], {...clamp, easing: Easing.inOut(Easing.quad)});
  const ty = interpolate(f, [40, 150, 260, 360], [4, 6, 12, 9], {...clamp, easing: Easing.inOut(Easing.quad)});
  const N = 12, R = 16, cw = 900 / N, ch = 600 / R;
  const down = f > 30;
  return (
    <AbsoluteFill>
      <Title k="01 · SENSORLI EKRAN" t="Barmoqni qanday sezadi?" />
      <svg style={{position: 'absolute', left: 260, top: 250}} width="900" height="600">
        {Array.from({length: N}).map((_, i) => {
          const on = down && Math.abs(i + 0.5 - tx) < 1.2;
          return <line key={'c' + i} x1={(i + 0.5) * cw} y1={0} x2={(i + 0.5) * cw} y2={600} stroke={on ? C : '#22304a'} strokeWidth={on ? 5 : 2} style={{filter: on ? `drop-shadow(0 0 8px ${C})` : 'none'}} />;
        })}
        {Array.from({length: R}).map((_, j) => {
          const on = down && Math.abs(j + 0.5 - ty) < 1.2;
          return <line key={'r' + j} x1={0} y1={(j + 0.5) * ch} x2={900} y2={(j + 0.5) * ch} stroke={on ? M : '#22304a'} strokeWidth={on ? 5 : 2} style={{filter: on ? `drop-shadow(0 0 8px ${M})` : 'none'}} />;
        })}
        {down && <circle cx={tx * cw} cy={ty * ch} r={46} fill="rgba(182,255,62,.18)" stroke={L} strokeWidth="4" style={{filter: `drop-shadow(0 0 16px ${L})`}} />}
      </svg>
      <div style={{position: 'absolute', left: 1260, top: 330, fontFamily: MONO, fontSize: 40, color: TX, lineHeight: 1.8}}>
        <div style={{color: MU, fontSize: 30}}>kontroller topdi:</div>
        <div>X = <span style={{color: C}}>{Math.round(tx * cw)}</span></div>
        <div>Y = <span style={{color: M}}>{Math.round(ty * ch)}</span></div>
        <div style={{marginTop: 30, color: L, fontFamily: H, fontWeight: 800}}>120 marta / soniya</div>
      </div>
      <Caps items={[[10, "Shisha ostida ko'zga ko'rinmas shaffof simlar to'ri bor: ustunlar va qatorlar."], [130, "Barmoq tanadagi zaryad bilan kesishmadagi sig'imni o'zgartiradi."], [250, "Kontroller o'zgargan ustun va qatorni topib, nuqta koordinatasini hisoblaydi."]]} />
    </AbsoluteFill>
  );
};

/* 2. Piksel */
const Pixel: React.FC = () => {
  const f = useCurrentFrame();
  const cols: [number, number, number][] = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1], [0, 0, 0]];
  const t = Math.max(0, f - 40) / 45;
  const i = Math.floor(t) % cols.length, k = Math.min(1, (t % 1) * 3);
  const a = cols[i], b = cols[(i + cols.length - 1) % cols.length];
  const v = a.map((x, j) => b[j] + (x - b[j]) * k);
  const sub = ['#ff3b3b', '#3bff6a', '#3b7bff'];
  const mix = `rgb(${v.map((x) => Math.round(x * 255)).join(',')})`;
  return (
    <AbsoluteFill>
      <Title k="02 · DISPLEY" t="Har piksel — uchta chiroq" />
      <div style={{position: 'absolute', left: 300, top: 300, display: 'flex', gap: 26}}>
        {v.map((x, j) => (
          <div key={j} style={{width: 120, height: 400, borderRadius: 20, background: sub[j], opacity: 0.12 + x * 0.88, boxShadow: x > 0.5 ? `0 0 60px ${sub[j]}` : 'none'}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: 820, top: 460, fontFamily: H, fontSize: 90, color: MU}}>→</div>
      <div style={{position: 'absolute', left: 1000, top: 300, width: 400, height: 400, borderRadius: 30, background: mix, boxShadow: `0 0 80px ${mix}`, border: '3px solid #3a4a6a'}} />
      <div style={{position: 'absolute', left: 1460, top: 420, fontFamily: MONO, fontSize: 36, color: TX, lineHeight: 1.7}}>
        <div style={{color: '#ff6b6b'}}>R {Math.round(v[0] * 255)}</div>
        <div style={{color: '#6bff8f'}}>G {Math.round(v[1] * 255)}</div>
        <div style={{color: '#6b9bff'}}>B {Math.round(v[2] * 255)}</div>
      </div>
      <Caps items={[[10, "Har bir piksel uchta subpikseldan iborat: qizil, yashil va ko'k."], [140, "Ularning yorqinligini o'zgartirib, 16 milliondan ortiq rang hosil qilinadi."], [270, "OLED ekranda har subpiksel o'zi nur chiqaradi. Qora rang — shunchaki o'chiq piksel."]]} />
    </AbsoluteFill>
  );
};

/* 3. SoC */
const SOC: [string, string, number, number, number, number, string][] = [
  ['CPU', "Protsessor yadrolari, ilovalarni ishga tushiradi", 0, 0, 2, 2, C],
  ['GPU', "Grafika, o'yin va animatsiyani chizadi", 2, 0, 2, 1, M],
  ['NPU', "Neyron blok, yuzni tanish, fotoni yaxshilash", 2, 1, 1, 1, L],
  ['ISP', "Kamera signal protsessori, suratni qayta ishlaydi", 3, 1, 1, 1, '#ffb03e'],
  ['MODEM', "4G/5G, radio signalni raqamga aylantiradi", 0, 2, 2, 1, '#9d7bff'],
  ['XOTIRA', "RAM bilan ma'lumot almashadi", 2, 2, 2, 1, '#ff7ad1'],
];
const Soc: React.FC = () => {
  const f = useCurrentFrame();
  const step = 70;
  const act = Math.min(SOC.length - 1, Math.max(0, Math.floor((f - 40) / step)));
  const U = 170, X0 = 620, Y0 = 260;
  return (
    <AbsoluteFill>
      <Title k="03 · CHIP (SoC)" t="Butun kompyuter — bitta chipda" />
      <div style={{position: 'absolute', left: X0 - 30, top: Y0 - 30, width: U * 4 + 60, height: U * 3 + 60, borderRadius: 26, border: `3px solid #3a4a6a`, background: 'rgba(13,21,38,.7)'}} />
      {SOC.map((p, i) => {
        const on = f >= 40 && i === act;
        const vis = interpolate(f, [10 + i * 6, 30 + i * 6], [0, 1], clamp);
        return (
          <div key={i} style={{position: 'absolute', left: X0 + p[2] * U + 6, top: Y0 + p[3] * U + 6, width: p[4] * U - 12, height: p[5] * U - 12, borderRadius: 14, opacity: vis, border: `3px solid ${on ? p[6] : '#3a4a6a'}`, background: on ? `${p[6]}26` : '#0d1526', boxShadow: on ? `0 0 50px ${p[6]}88` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: on ? p[6] : MU}}>{p[0]}</div>
        );
      })}
      <Caps items={[[0, "Telefonda alohida protsessor, videokarta va modem o'rniga bitta «tizim-chip» (SoC) bor."] as [number, string]].concat(SOC.map((p, i) => [40 + i * step, `${p[0]}: ${p[1]}`] as [number, string]))} />
    </AbsoluteFill>
  );
};

/* 4. Aloqa */
const Aloqa: React.FC = () => {
  const f = useCurrentFrame();
  const bits = '10110010';
  return (
    <AbsoluteFill>
      <Title k="04 · ALOQA" t="Ovoz qanday uchib ketadi?" />
      <Phone x={200} y={300} w={240} h={480}>
        <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center', fontFamily: MONO, fontSize: 26, color: L}}>{bits.slice(0, 1 + (Math.floor(f / 8) % 8))}</div>
      </Phone>
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {Array.from({length: 6}).map((_, i) => {
          const r = ((f * 4 + i * 70) % 420);
          return <path key={i} d={`M ${460 + r} ${540 - r * 0.5} A ${r * 0.7} ${r * 0.7} 0 0 1 ${460 + r} ${540 + r * 0.5}`} fill="none" stroke={C} strokeOpacity={1 - r / 420} strokeWidth="4" />;
        })}
        <g transform="translate(1000,300)">
          <path d="M60 0 L0 460 M60 0 L120 460 M20 300 H100 M35 180 H85 M45 90 H75" stroke={TX} strokeWidth="6" fill="none" />
          <rect x="40" y="-30" width="40" height="40" rx="6" fill={M} style={{filter: `drop-shadow(0 0 16px ${M})`}} />
          <text x="60" y="510" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="30" fill={TX}>Bazaviy stansiya</text>
        </g>
        <line x1="1180" y1="600" x2="1560" y2="600" stroke="#3a4a6a" strokeWidth="10" />
        {Array.from({length: 5}).map((_, i) => <circle key={i} cx={1180 + ((f * 9 + i * 80) % 380)} cy="600" r="9" fill={L} style={{filter: `drop-shadow(0 0 8px ${L})`}} />)}
        <text x="1370" y="570" textAnchor="middle" fontFamily={MONO} fontSize="26" fill={MU}>optik kabel</text>
        <circle cx="1680" cy="600" r="110" fill="rgba(62,232,255,.1)" stroke={C} strokeWidth="4" />
        <text x="1680" y="612" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="36" fill={C}>Internet</text>
      </svg>
      <Caps items={[[10, "Mikrofon ovozni elektr signalga, telefon esa uni raqamlarga — bitlarga aylantiradi."], [140, "Bitlar radioto'lqinga «yozilib», eng yaqin bazaviy stansiyaga uchadi."], [280, "Stansiya ma'lumotni optik kabel orqali internet va boshqa telefonga uzatadi."]]} />
    </AbsoluteFill>
  );
};

/* 5. Kamera */
const Kamera: React.FC = () => {
  const f = useCurrentFrame();
  const bayer = (i: number, j: number) => (i % 2 === 0 ? (j % 2 === 0 ? '#3bff6a' : '#ff3b3b') : j % 2 === 0 ? '#3b7bff' : '#3bff6a');
  const lit = interpolate(f, [60, 160], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="05 · KAMERA" t="Yorug'likdan suratgacha" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {[-1, -0.5, 0, 0.5, 1].map((k, i) => {
          const d = interpolate(f, [10, 60], [0, 1], clamp);
          return <polyline key={i} points={`200,${540 + k * 200} ${200 + 500 * d},${540 + k * 200 * (1 - 0.0 * d)} ${d > 0.99 ? `1000,${540 - k * 70}` : ''}`} fill="none" stroke="#ffe27a" strokeOpacity=".8" strokeWidth="4" />;
        })}
        <ellipse cx="700" cy="540" rx="40" ry="230" fill="rgba(62,232,255,.2)" stroke={C} strokeWidth="4" />
        <text x="700" y="820" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="30" fill={TX}>Linza</text>
        <text x="1090" y="820" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="30" fill={TX}>Sensor</text>
        <text x="1520" y="820" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="30" fill={TX}>ISP → surat</text>
      </svg>
      <div style={{position: 'absolute', left: 1000, top: 450, display: 'grid', gridTemplateColumns: 'repeat(6, 30px)', gap: 0}}>
        {Array.from({length: 36}).map((_, n) => {
          const i = Math.floor(n / 6), j = n % 6;
          return <div key={n} style={{width: 30, height: 30, background: bayer(i, j), opacity: 0.25 + lit * 0.6 * (0.5 + 0.5 * Math.sin(n * 1.7 + f / 10)), border: '1px solid #05070d'}} />;
        })}
      </div>
      <div style={{position: 'absolute', left: 1360, top: 380, width: 320, height: 220, borderRadius: 16, overflow: 'hidden', border: '3px solid #3a4a6a', opacity: interpolate(f, [200, 240], [0, 1], clamp)}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1c3c78, #ff9a5a 70%, #2a1a1a 70%)'}} />
        <div style={{position: 'absolute', left: 200, top: 50, width: 70, height: 70, borderRadius: 35, background: '#ffe27a', boxShadow: '0 0 40px #ffe27a'}} />
      </div>
      <Caps items={[[10, "Linza yorug'likni yig'ib, sensor ustiga aniq tasvir tushiradi."], [120, "Sensorda millionlab fotodiod bor. Har birining ustida rangli filtr: yashil, qizil yoki ko'k."], [240, "ISP bir necha kadrni bir zumda birlashtirib, shovqinni kamaytiradi va rangni tiklaydi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Sensorlar */
const Sens: React.FC = () => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [40, 90, 200, 250], [0, -90, -90, 0], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const land = rot < -45;
  return (
    <AbsoluteFill>
      <Title k="06 · SENSORLAR" t="Telefon o'zini qanday his qiladi?" />
      <Phone x={560} y={240} w={300} h={600} rot={rot}>
        <div style={{position: 'absolute', inset: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${land ? 90 : 0}deg)`, fontFamily: H, fontWeight: 800, fontSize: 40, color: C}}>Salom!</div>
      </Phone>
      <div style={{position: 'absolute', left: 1080, top: 300, display: 'flex', flexDirection: 'column', gap: 22}}>
        {[['Akselerometr', "tezlanish va og'irlik yo'nalishi", C], ['Giroskop', 'aylanish tezligi', M], ['Magnitometr', 'kompas: shimol qayerda', L], ['GPS', 'sun’iy yo‘ldoshlardan joylashuv', '#ffb03e'], ['Yaqinlik', "qulog'ingizga yaqinlashganda ekranni o'chiradi", '#9d7bff']].map(([n, d, c], i) => (
          <div key={i} style={{opacity: interpolate(f, [20 + i * 20, 40 + i * 20], [0, 1], clamp), borderLeft: `5px solid ${c}`, paddingLeft: 20}}>
            <div style={{fontFamily: H, fontWeight: 800, fontSize: 36, color: TX}}>{n}</div>
            <div style={{fontFamily: H, fontSize: 28, color: MU}}>{d}</div>
          </div>
        ))}
      </div>
      <Caps items={[[10, "Ichida mitti MEMS sensorlar bor: ular harakat va burilishni sezadi."], [90, "Telefonni yotqizsangiz, akselerometr buni sezadi va ekran buriladi."], [230, "Sensorlar sekundiga yuzlab marta o'lchaydi — o'yin, qadam sanash va xarita shu bilan ishlaydi."]]} />
    </AbsoluteFill>
  );
};

const O: React.FC = () => <Outro t="Ekran → chip → radio → sensor" />;
const I: React.FC = () => <Intro n="02" t="Smartfon" />;

const SCENES: Scene[] = [[I, 180], [Touch, 390], [Pixel, 400], [Soc, 520], [Aloqa, 410], [Kamera, 390], [Sens, 360], [O, 210]];
export const SMARTFON_TOTAL = total(SCENES);
export const Smartfon: React.FC = () => <Video scenes={SCENES} />;
void glow;
