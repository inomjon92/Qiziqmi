import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e';
const rad = (d: number) => (d * Math.PI) / 180;

/* 2-link arm from base (bx,by), angles in degrees (a1 from +x axis upward, a2 relative) */
const Arm: React.FC<{bx: number; by: number; l1: number; l2: number; a1: number; a2: number; grip?: number; c?: string; op?: number}> = ({bx, by, l1, l2, a1, a2, grip = 0, c = C, op = 1}) => {
  const ex = bx + l1 * Math.cos(rad(a1)), ey = by - l1 * Math.sin(rad(a1));
  const tx = ex + l2 * Math.cos(rad(a1 + a2)), ty = ey - l2 * Math.sin(rad(a1 + a2));
  const g = rad(a1 + a2);
  return (
    <g opacity={op}>
      <rect x={bx - 80} y={by + 10} width="160" height="40" rx="8" fill="#1a2b52" stroke={c} strokeWidth="3" />
      <line x1={bx} y1={by} x2={ex} y2={ey} stroke="#1a2b52" strokeWidth="44" strokeLinecap="round" />
      <line x1={bx} y1={by} x2={ex} y2={ey} stroke={c} strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <line x1={ex} y1={ey} x2={tx} y2={ty} stroke="#1a2b52" strokeWidth="34" strokeLinecap="round" />
      <line x1={ex} y1={ey} x2={tx} y2={ty} stroke={c} strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <circle cx={bx} cy={by} r="26" fill={c} />
      <circle cx={ex} cy={ey} r="20" fill={M} />
      {[-1, 1].map((s) => (
        <line key={s} x1={tx} y1={ty} x2={tx + 34 * Math.cos(g + s * (0.5 - grip * 0.3))} y2={ty - 34 * Math.sin(g + s * (0.5 - grip * 0.3))} stroke={TX} strokeWidth="7" strokeLinecap="round" />
      ))}
    </g>
  );
};

const ik = (bx: number, by: number, l1: number, l2: number, x: number, y: number, up = true) => {
  const dx = x - bx, dy = by - y;
  const d = Math.min(l1 + l2 - 1, Math.hypot(dx, dy));
  const c2 = (d * d - l1 * l1 - l2 * l2) / (2 * l1 * l2);
  const a2 = (up ? 1 : -1) * Math.acos(Math.max(-1, Math.min(1, c2)));
  const a1 = Math.atan2(dy, dx) - Math.atan2(l2 * Math.sin(a2), l1 + l2 * Math.cos(a2));
  return [(a1 * 180) / Math.PI, (a2 * 180) / Math.PI];
};

/* 1. Sikl */
const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const nodes = [
    {t: 'Sezish', d: 'sensorlar — ko\'z va teri', c: C, a: -90},
    {t: "O'ylash", d: 'kontroller — miya', c: OR, a: 30},
    {t: 'Harakat', d: 'motorlar — mushaklar', c: L, a: 150},
  ];
  const cx = 760, cy = 570, R = 220;
  const act = Math.floor(f / 40) % 3;
  const dot = (f / 40) % 3;
  const k = Math.floor(dot), t = dot - k;
  const a0 = rad(nodes[k].a), a1 = rad(nodes[(k + 1) % 3].a + (k === 2 ? 360 : 0));
  const da = a0 + (a1 - a0) * t;
  return (
    <AbsoluteFill>
      <Title k="01 · SIKL" t="Sezish → o'ylash → harakat" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#3a4a6a" strokeWidth="4" strokeDasharray="10 10" />
        <circle cx={cx + R * Math.cos(da)} cy={cy + R * Math.sin(da)} r="14" fill={TX} style={{filter: `drop-shadow(0 0 10px ${TX})`}} />
        {nodes.map((n, i) => {
          const x = cx + R * Math.cos(rad(n.a)), y = cy + R * Math.sin(rad(n.a));
          return (
            <g key={n.t} opacity={interpolate(f, [i * 20, i * 20 + 20], [0, 1], clamp)}>
              <circle cx={x} cy={y} r="78" fill={i === act ? `${n.c}33` : '#0d1526'} stroke={n.c} strokeWidth="5" />
              <text x={x} y={y + 12} textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="32" fill={n.c}>{n.t}</text>
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 1180, top: 360, fontFamily: H, color: TX}}>
        {nodes.map((n, i) => (
          <div key={n.t} style={{opacity: interpolate(f, [60 + i * 40, 90 + i * 40], [0, 1], clamp), marginBottom: 34, borderLeft: `6px solid ${n.c}`, paddingLeft: 22}}>
            <div style={{fontWeight: 900, fontSize: 38, color: n.c}}>{n.t}</div>
            <div style={{fontSize: 28, color: MU}}>{n.d}</div>
          </div>
        ))}
      </div>
      <Caps items={[[10, "Robot — o'z atrofini sezadigan, qaror qabul qiladigan va harakat qiladigan mashina."], [130, "Sensorlar ko'zi va terisi, kontroller miyasi, motorlar mushaklari."], [240, "Bu sikl sekundiga minglab marta takrorlanadi."]]} />
    </AbsoluteFill>
  );
};

/* 2. Robot qo'l */
const Arm6: React.FC = () => {
  const f = useCurrentFrame();
  const bx = 700, by = 760, l1 = 260, l2 = 220;
  const A = [480, 720], B = [1000, 720];
  const cyc = (f % 180) / 180;
  const seg = [
    [0, 0.2], [0.2, 0.3], [0.3, 0.6], [0.6, 0.7], [0.7, 1],
  ];
  let target = A, holding = false, grip = 0;
  const lift = (p: number[], q: number[], u: number) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u - Math.sin(u * Math.PI) * 260];
  if (cyc < seg[0][1]) target = lift(B, A, cyc / 0.2);
  else if (cyc < seg[1][1]) { target = A; grip = (cyc - 0.2) / 0.1; holding = grip > 0.6; }
  else if (cyc < seg[2][1]) { target = lift(A, B, (cyc - 0.3) / 0.3); grip = 1; holding = true; }
  else if (cyc < seg[3][1]) { target = B; grip = 1 - (cyc - 0.6) / 0.1; holding = grip > 0.4; }
  else target = B;
  const [a1, a2] = ik(bx, by, l1, l2, target[0], target[1] - 40, target[0] < bx);
  const boxAtA = !holding && cyc < 0.25;
  return (
    <AbsoluteFill>
      <Title k="02 · ROBOT QO'L" t="6 o'q — istalgan nuqtaga" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="380" y="800" width="760" height="10" fill="#3a4a6a" />
        {boxAtA && <rect x={A[0] - 30} y={A[1] + 20} width="60" height="60" rx="6" fill={`${M}55`} stroke={M} strokeWidth="3" />}
        {holding && <rect x={target[0] - 30} y={target[1] - 20} width="60" height="60" rx="6" fill={`${M}55`} stroke={M} strokeWidth="3" />}
        {!holding && !boxAtA && <rect x={B[0] - 30} y={B[1] + 20} width="60" height="60" rx="6" fill={`${M}55`} stroke={M} strokeWidth="3" />}
        <Arm bx={bx} by={by} l1={l1} l2={l2} a1={a1} a2={a2} grip={grip} />
      </svg>
      <div style={{position: 'absolute', left: 1280, top: 330, fontFamily: H, color: TX}}>
        {[['servomotor', 'har bir bo\'g\'inda', C], ['reduktor', 'kuchni oshiradi', OR], ['enkoder', 'burchakni o\'lchaydi', L], ['±0,02 mm', 'takroriy aniqlik', M]].map(([a, b, c], i) => (
          <div key={a} style={{opacity: interpolate(f, [30 + i * 50, 60 + i * 50], [0, 1], clamp), marginBottom: 26}}>
            <div style={{fontWeight: 900, fontSize: 38, color: c}}>{a}</div>
            <div style={{fontSize: 26, color: MU}}>{b}</div>
          </div>
        ))}
      </div>
      <Caps items={[[10, "Sanoat robot qo'li odatda 6 o'qli: har bo'g'inda motor, reduktor va enkoder bor."], [130, "6 erkinlik darajasi qo'l uchini istalgan nuqtaga, istalgan burchakda olib boradi."], [240, "U bir xil ishni million marta charchamay, ±0,02 mm aniqlikda takrorlaydi."]]} />
    </AbsoluteFill>
  );
};

/* 3. PID */
const Pid: React.FC = () => {
  const f = useCurrentFrame();
  const target = (t: number) => (t < 60 ? 20 : t < 210 ? 80 : 40);
  const sim: number[] = [];
  let x = 20, v = 0, I = 0, prev = 0;
  for (let t = 0; t <= 360; t++) {
    const e = target(t) - x;
    I += e * 0.02;
    const d = e - prev;
    prev = e;
    const u = 0.06 * e + 0.004 * I + 0.25 * d;
    v = v * 0.86 + u;
    x += v;
    sim.push(x);
  }
  const now = Math.min(360, f);
  const X0 = 220, X1 = 1180, Y0 = 820, Hh = 480;
  const xs = (t: number) => X0 + (t / 360) * (X1 - X0);
  const ys = (a: number) => Y0 - (a / 100) * Hh;
  const pts = sim.slice(0, now + 1).map((a, t) => `${xs(t)},${ys(a)}`).join(' ');
  const tg = Array.from({length: now + 1}).map((_, t) => `${xs(t)},${ys(target(t))}`).join(' ');
  const ang = sim[now];
  return (
    <AbsoluteFill>
      <Title k="03 · TESKARI ALOQA" t="Xatoni o'lchab, tuzatish" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#3a4a6a" strokeWidth="3" />
        <line x1={X0} y1={Y0} x2={X0} y2={Y0 - Hh} stroke="#3a4a6a" strokeWidth="3" />
        <polyline points={tg} fill="none" stroke={OR} strokeWidth="4" strokeDasharray="10 8" />
        <polyline points={pts} fill="none" stroke={C} strokeWidth="5" />
        <text x={X0 + 10} y={Y0 - Hh - 14} fontFamily={MONO} fontSize="22" fill={MU}>burchak, °</text>
        <text x="1290" y="330" fontFamily={MONO} fontSize="24" fill={OR}>- - kerakli burchak</text>
        <text x="1290" y="370" fontFamily={MONO} fontSize="24" fill={C}>—  enkoder o'lchagan</text>
        <g transform={`translate(1540 660)`}>
          <circle r="120" fill="#0d1526" stroke="#3a4a6a" strokeWidth="3" />
          <line x1="0" y1="0" x2={110 * Math.cos(rad(target(now)))} y2={-110 * Math.sin(rad(target(now)))} stroke={OR} strokeWidth="4" strokeDasharray="8 6" />
          <line x1="0" y1="0" x2={110 * Math.cos(rad(ang))} y2={-110 * Math.sin(rad(ang))} stroke={C} strokeWidth="10" strokeLinecap="round" />
          <circle r="16" fill={C} />
        </g>
        <text x="1540" y="490" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="40" fill={TX}>xato: {Math.round(target(now) - ang)}°</text>
      </svg>
      <Caps items={[[10, "Kontroller kerakli burchakni enkoder o'lchagan haqiqiy burchak bilan solishtiradi."], [130, "Farqqa qarab motor toki to'g'rilanadi — bu PID regulyator."], [240, "Bu hisob sekundiga 1 000–8 000 marta qilinadi, shuning uchun harakat silliq va aniq."]]} />
    </AbsoluteFill>
  );
};

/* 4. Teskari kinematika */
const Kinematics: React.FC = () => {
  const f = useCurrentFrame();
  const bx = 760, by = 720, l1 = 240, l2 = 200;
  const tx = 960 + 230 * Math.cos(f / 50), ty = 470 + 110 * Math.sin(f / 35);
  const [a1, a2] = ik(bx, by, l1, l2, tx, ty, true);
  const [b1, b2] = ik(bx, by, l1, l2, tx, ty, false);
  const two = interpolate(f, [170, 200], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="04 · KINEMATIKA" t="Nuqtadan burchaklarga" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <circle cx={bx} cy={by} r={l1 + l2} fill="none" stroke="#3a4a6a" strokeWidth="2" strokeDasharray="6 10" />
        <Arm bx={bx} by={by} l1={l1} l2={l2} a1={b1} a2={b2} c={OR} op={two * 0.6} />
        <Arm bx={bx} by={by} l1={l1} l2={l2} a1={a1} a2={a2} />
        <circle cx={tx} cy={ty} r="18" fill="none" stroke={L} strokeWidth="4" />
        <line x1={tx - 28} y1={ty} x2={tx + 28} y2={ty} stroke={L} strokeWidth="3" />
        <line x1={tx} y1={ty - 28} x2={tx} y2={ty + 28} stroke={L} strokeWidth="3" />
      </svg>
      <div style={{position: 'absolute', left: 1340, top: 330, fontFamily: MONO, color: TX}}>
        <div style={{fontSize: 26, color: MU}}>maqsad nuqta</div>
        <div style={{fontSize: 34, color: L}}>x={Math.round(tx - bx)} y={Math.round(by - ty)}</div>
        <div style={{fontSize: 26, color: MU, marginTop: 30}}>bo'g'in burchaklari</div>
        <div style={{fontSize: 34, color: C}}>θ₁={Math.round(a1)}° θ₂={Math.round(a2)}°</div>
        <div style={{fontSize: 34, color: OR, opacity: two}}>yoki θ₁={Math.round(b1)}° θ₂={Math.round(b2)}°</div>
      </div>
      <Caps items={[[10, "To'g'ri kinematika: bo'g'in burchaklaridan qo'l uchi joyini hisoblash."], [120, "Teskari kinematika: kerakli nuqta uchun burchaklarni topish — bu qiyinroq."], [210, "Ko'pincha bir nechta yechim bor (tirsak yuqorida yoki pastda), ba'zan esa umuman yo'q."]]} />
    </AbsoluteFill>
  );
};

/* 5. SLAM */
const Slam: React.FC = () => {
  const f = useCurrentFrame();
  const walls: [number, number, number, number][] = [[200, 280, 1300, 280], [1300, 280, 1300, 840], [1300, 840, 200, 840], [200, 840, 200, 280], [520, 280, 520, 600], [860, 520, 860, 840], [1000, 420, 1300, 420]];
  const path: [number, number][] = [[300, 760], [300, 400], [700, 400], [700, 700], [1100, 700], [1150, 560]];
  const t = interpolate(f, [20, 330], [0, 1], clamp);
  const segs = path.length - 1, k = Math.min(segs - 1e-6, t * segs), i = Math.floor(k), u = k - i;
  const rx = path[i][0] + (path[i + 1][0] - path[i][0]) * u, ry = path[i][1] + (path[i + 1][1] - path[i][1]) * u;
  const hit = (ox: number, oy: number, a: number) => {
    let best = 500;
    const dx = Math.cos(a), dy = Math.sin(a);
    for (const [x1, y1, x2, y2] of walls) {
      const ex = x2 - x1, ey = y2 - y1;
      const den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-9) continue;
      const s = ((x1 - ox) * ey - (y1 - oy) * ex) / den;
      const w = ((x1 - ox) * dy - (y1 - oy) * dx) / den;
      if (s > 0 && w >= 0 && w <= 1 && s < best) best = s;
    }
    return best;
  };
  const pts: string[] = [];
  for (let s = 0; s <= Math.floor(t * 120); s++) {
    const q = s / 120, kk = Math.min(segs - 1e-6, q * segs), ii = Math.floor(kk), uu = kk - ii;
    const ox = path[ii][0] + (path[ii + 1][0] - path[ii][0]) * uu, oy = path[ii][1] + (path[ii + 1][1] - path[ii][1]) * uu;
    for (let r = 0; r < 24; r++) {
      const a = (r / 24) * Math.PI * 2 + s * 0.13;
      const d = hit(ox, oy, a);
      if (d < 260) pts.push(`${(ox + d * Math.cos(a)).toFixed(0)},${(oy + d * Math.sin(a)).toFixed(0)}`);
    }
  }
  const sweep = f / 4;
  return (
    <AbsoluteFill>
      <Title k="05 · MOBIL ROBOT" t="Xarita chizib, yo'l topish" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {walls.map(([x1, y1, x2, y2], j) => <line key={j} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1b2a44" strokeWidth="6" />)}
        {pts.map((p, j) => { const [x, y] = p.split(',').map(Number); return <circle key={j} cx={x} cy={y} r="3" fill={C} opacity=".8" />; })}
        <polyline points={path.map((p) => p.join(',')).join(' ')} fill="none" stroke={L} strokeWidth="3" strokeDasharray="8 10" opacity=".6" />
        {Array.from({length: 12}).map((_, r) => {
          const a = (r / 12) * Math.PI * 2 + sweep;
          const d = Math.min(260, hit(rx, ry, a));
          return <line key={r} x1={rx} y1={ry} x2={rx + d * Math.cos(a)} y2={ry + d * Math.sin(a)} stroke={M} strokeOpacity=".35" strokeWidth="2" />;
        })}
        <circle cx={rx} cy={ry} r="28" fill="#1a2b52" stroke={M} strokeWidth="4" />
        <circle cx={rx} cy={ry} r="8" fill={M} />
        <circle cx="1150" cy="560" r="18" fill="none" stroke={L} strokeWidth="4" />
      </svg>
      <div style={{position: 'absolute', left: 1400, top: 340, fontFamily: H, color: TX}}>
        <div style={{fontWeight: 900, fontSize: 40, color: M}}>lidar</div>
        <div style={{fontSize: 26, color: MU, marginBottom: 26}}>soniyasiga yuz minglab nuqta</div>
        <div style={{fontWeight: 900, fontSize: 40, color: C}}>SLAM</div>
        <div style={{fontSize: 26, color: MU, marginBottom: 26}}>xarita + o'z joyini topish</div>
        <div style={{fontWeight: 900, fontSize: 40, color: L}}>yo'l rejalash</div>
        <div style={{fontSize: 26, color: MU}}>to'siqlarni aylanib o'tish</div>
      </div>
      <Caps items={[[10, "Omborda yuradigan robot lidar va kameralar bilan atrofni o'lchaydi."], [130, "Yurgan sari xarita quradi va undagi o'z joyini aniqlaydi — bu SLAM."], [240, "Algoritm to'siqlarni aylanib o'tuvchi eng qisqa yo'lni topadi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Kobot va AI */
const Cobot: React.FC = () => {
  const f = useCurrentFrame();
  const bx = 600, by = 760, l1 = 240, l2 = 200;
  const hand = interpolate(f, [60, 120], [1300, 920], {...clamp, easing: Easing.out(Easing.cubic)});
  const stop = f > 118;
  const sw = stop ? 118 : f;
  const a1 = 60 - 30 * Math.sin(sw / 20), a2 = -50 + 20 * Math.cos(sw / 25);
  return (
    <AbsoluteFill>
      <Title k="06 · KOBOT VA AI" t="Odam bilan yonma-yon" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="300" y="800" width="900" height="10" fill="#3a4a6a" />
        <Arm bx={bx} by={by} l1={l1} l2={l2} a1={a1} a2={a2} c={stop ? OR : C} />
        <g transform={`translate(${hand} 470)`}>
          <path d="M 0 0 h 160 a 30 30 0 0 1 0 60 h -160 Z" fill="#2a3550" stroke={TX} strokeWidth="3" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-46} y={i * 15 - 2} width="50" height="12" rx="6" fill="#2a3550" stroke={TX} strokeWidth="2" />)}
        </g>
        {stop && (
          <g>
            <circle cx="880" cy="500" r={40 + (f % 20)} fill="none" stroke={OR} strokeWidth="4" opacity={1 - (f % 20) / 20} />
            <text x="880" y="380" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="44" fill={OR}>TO'XTADI</text>
          </g>
        )}
      </svg>
      <div style={{position: 'absolute', left: 1300, top: 600, fontFamily: H, color: TX}}>
        <div style={{opacity: interpolate(f, [200, 230], [0, 1], clamp), fontWeight: 900, fontSize: 36, color: L}}>sim-to-real</div>
        <div style={{opacity: interpolate(f, [200, 230], [0, 1], clamp), fontSize: 26, color: MU}}>simulyatsiyada million urinish</div>
        <div style={{opacity: interpolate(f, [250, 280], [0, 1], clamp), fontWeight: 900, fontSize: 36, color: C, marginTop: 20}}>4 mln+ zavod roboti</div>
      </div>
      <Caps items={[[10, "Kollaborativ robotlar (kobotlar) odamlar bilan bir joyda ishlaydi."], [120, "Kuch sensorlari to'qnashuvni sezadi va robot darhol to'xtaydi."], [220, "Bugun robotlar simulyatsiyada million marta urinib o'rganadi va AI bilan buyruqni tushunadi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="16" t="Robotlar" />;
const O: React.FC = () => <Outro t="Sezish · o'ylash · harakat" />;
const SCENES: Scene[] = [[I, 180], [Loop, 360], [Arm6, 380], [Pid, 370], [Kinematics, 370], [Slam, 380], [Cobot, 370], [O, 210]];
export const ROBOT_TOTAL = total(SCENES);
export const Robotlar: React.FC = () => <Video scenes={SCENES} />;
