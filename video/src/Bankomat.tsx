import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e';
const hex = (seed: number, n: number) => Array.from({length: n}).map((_, i) => '0123456789ABCDEF'[Math.abs(Math.floor(Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453)) % 16]).join('');

/* 1. Ichida nima bor */
const Inside: React.FC = () => {
  const f = useCurrentFrame();
  const X = 560, Y = 270, W = 440;
  const parts = [
    {y: Y + 80, t: 'Ekran', c: C, s: 20},
    {y: Y + 200, t: "Karta o'quvchi", c: M, s: 50},
    {y: Y + 270, t: 'PIN klaviatura (EPP)', c: L, s: 80},
    {y: Y + 340, t: 'Kompyuter', c: TX, s: 110},
    {y: Y + 470, t: 'Seyf: 4 ta kasseta', c: OR, s: 150},
  ];
  return (
    <AbsoluteFill>
      <Title k="01 · TUZILISH" t="Kompyuter + seyf + tarmoq" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x={X} y={Y} width={W} height="580" rx="22" fill="#0b1226" stroke={C} strokeWidth="4" />
        <rect x={X + 50} y={Y + 30} width={W - 100} height="110" rx="10" fill={`${C}22`} stroke={C} strokeWidth="3" />
        <text x={X + W / 2} y={Y + 95} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="28" fill={TX}>Xush kelibsiz</text>
        <rect x={X + 300} y={Y + 190} width="90" height="16" rx="8" fill={M} />
        {Array.from({length: 12}).map((_, i) => <rect key={i} x={X + 70 + (i % 3) * 52} y={Y + 175 + Math.floor(i / 3) * 34} width="44" height="28" rx="6" fill={`${L}22`} stroke={L} strokeWidth="2" />)}
        <rect x={X + 300} y={Y + 300} width="100" height="40" rx="6" fill="#1a2b52" stroke={TX} strokeWidth="2" />
        <rect x={X} y={Y + 370} width={W} height="210" rx="0" fill="#0d1526" stroke={OR} strokeWidth="5" opacity={interpolate(f, [140, 170], [0.3, 1], clamp)} />
        {Array.from({length: 4}).map((_, i) => (
          <g key={i} opacity={interpolate(f, [150 + i * 10, 170 + i * 10], [0, 1], clamp)}>
            <rect x={X + 30 + i * 100} y={Y + 400} width="80" height="150" rx="8" fill={`${OR}22`} stroke={OR} strokeWidth="3" />
            {Array.from({length: 6}).map((_, j) => <rect key={j} x={X + 40 + i * 100} y={Y + 415 + j * 20} width="60" height="12" rx="2" fill={L} opacity=".6" />)}
          </g>
        ))}
        {parts.map((p) => (
          <g key={p.t} opacity={interpolate(f, [p.s, p.s + 25], [0, 1], clamp)}>
            <line x1={X + W + 10} y1={p.y} x2={X + W + 120} y2={p.y} stroke={p.c} strokeWidth="3" />
            <circle cx={X + W + 10} cy={p.y} r="6" fill={p.c} />
            <text x={X + W + 135} y={p.y + 10} fontFamily={H} fontWeight="800" fontSize="32" fill={p.c}>{p.t}</text>
          </g>
        ))}
        <g opacity={interpolate(f, [220, 250], [0, 1], clamp)}>
          <path d={`M ${X} ${Y + 340} H ${X - 180} V ${Y + 60}`} fill="none" stroke={C} strokeWidth="3" strokeDasharray="8 10" strokeDashoffset={-f * 2} />
          <text x={X - 180} y={Y + 40} textAnchor="middle" fontFamily={MONO} fontSize="24" fill={C}>bank tarmog'i</text>
        </g>
      </svg>
      <Caps items={[[10, "Bankomat — bitta qutida kompyuter, seyf va bank tarmog'iga ulangan terminal."], [140, "Pastdagi mustahkam seyfda odatda 4 ta kassetada turli kupyuralar turadi."], [240, "Dunyoda ~3 million bankomat bor. Ammo ular pulingiz qanchaligini o'zi bilmaydi."]]} />
    </AbsoluteFill>
  );
};

/* 2. Chip */
const Chip: React.FC = () => {
  const f = useCurrentFrame();
  const tx = Math.floor(Math.max(0, f - 60) / 70);
  const cx = interpolate(f, [10, 60], [-200, 360], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill>
      <Title k="02 · EMV CHIP" t="Har safar yangi kod" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <g transform={`translate(${cx} 360)`}>
          <rect x="0" y="0" width="520" height="320" rx="28" fill="#1a2b52" stroke={C} strokeWidth="4" />
          <rect x="60" y="100" width="100" height="80" rx="12" fill={OR} />
          {[0, 1, 2].map((i) => <line key={i} x1="60" y1={120 + i * 20} x2="160" y2={120 + i * 20} stroke="#0d1526" strokeWidth="3" />)}
          <line x1="110" y1="100" x2="110" y2="180" stroke="#0d1526" strokeWidth="3" />
          <rect x="0" y="240" width="520" height="40" fill="#05070d" opacity=".6" />
          <text x="60" y="230" fontFamily={MONO} fontSize="30" fill={TX}>8600 •••• •••• 1234</text>
        </g>
        <g opacity={interpolate(f, [60, 80], [0, 1], clamp)}>
          <line x1="520" y1="500" x2="980" y2="500" stroke={OR} strokeWidth="3" strokeDasharray="8 8" strokeDashoffset={-f * 3} />
          <rect x="980" y="300" width="760" height="380" rx="20" fill="#0d1526" stroke={OR} strokeWidth="3" />
          <text x="1020" y="350" fontFamily={MONO} fontSize="24" fill={MU}>kriptogramma (ARQC)</text>
          {[0, 1, 2].map((i) => {
            const n = tx - i;
            if (n < 0) return null;
            return (
              <g key={i} opacity={1 - i * 0.35}>
                <text x="1020" y={420 + i * 70} fontFamily={MONO} fontWeight="700" fontSize="36" fill={i === 0 ? OR : MU}>{hex(n + 3, 16)}</text>
                <text x="1700" y={420 + i * 70} textAnchor="end" fontFamily={MONO} fontSize="22" fill={MU}>#{n + 1}</text>
              </g>
            );
          })}
          <text x="1020" y="640" fontFamily={H} fontWeight="800" fontSize="28" fill={L} opacity={interpolate(f, [220, 250], [0, 1], clamp)}>nusxalab bo'lmaydi — keyingi safar boshqa</text>
        </g>
      </svg>
      <Caps items={[[10, "Karta o'quvchi chipni (EMV), magnit tasmani yoki kontaktsiz NFC ni o'qiydi."], [120, "Chip ichidagi maxfiy kalit har bir tranzaksiya uchun bir martalik kriptogramma yaratadi."], [240, "Shuning uchun chipni klonlab bo'lmaydi. Skimmerlar faqat eski magnit tasmani nusxalay oladi."]]} />
    </AbsoluteFill>
  );
};

/* 3. PIN shifrlash */
const Pin: React.FC = () => {
  const f = useCurrentFrame();
  const typed = Math.min(4, Math.floor(Math.max(0, f - 30) / 25));
  const enc = interpolate(f, [150, 200], [0, 1], clamp);
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''];
  const pressed = [3, 7, 1, 9];
  const cur = typed > 0 && f - 30 - (typed - 1) * 25 < 10 ? pressed[typed - 1] : -1;
  return (
    <AbsoluteFill>
      <Title k="03 · PIN" t="Klaviatura o'zi shifrlaydi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="200" y="290" width="420" height="540" rx="26" fill="#0b1226" stroke={L} strokeWidth="4" />
        <text x="410" y="350" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>EPP</text>
        {keys.map((k, i) => k && (
          <g key={i}>
            <rect x={240 + (i % 3) * 120} y={380 + Math.floor(i / 3) * 105} width="100" height="85" rx="14" fill={String(cur) === k ? L : `${L}18`} stroke={L} strokeWidth="2" />
            <text x={290 + (i % 3) * 120} y={435 + Math.floor(i / 3) * 105} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="34" fill={String(cur) === k ? '#05070d' : TX}>{k}</text>
          </g>
        ))}
        <text x="1010" y="390" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="64" fill={TX}>{'• '.repeat(typed).trim() || ' '}</text>
        <g opacity={interpolate(f, [130, 150], [0, 1], clamp)}>
          <path d="M 640 560 H 800" stroke={L} strokeWidth="4" />
          <rect x="800" y="490" width="420" height="140" rx="20" fill="#0d1526" stroke={M} strokeWidth="4" />
          <text x="1010" y="545" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>TDES / AES shifr</text>
          <text x="1010" y="595" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="32" fill={M}>{enc < 1 ? hex(Math.floor(f / 3), 12) : '9F3A71C0E2B8'}</text>
        </g>
        <g opacity={interpolate(f, [210, 240], [0, 1], clamp)}>
          <path d="M 1220 560 H 1460" stroke={M} strokeWidth="4" strokeDasharray="10 8" strokeDashoffset={-f * 3} />
          <rect x="1460" y="490" width="260" height="140" rx="20" fill="#0d1526" stroke={C} strokeWidth="4" />
          <text x="1590" y="555" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="30" fill={C}>Bank</text>
          <text x="1590" y="595" textAnchor="middle" fontFamily={MONO} fontSize="20" fill={MU}>HSM moduli</text>
        </g>
        <text x="1010" y="720" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="30" fill={L} opacity={interpolate(f, [250, 280], [0, 1], clamp)}>ochiq PIN hech qayerga bormaydi</text>
      </svg>
      <Caps items={[[10, "PIN klaviatura oddiy tugmalar emas — u o'zi shifrlovchi qurilma (EPP)."], [140, "Raqamlar klaviatura ichidayoq TDES yoki AES kaliti bilan shifrlanadi."], [240, "Bankomat kompyuteri ham PIN ni ko'rmaydi. Uni faqat bankdagi xavfsiz modul (HSM) tekshiradi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Tarmoq */
const Network: React.FC = () => {
  const f = useCurrentFrame();
  const nodes = [
    {x: 220, t: 'Bankomat', c: TX},
    {x: 620, t: 'Protsessing', c: C},
    {x: 1040, t: 'Karta tizimi', c: OR},
    {x: 1460, t: 'Emitent bank', c: L},
  ];
  const Y = 520;
  const go = interpolate(f, [40, 170], [0, 1], clamp);
  const back = interpolate(f, [210, 300], [0, 1], clamp);
  const x = back > 0 ? 1460 - back * 1240 : 220 + go * 1240;
  const sec = (interpolate(f, [40, 300], [0, 2.8], clamp)).toFixed(1).replace('.', ',');
  const checks = ['Karta haqiqiymi?', "PIN to'g'rimi?", 'Pul yetadimi?', 'Limit ichidami?'];
  return (
    <AbsoluteFill>
      <Title k="04 · SO'ROV" t="Qarorni bank qabul qiladi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1="220" y1={Y} x2="1460" y2={Y} stroke="#3a4a6a" strokeWidth="4" />
        {nodes.map((n) => (
          <g key={n.t}>
            <rect x={n.x - 130} y={Y - 55} width="260" height="110" rx="18" fill="#0d1526" stroke={n.c} strokeWidth="4" />
            <text x={n.x} y={Y + 10} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="30" fill={n.c}>{n.t}</text>
          </g>
        ))}
        <text x="1040" y={Y + 100} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>Uzcard · Humo · Visa · Mastercard</text>
        <text x="420" y={Y + 100} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>ISO 8583 xabar</text>
        {(go > 0 && go < 1) || (back > 0 && back < 1) ? (
          <g transform={`translate(${x} ${Y - 110})`}>
            <rect x="-70" y="-26" width="140" height="52" rx="12" fill={back > 0 ? `${L}33` : `${C}33`} stroke={back > 0 ? L : C} strokeWidth="3" />
            <text x="0" y="9" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="22" fill={back > 0 ? L : C}>{back > 0 ? 'RUXSAT' : "SO'ROV"}</text>
          </g>
        ) : null}
        <g transform="translate(1560 290)">
          {checks.map((c, i) => (
            <g key={c} opacity={interpolate(f, [170 + i * 10, 185 + i * 10], [0, 1], clamp)}>
              <text x="0" y={i * 46} fontFamily={H} fontWeight="700" fontSize="24" fill={TX}>✓ {c}</text>
            </g>
          ))}
        </g>
        <text x="960" y="770" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="64" fill={OR}>{sec} s</text>
      </svg>
      <Caps items={[[10, "Bankomat shifrlangan so'rovni protsessing markaziga yuboradi."], [120, "U karta tizimi orqali kartangiz chiqarilgan bankka (emitentga) yetadi."], [220, "Bank hammasini tekshirib, odatda 2–5 soniyada «ruxsat» yoki «rad» deb javob beradi."]]} />
    </AbsoluteFill>
  );
};

/* 5. Dispenser */
const Dispenser: React.FC = () => {
  const f = useCurrentFrame();
  const Y = 560;
  const notes = Array.from({length: 7}).map((_, i) => {
    const s = 20 + i * 38;
    const t = interpolate(f, [s, s + 70], [0, 1], clamp);
    const dbl = i === 4;
    return {i, t, dbl};
  });
  const count = notes.filter((n) => n.t >= 1 && !n.dbl).length;
  return (
    <AbsoluteFill>
      <Title k="05 · DISPENSER" t="Sanash, o'lchash, berish" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="160" y={Y - 120} width="260" height="240" rx="14" fill={`${OR}18`} stroke={OR} strokeWidth="4" />
        {Array.from({length: 10}).map((_, j) => <rect key={j} x="190" y={Y - 100 + j * 20} width="200" height="12" rx="2" fill={L} opacity=".55" />)}
        <text x="290" y={Y + 160} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={OR}>kasseta</text>
        <path d={`M 420 ${Y} H 1500`} stroke="#3a4a6a" strokeWidth="6" />
        {[520, 760, 1000, 1240].map((x, k) => (
          <g key={x}>
            <circle cx={x} cy={Y - 26} r="22" fill="#1a2b52" stroke={TX} strokeWidth="3" />
            <circle cx={x} cy={Y + 26} r="22" fill="#1a2b52" stroke={TX} strokeWidth="3" />
            <line x1={x} y1={Y - 26} x2={x + 18 * Math.cos(f / 3 + k)} y2={Y - 26 + 18 * Math.sin(f / 3 + k)} stroke={TX} strokeWidth="3" />
          </g>
        ))}
        <rect x="820" y={Y - 150} width="240" height="70" rx="12" fill="#0d1526" stroke={C} strokeWidth="3" />
        <text x="940" y={Y - 107} textAnchor="middle" fontFamily={MONO} fontSize="20" fill={C}>qalinlik sensori</text>
        <line x1="940" y1={Y - 80} x2="940" y2={Y - 10} stroke={C} strokeWidth="2" strokeDasharray="4 4" />
        <rect x="1080" y={Y + 140} width="220" height="110" rx="12" fill="#0d1526" stroke={M} strokeWidth="3" />
        <text x="1190" y={Y + 280} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={M}>rad qutisi</text>
        <rect x="1500" y={Y - 60} width="40" height="120" rx="6" fill="#05070d" stroke={L} strokeWidth="3" />
        {notes.map((n) => {
          if (n.t <= 0) return null;
          let x = 420 + n.t * 1100, y = Y;
          if (n.dbl && n.t > 0.6) {
            const k = (n.t - 0.6) / 0.4;
            x = 420 + 0.6 * 1100 + k * 100;
            y = Y + k * 200;
          }
          if (!n.dbl && n.t >= 1) return null;
          return (
            <g key={n.i}>
              <rect x={x - 70} y={y - (n.dbl ? 10 : 5)} width="140" height={n.dbl ? 20 : 10} rx="2" fill={n.dbl ? M : L} />
              {n.dbl && n.t > 0.4 && n.t < 0.7 && <text x={x} y={y + 70} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="26" fill={M}>2 ta yopishgan!</text>}
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 1580, top: 300, fontFamily: H, color: TX}}>
        <div style={{fontSize: 28, color: MU}}>berildi</div>
        <div style={{fontWeight: 900, fontSize: 72, color: L}}>{count}</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: MU}}>5–10 kupyura/s</div>
      </div>
      <Caps items={[[10, "Bank ruxsat bergach, dispenser kupyuralarni kassetadan g'ildiraklar bilan tortadi."], [130, "Sensorlar har bir kupyuraning qalinligi va uzunligini o'lchaydi."], [230, "Ikkita yopishgan bo'lsa, ular rad qutisiga tashlanadi — siz ortiqcha pul olmaysiz."]]} />
    </AbsoluteFill>
  );
};

/* 6. Himoya */
const Security: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    {t: 'Skimmerga qarshi', d: "karta o'quvchida elektromagnit to'siq", c: C},
    {t: 'Shifrlangan dispenser', d: '«jekpotting» hujumiga qarshi', c: L},
    {t: 'Seyf sensorlari', d: 'harorat va tebranish (seysmik)', c: OR},
    {t: "Bo'yoq kartridji", d: "buzilsa pulni bo'yab yaroqsiz qiladi", c: M},
  ];
  return (
    <AbsoluteFill>
      <Title k="06 · HIMOYA" t="Bir necha qavat xavfsizlik" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {[0, 1, 2, 3].map((i) => {
          const r = 90 + i * 70;
          const on = interpolate(f, [20 + i * 60, 50 + i * 60], [0, 1], clamp);
          return <circle key={i} cx="520" cy="560" r={r} fill="none" stroke={items[i].c} strokeWidth="8" opacity={on} strokeDasharray={`${on * 2 * Math.PI * r} 4000`} transform="rotate(-90 520 560)" />;
        })}
        <rect x="470" y="510" width="100" height="100" rx="14" fill="#1a2b52" stroke={TX} strokeWidth="3" />
        <text x="520" y="572" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="34" fill={L}>$</text>
      </svg>
      <div style={{position: 'absolute', left: 1000, top: 320, fontFamily: H, color: TX}}>
        {items.map((it, i) => (
          <div key={it.t} style={{opacity: interpolate(f, [20 + i * 60, 50 + i * 60], [0, 1], clamp), marginBottom: 30, borderLeft: `6px solid ${it.c}`, paddingLeft: 22}}>
            <div style={{fontWeight: 900, fontSize: 38, color: it.c}}>{it.t}</div>
            <div style={{fontSize: 26, color: MU}}>{it.d}</div>
          </div>
        ))}
      </div>
      <Caps items={[[10, "Bankomat jinoyatchilar uchun ham nishon, shuning uchun himoya ko'p qavatli."], [130, "Dispenser bilan kompyuter orasidagi aloqa ham shifrlangan."], [250, "Seyf buzilsa, bo'yoq kartridji kupyuralarni yaroqsiz qilib qo'yadi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="13" t="Bankomat" />;
const O: React.FC = () => <Outro t="Karta · PIN · bank · naqd pul" />;
const SCENES: Scene[] = [[I, 180], [Inside, 370], [Chip, 370], [Pin, 370], [Network, 380], [Dispenser, 380], [Security, 370], [O, 210]];
export const BANKOMAT_TOTAL = total(SCENES);
export const Bankomat: React.FC = () => <Video scenes={SCENES} />;
