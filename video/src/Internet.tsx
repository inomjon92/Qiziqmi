import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e';
const lerp = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const along = (pts: number[][], t: number) => {
  const segs = pts.length - 1;
  const k = Math.min(segs - 1e-6, Math.max(0, t * segs));
  const i = Math.floor(k);
  return lerp(pts[i], pts[i + 1], k - i);
};

const Box: React.FC<{x: number; y: number; w: number; h: number; c: string; t: string; s?: number}> = ({x, y, w, h, c, t, s = 26}) => (
  <g>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="16" fill="#0d1526" stroke={c} strokeWidth="4" />
    <text x={x} y={y + s * 0.35} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize={s} fill={c}>{t}</text>
  </g>
);

/* 1. Paketlar */
const Packets: React.FC = () => {
  const f = useCurrentFrame();
  const N: Record<string, number[]> = {A: [260, 560], r1: [560, 400], r2: [560, 720], r3: [900, 330], r4: [900, 560], r5: [900, 790], r6: [1240, 450], r7: [1240, 680], B: [1560, 560]};
  const E = [['A', 'r1'], ['A', 'r2'], ['r1', 'r3'], ['r1', 'r4'], ['r2', 'r4'], ['r2', 'r5'], ['r3', 'r6'], ['r4', 'r6'], ['r4', 'r7'], ['r5', 'r7'], ['r6', 'B'], ['r7', 'B']];
  const routes = [['A', 'r1', 'r3', 'r6', 'B'], ['A', 'r2', 'r5', 'r7', 'B'], ['A', 'r1', 'r4', 'r7', 'B'], ['A', 'r2', 'r4', 'r6', 'B']];
  const word = ['Sa', 'lo', 'm', '!'];
  const cols = [C, L, OR, M];
  const starts = [40, 60, 50, 75];
  const durs = [150, 190, 130, 170];
  const done = (i: number) => f > starts[i] + durs[i];
  const arrivedOrder = [2, 0, 3, 1];
  return (
    <AbsoluteFill>
      <Title k="01 · PAKETLAR" t="Xabar bo'laklarga bo'linadi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {E.map(([a, b]) => <line key={a + b} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke={C} strokeOpacity=".25" strokeWidth="3" />)}
        {Object.entries(N).filter(([k]) => k.startsWith('r')).map(([k, p]) => (
          <g key={k}><circle cx={p[0]} cy={p[1]} r="26" fill="#1a2b52" stroke={C} strokeWidth="3" /><circle cx={p[0]} cy={p[1]} r="7" fill={C} /></g>
        ))}
        <Box x={N.A[0] - 40} y={N.A[1]} w={150} h={90} c={TX} t="Siz" />
        <Box x={N.B[0] + 60} y={N.B[1]} w={170} h={90} c={TX} t="Server" />
        {word.map((w, i) => {
          const t = interpolate(f, [starts[i], starts[i] + durs[i]], [0, 1], clamp);
          if (t <= 0 || t >= 1) return null;
          const [x, y] = along(routes[i].map((k) => N[k]), t);
          return (
            <g key={i}>
              <rect x={x - 34} y={y - 22} width="68" height="44" rx="10" fill={`${cols[i]}33`} stroke={cols[i]} strokeWidth="3" />
              <text x={x} y={y + 9} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="24" fill={cols[i]}>{i + 1}</text>
            </g>
          );
        })}
        {/* original */}
        <g opacity={interpolate(f, [0, 20, 40, 60], [0, 1, 1, 0.3], clamp)}>
          <text x={N.A[0] - 40} y={N.A[1] - 90} textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="40" fill={TX}>"Salom!"</text>
        </g>
        {/* reassembly */}
        <g>
          {word.map((w, i) => {
            const pos = arrivedOrder.indexOf(i);
            const sorted = f > 280;
            const slot = sorted ? i : pos;
            return done(i) ? (
              <g key={i} transform={`translate(${1500 + slot * 70} ${360})`}>
                <rect x="-30" y="-30" width="62" height="60" rx="10" fill={`${cols[i]}33`} stroke={cols[i]} strokeWidth="3" />
                <text x="1" y="10" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="28" fill={TX}>{w}</text>
              </g>
            ) : null;
          })}
        </g>
      </svg>
      <Caps items={[[10, "Har bir xabar kichik paketlarga bo'linadi. Har birida «kimdan» va «kimga» yozilgan."], [120, "Paketlar turli yo'llar bilan, routerlar orqali alohida uchadi."], [250, "Manzilda ular raqamlari bo'yicha to'g'ri tartibda qayta yig'iladi."]]} />
    </AbsoluteFill>
  );
};

/* 2. Router */
const Router: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [['10.0.0.0/8', 'port 1', C], ['93.184.0.0/16', 'port 2', L], ['93.184.216.0/24', 'port 3', OR], ['0.0.0.0/0', 'port 4', MU]] as const;
  const hit = f > 150 ? 2 : -1;
  const pIn = interpolate(f, [30, 110], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const pOut = interpolate(f, [190, 280], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const scan = Math.floor(interpolate(f, [110, 150], [0, 3.99], clamp));
  const ports = [[1560, 330], [1560, 470], [1560, 610], [1560, 750]];
  const px = pOut > 0 ? lerp([1420, 540], ports[2], pOut) : [200 + pIn * 480, 540];
  return (
    <AbsoluteFill>
      <Title k="02 · ROUTER" t="Har paketga yo'l ko'rsatadi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="840" y="290" width="440" height="500" rx="26" fill="#0b1222" stroke={C} strokeWidth="4" />
        <text x="1060" y="340" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>marshrut jadvali</text>
        {rows.map(([n, p, c], i) => (
          <g key={n}>
            <rect x="870" y={380 + i * 90} width="380" height="70" rx="12" fill={i === hit ? `${c}33` : i === scan && f < 150 && f > 110 ? '#1b2a44' : '#0d1526'} stroke={i === hit ? c : '#1b2a44'} strokeWidth="3" />
            <text x="890" y={423 + i * 90} fontFamily={MONO} fontSize="24" fill={TX}>{n}</text>
            <text x="1230" y={423 + i * 90} textAnchor="end" fontFamily={MONO} fontSize="22" fill={c}>{p}</text>
          </g>
        ))}
        {ports.map((p, i) => (
          <g key={i}>
            <line x1="1280" y1={540} x2={p[0]} y2={p[1]} stroke={rows[i][2]} strokeOpacity={i === hit ? 0.9 : 0.25} strokeWidth="4" />
            <circle cx={p[0]} cy={p[1]} r="16" fill={rows[i][2]} opacity={i === hit ? 1 : 0.35} />
          </g>
        ))}
        <line x1="160" y1="540" x2="840" y2="540" stroke="#3a4a6a" strokeWidth="4" />
        <g transform={`translate(${px[0]} ${px[1]}) scale(${pOut > 0 ? 0.7 : 1})`} opacity={f > 280 || (f > 150 && pOut <= 0) ? (f > 280 ? 0 : 0.25) : 1}>
          <rect x="-130" y="-44" width="260" height="88" rx="14" fill="#0d1526" stroke={OR} strokeWidth="4" />
          <text x="0" y="-8" textAnchor="middle" fontFamily={MONO} fontSize="20" fill={MU}>kimga:</text>
          <text x="0" y="24" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="26" fill={OR}>93.184.216.34</text>
        </g>
        <text x="1060" y="840" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="30" fill={OR} opacity={interpolate(f, [150, 175], [0, 1], clamp)}>eng uzun mos prefiks → port 3</text>
      </svg>
      <Caps items={[[10, "Har bir qurilmaning manzili bor — IP manzil."], [110, "Router paket manzilini jadval bilan solishtiradi va eng aniq mos yo'lni tanlaydi."], [230, "Bu qaror nanosekundlarda qabul qilinadi. Uydagi Wi-Fi router ham shunday ishlaydi."]]} />
    </AbsoluteFill>
  );
};

/* 3. DNS */
const Dns: React.FC = () => {
  const f = useCurrentFrame();
  const typed = 'example.com'.slice(0, Math.floor(interpolate(f, [20, 80], [0, 11], clamp)));
  const q = interpolate(f, [100, 160], [0, 1], clamp);
  const a = interpolate(f, [190, 250], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="03 · DNS" t="Internetning telefon kitobi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="200" y="380" width="620" height="90" rx="45" fill="#0d1526" stroke={TX} strokeWidth="3" />
        <text x="250" y="440" fontFamily={MONO} fontSize="36" fill={TX}>{typed}{f % 30 < 15 && f < 100 ? '|' : ''}</text>
        <Box x={1380} y={425} w={340} h={120} c={L} t="DNS server" s={34} />
        <g opacity={interpolate(f, [100, 120], [0, 1], clamp)}>
          <line x1="830" y1="410" x2="1200" y2="410" stroke={C} strokeWidth="3" strokeDasharray="8 8" />
          <circle cx={830 + q * 370} cy="410" r="10" fill={C} />
          <text x="1015" y="390" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={C}>example.com IP si?</text>
        </g>
        <g opacity={interpolate(f, [190, 210], [0, 1], clamp)}>
          <line x1="1200" y1="450" x2="830" y2="450" stroke={L} strokeWidth="3" strokeDasharray="8 8" />
          <circle cx={1200 - a * 370} cy="450" r="10" fill={L} />
        </g>
        <g opacity={interpolate(f, [250, 280], [0, 1], clamp)}>
          <text x="510" y="580" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="64" fill={L}>93.184.216.34</text>
          <text x="510" y="630" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>nom → raqamli manzil</text>
        </g>
        <g opacity={interpolate(f, [150, 180], [0, 1], clamp)} fontFamily={MONO} fontSize="24">
          <text x="1220" y="580" fill={MU}>IPv4: ~4,3 mlrd manzil</text>
          <text x="1220" y="625" fill={MU}>IPv6: 3,4 · 10³⁸ manzil</text>
        </g>
      </svg>
      <Caps items={[[10, "Biz sayt nomini yozamiz, kompyuterlar esa raqamli IP manzil bilan ishlaydi."], [120, "Brauzer avval DNS serveridan so'raydi: bu nomning IP manzili qanday?"], [240, "Javob keshlanadi, keyingi safar sayt tezroq ochiladi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Sayt ochilish zanjiri */
const Handshake: React.FC = () => {
  const f = useCurrentFrame();
  const XL = 420, XR = 1500;
  const msgs = [
    {t: 'SYN', d: 1, c: C, s: 20},
    {t: 'SYN-ACK', d: -1, c: C, s: 60},
    {t: 'ACK', d: 1, c: C, s: 100},
    {t: 'TLS: kalitlar kelishuvi', d: 1, c: M, s: 150},
    {t: 'GET /  (HTTP so\'rov)', d: 1, c: OR, s: 210},
    {t: '200 OK + HTML', d: -1, c: L, s: 250},
  ];
  return (
    <AbsoluteFill>
      <Title k="04 · ULANISH" t="Sayt ochilguncha nima bo'ladi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <text x={XL} y="290" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="32" fill={TX}>Brauzer</text>
        <text x={XR} y="290" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="32" fill={TX}>Server</text>
        <line x1={XL} y1="310" x2={XL} y2="850" stroke="#3a4a6a" strokeWidth="4" />
        <line x1={XR} y1="310" x2={XR} y2="850" stroke="#3a4a6a" strokeWidth="4" />
        {msgs.map((m, i) => {
          const y0 = 350 + i * 82;
          const t = interpolate(f, [m.s, m.s + 30], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
          if (t <= 0) return null;
          const x0 = m.d > 0 ? XL : XR, x1 = m.d > 0 ? XR : XL;
          const xe = x0 + (x1 - x0) * t;
          return (
            <g key={i}>
              <line x1={x0} y1={y0} x2={xe} y2={y0 + 40 * t} stroke={m.c} strokeWidth="4" />
              <circle cx={xe} cy={y0 + 40 * t} r="9" fill={m.c} />
              <text x={(XL + XR) / 2} y={y0 - 4} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={m.c} opacity={t}>{m.t}</text>
            </g>
          );
        })}
        <g opacity={interpolate(f, [100, 130], [0, 1], clamp)}>
          <text x={XL - 40} y="430" textAnchor="end" fontFamily={MONO} fontSize="22" fill={C}>TCP</text>
        </g>
        <g opacity={interpolate(f, [160, 180], [0, 1], clamp)}>
          <text x={XL - 40} y="610" textAnchor="end" fontFamily={MONO} fontSize="22" fill={M}>HTTPS</text>
        </g>
      </svg>
      <Caps items={[[10, "Avval TCP «uch tomonlama qo'l siqish»: SYN, SYN-ACK, ACK."], [140, "Keyin TLS shifrlash kalitlarini kelishadi — manzil satridagi qulf belgisi."], [240, "Nihoyat HTTP so'rov ketadi, server sahifani qaytaradi. Hammasi bir necha o'n millisekundda."]]} />
    </AbsoluteFill>
  );
};

/* 5. Optik tola */
const Fiber: React.FC = () => {
  const f = useCurrentFrame();
  const Y = 440, X0 = 160, X1 = 1760, Hh = 90;
  const cols = [M, OR, L, C];
  const multi = interpolate(f, [170, 200], [0, 1], clamp);
  const zig = (phase: number, col: string, op: number) => {
    const pts: string[] = [];
    for (let x = X0; x <= X1; x += 40) {
      const k = ((x + phase) / 200) % 2;
      const yy = Y + (k < 1 ? -Hh + 2 * Hh * k : Hh - 2 * Hh * (k - 1)) * 0.8;
      pts.push(`${x},${yy}`);
    }
    return <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth="3" opacity={op} />;
  };
  const head = X0 + ((f * 9) % (X1 - X0));
  return (
    <AbsoluteFill>
      <Title k="05 · OPTIK TOLA" t="Ma'lumot — yorug'lik bo'lib" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <defs><clipPath id="fb"><rect x={X0} y={Y - Hh} width={head - X0} height={Hh * 2} /></clipPath></defs>
        <rect x={X0} y={Y - Hh - 20} width={X1 - X0} height={Hh * 2 + 40} rx={Hh + 20} fill="#0b1222" stroke="#3a4a6a" strokeWidth="4" />
        <rect x={X0} y={Y - Hh} width={X1 - X0} height={Hh * 2} rx={Hh} fill="#0d1a30" />
        <g clipPath="url(#fb)">
          {zig(0, C, 1 - multi * 0.5)}
          {cols.map((c, i) => <g key={c} opacity={multi}>{zig(40 + i * 45, c, 0.9)}</g>)}
        </g>
        <text x={X0} y={Y + Hh + 80} fontFamily={MONO} fontSize="24" fill={MU}>to'liq ichki qaytish: yorug'lik tola devoridan qaytib, ichida qoladi</text>
        <g opacity={multi}>
          <text x={X1} y={Y + Hh + 80} textAnchor="end" fontFamily={MONO} fontSize="24" fill={L}>DWDM: bir tolada o'nlab «rang»</text>
        </g>
        <g opacity={interpolate(f, [240, 270], [0, 1], clamp)}>
          <text x="400" y="770" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="54" fill={C}>~200 000 km/s</text>
          <text x="400" y="810" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>toladagi yorug'lik</text>
          <text x="960" y="770" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="54" fill={OR}>200+ Tbit/s</text>
          <text x="960" y="810" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>bitta dengiz kabeli</text>
          <text x="1520" y="770" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="54" fill={L}>~1,4 mln km</text>
          <text x="1520" y="810" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>dengiz osti kabellari</text>
        </g>
      </svg>
      <Caps items={[[10, "Shaharlar va qit'alar orasida ma'lumot shisha tola ichida yorug'lik bo'lib yuguradi."], [160, "Bitta tolada bir vaqtda o'nlab to'lqin uzunligi parallel uzatiladi."], [250, "Xalqaro trafikning ~99% i dengiz tubidagi kabellardan o'tadi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Qatlamlar */
const Layers: React.FC = () => {
  const f = useCurrentFrame();
  const L5 = [
    {n: 'Ilova', p: 'HTTP, e-pochta, video', c: L},
    {n: 'Transport', p: 'TCP / UDP', c: OR},
    {n: 'Tarmoq', p: 'IP — manzil va yo\'l', c: C},
    {n: 'Kanal', p: 'Ethernet, Wi-Fi', c: M},
    {n: 'Fizik', p: 'kabel, radio, yorug\'lik', c: MU},
  ];
  const step = Math.floor(interpolate(f, [30, 250], [0, 4.99], clamp));
  return (
    <AbsoluteFill>
      <Title k="06 · QATLAMLAR" t="Paket ichida paket" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {L5.map((l, i) => (
          <g key={l.n} opacity={i <= step ? 1 : 0.3}>
            <rect x="200" y={300 + i * 104} width="560" height="84" rx="14" fill={i === step ? `${l.c}22` : '#0d1526'} stroke={l.c} strokeWidth="3" />
            <text x="230" y={352 + i * 104} fontFamily={H} fontWeight="800" fontSize="32" fill={l.c}>{l.n}</text>
            <text x="730" y={352 + i * 104} textAnchor="end" fontFamily={MONO} fontSize="22" fill={MU}>{l.p}</text>
          </g>
        ))}
        {/* encapsulation */}
        {L5.slice(0, 4).map((l, i) => {
          const pad = (3 - i) * 0;
          const w = 360 + i * 110, h = 110 + i * 60;
          return (
            <g key={l.n} opacity={i <= step ? 1 : 0}>
              <rect x={1400 - w / 2 - pad} y={560 - h / 2} width={w} height={h} rx="16" fill="none" stroke={l.c} strokeWidth="4" />
              {i > 0 && <text x={1400 - w / 2 + 14} y={560 - h / 2 + 24} fontFamily={MONO} fontSize="18" fill={l.c}>{['', 'TCP sarlavha', 'IP sarlavha', 'Wi-Fi sarlavha'][i]}</text>}
            </g>
          );
        })}
        <text x="1400" y="572" textAnchor="middle" fontFamily={MONO} fontSize="26" fill={L}>GET / (HTML)</text>
        <g opacity={step >= 4 ? 1 : 0}>
          {Array.from({length: 24}).map((_, i) => <rect key={i} x={1060 + i * 28} y="790" width="18" height="30" rx="4" fill={(i * 7) % 3 ? C : '#1b2a44'} />)}
          <text x="1400" y="850" textAnchor="middle" fontFamily={MONO} fontSize="20" fill={MU}>bitlar: 0101…</text>
        </g>
      </svg>
      <Caps items={[[10, "Internet qatlamlardan iborat: har biri o'z vazifasini bajaradi."], [120, "Har qatlam ma'lumotga o'z sarlavhasini qo'shadi — xuddi konvert ichida konvert."], [240, "Eng pastda hammasi bitlarga aylanib, kabel yoki radio orqali uchadi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="12" t="Internet" />;
const O: React.FC = () => <Outro t="Paket · router · yorug'lik" />;
const SCENES: Scene[] = [[I, 180], [Packets, 370], [Router, 370], [Dns, 360], [Handshake, 380], [Fiber, 380], [Layers, 380], [O, 210]];
export const INTERNET_TOTAL = total(SCENES);
export const Internet: React.FC = () => <Video scenes={SCENES} />;
