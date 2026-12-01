import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e', FL = '#ffd23e';

const Stars: React.FC<{dy?: number}> = ({dy = 0}) => (
  <g fill={TX}>
    {Array.from({length: 60}).map((_, i) => <circle key={i} cx={(i * 337) % 1920} cy={(((i * 173) % 1080) + dy) % 1080} r={1 + (i % 3) * 0.7} opacity=".45" />)}
  </g>
);

const Flame: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => {
  const k = 1 + 0.15 * Math.sin(f * 1.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * k})`}>
      <path d="M -26 0 Q 0 200 26 0 Z" fill={OR} opacity=".85" style={{filter: `drop-shadow(0 0 24px ${OR})`}} />
      <path d="M -16 0 Q 0 130 16 0 Z" fill={FL} />
      <path d="M -8 0 Q 0 70 8 0 Z" fill="#fff" />
    </g>
  );
};

/* rocket drawn with base (nozzle exit) at 0,0 pointing up */
const Rocket: React.FC<{s?: number; stage2Only?: boolean; c1?: string}> = ({s = 1, stage2Only, c1 = C}) => (
  <g transform={`scale(${s})`}>
    {!stage2Only && (
      <g>
        <rect x="-40" y="-330" width="80" height="310" fill="#0d1526" stroke={c1} strokeWidth="4" />
        <path d="M -40 -90 L -75 -10 H -40 Z M 40 -90 L 75 -10 H 40 Z" fill={`${M}33`} stroke={M} strokeWidth="3" />
        <path d="M -22 -20 L -28 0 H 28 L 22 -20 Z" fill="#1a2b52" stroke={c1} strokeWidth="3" />
      </g>
    )}
    <g transform={stage2Only ? 'translate(0 330)' : ''}>
      <rect x="-40" y="-480" width="80" height="150" fill="#0d1526" stroke={L} strokeWidth="4" />
      <path d="M -40 -480 Q -40 -560 0 -600 Q 40 -560 40 -480 Z" fill={`${C}22`} stroke={C} strokeWidth="4" />
      {stage2Only && <path d="M -16 -330 L -20 -316 H 20 L 16 -330 Z" fill="#1a2b52" stroke={L} strokeWidth="3" />}
    </g>
  </g>
);

const Arrow: React.FC<{x: number; y1: number; y2: number; c: string}> = ({x, y1, y2, c}) => {
  const d = y2 > y1 ? 1 : -1;
  return (
    <g style={{filter: `drop-shadow(0 0 10px ${c})`}}>
      <line x1={x} y1={y1} x2={x} y2={y2 - d * 20} stroke={c} strokeWidth="10" strokeLinecap="round" />
      <polygon points={`${x},${y2} ${x - 18},${y2 - d * 30} ${x + 18},${y2 - d * 30}`} fill={c} />
    </g>
  );
};

/* 1. Nyuton 3-qonuni */
const Newton: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [120, 360], [0, 120], {...clamp, easing: Easing.in(Easing.quad)});
  const a1 = interpolate(f, [40, 80], [0, 1], clamp);
  const a2 = interpolate(f, [80, 120], [0, 1], clamp);
  const bx = interpolate(f, [30, 360], [1500, 1260], clamp);
  return (
    <AbsoluteFill>
      <Title k="01 · NYUTON 3-QONUNI" t="Gazni pastga — o'zi yuqoriga" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="0" y="840" width="1920" height="6" fill="#1b2a44" />
        {Array.from({length: 8}).map((_, i) => {
          const t = ((f + i * 9) % 70) / 70;
          return <circle key={i} cx={760 + (i - 3.5) * 30 + t * (i - 3.5) * 40} cy={820 - up * 0 + t * 30} r={20 + t * 30} fill="#8a97b3" opacity={(1 - t) * 0.35} />;
        })}
        <g transform={`translate(760 ${800 - up})`}>
          <Flame x={0} y={0} f={f} s={0.8} />
          <Rocket s={0.6} />
        </g>
        <g opacity={a1}><Arrow x={560} y1={600 - up} y2={360 - up * 0.5} c={L} /><text x={540} y={340 - up * 0.5} textAnchor="end" fontFamily={H} fontWeight="800" fontSize="34" fill={L}>raketa yuqoriga</text></g>
        <g opacity={a2}><Arrow x={900} y1={700} y2={830} c={OR} /><text x={930} y={790} fontFamily={H} fontWeight="800" fontSize="34" fill={OR}>gaz pastga</text></g>
        {/* shar */}
        <g opacity={interpolate(f, [200, 230], [0, 1], clamp)}>
          <text x="1400" y="360" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>havo shari ham xuddi shunday</text>
          <ellipse cx={bx} cy="540" rx="90" ry="70" fill={`${M}55`} stroke={M} strokeWidth="4" />
          <path d={`M ${bx + 90} 540 l 20 -12 v 24 Z`} fill={M} />
          {Array.from({length: 4}).map((_, i) => <line key={i} x1={bx + 120 + i * 30} y1={530 + i * 6} x2={bx + 150 + i * 30} y2={530 + i * 6} stroke={MU} strokeWidth="3" opacity=".6" />)}
        </g>
      </svg>
      <Caps items={[[10, "Raketa gazni pastga juda katta tezlikda otadi."], [120, "Nyutonning 3-qonuni: ta'sir = aks ta'sir. Gaz pastga ketsa, raketa yuqoriga ketadi."], [240, "Havo kerak emas — shuning uchun raketa kosmosda ham ishlaydi."]]} />
    </AbsoluteFill>
  );
};

/* 2. Dvigatel */
const Engine: React.FC = () => {
  const f = useCurrentFrame();
  const show = (s: number) => interpolate(f, [s, s + 25], [0, 1], clamp);
  const X = 360;
  return (
    <AbsoluteFill>
      <Title k="02 · DVIGATEL" t="Yoqilg'i + oksidlovchi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {/* baklar */}
        <rect x={X} y="290" width="260" height="200" rx="30" fill={`${OR}22`} stroke={OR} strokeWidth="4" />
        <text x={X + 130} y="380" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="34" fill={OR}>kerosin</text>
        <rect x={X} y="530" width="260" height="200" rx="30" fill={`${C}22`} stroke={C} strokeWidth="4" />
        <text x={X + 130} y="620" textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="34" fill={C}>suyuq O₂</text>
        <text x={X + 130} y="660" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>−183 °C</text>
        {/* quvurlar */}
        <path d={`M ${X + 260} 390 H 760 V 520 H 860`} fill="none" stroke={OR} strokeWidth="8" />
        <path d={`M ${X + 260} 630 H 760 V 560 H 860`} fill="none" stroke={C} strokeWidth="8" />
        {Array.from({length: 5}).map((_, i) => {
          const t = ((f * 3 + i * 40) % 200) / 200;
          return <g key={i}><circle cx={X + 260 + t * 240} cy={390} r="7" fill={OR} /><circle cx={X + 260 + t * 240} cy={630} r="7" fill={C} /></g>;
        })}
        <g opacity={show(60)}>
          <circle cx="760" cy="455" r="26" fill="#0d1526" stroke={TX} strokeWidth="3" />
          <line x1="760" y1="455" x2={760 + 20 * Math.cos(f / 3)} y2={455 + 20 * Math.sin(f / 3)} stroke={TX} strokeWidth="4" />
          <text x="722" y="462" textAnchor="end" fontFamily={MONO} fontSize="22" fill={MU}>nasos</text>
        </g>
        {/* kamera + soplo */}
        <path d="M 860 470 H 1100 Q 1160 470 1180 520 Q 1160 540 1180 560 Q 1160 610 1100 610 H 860 Z" fill={`${OR}22`} stroke={OR} strokeWidth="5" />
        <path d="M 1180 520 L 1500 400 M 1180 560 L 1500 680" stroke={TX} strokeWidth="6" fill="none" />
        {Array.from({length: 6}).map((_, i) => <circle key={i} cx={920 + i * 36} cy={540 + 14 * Math.sin(f / 3 + i)} r={14 + 5 * Math.sin(f / 2 + i)} fill={i % 2 ? OR : FL} opacity=".85" style={{filter: `drop-shadow(0 0 12px ${OR})`}} />)}
        {Array.from({length: 14}).map((_, i) => {
          const t = ((f * 2 + i * 14) % 100) / 100;
          const x = 1180 + t * 600;
          const spread = Math.min(1, t * 1.9) * 130;
          return <circle key={i} cx={x} cy={540 + (i % 3 - 1) * spread} r="7" fill={FL} opacity={1 - t * 0.6} />;
        })}
        <g opacity={show(130)}>
          <text x="980" y="455" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="40" fill={OR}>~3 000 °C</text>
          <text x="980" y="650" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>yonish kamerasi</text>
        </g>
        <g opacity={show(220)}>
          <text x="1340" y="370" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={TX}>Laval soplosi</text>
          <text x="1660" y="790" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="44" fill={FL}>3–4,5 km/s</text>
          <text x="1660" y="830" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>gaz chiqish tezligi</text>
        </g>
      </svg>
      <Caps items={[[10, "Kosmosda havo yo'q, shuning uchun raketa o'z kislorodini ham olib yuradi."], [120, "Nasoslar yoqilg'i va suyuq kislorodni yonish kamerasiga haydaydi: ~3 000 °C."], [230, "Toraygan-kengaygan soplo gazni tovushdan bir necha barobar tez otadi."]]} />
    </AbsoluteFill>
  );
};

/* 3. Bosqichlar */
const Stages: React.FC = () => {
  const f = useCurrentFrame();
  const sep = 170;
  const rise = interpolate(f, [0, 380], [0, 160], clamp);
  const s1y = f < sep ? 0 : (f - sep) ** 2 * 0.02 + (f - sep) * 1.2;
  const s1r = f < sep ? 0 : (f - sep) * 0.25;
  const s2y = f < sep ? 0 : -Math.min(50, (f - sep) * 0.5);
  const fuel1 = interpolate(f, [0, sep], [100, 0], clamp);
  const fuel2 = interpolate(f, [sep + 20, 380], [100, 40], clamp);
  const cx = 760, base = 880 - rise;
  return (
    <AbsoluteFill>
      <Title k="03 · BOSQICHLAR" t="Bo'sh bakni tashla — yengillash" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <Stars dy={f < sep ? f * 2 : sep * 2 + (f - sep) * 6} />
        <g transform={`translate(${cx} ${base + s1y}) rotate(${s1r})`}>
          {f < sep && <Flame x={0} y={0} f={f} s={0.75} />}
          <g transform="scale(0.65)">
            <rect x="-40" y="-330" width="80" height="310" fill="#0d1526" stroke={C} strokeWidth="4" />
            <rect x="-34" y={-324 + 298 * (1 - fuel1 / 100)} width="68" height={298 * (fuel1 / 100)} fill={`${OR}55`} />
            <path d="M -40 -90 L -75 -10 H -40 Z M 40 -90 L 75 -10 H 40 Z" fill={`${M}33`} stroke={M} strokeWidth="3" />
          </g>
        </g>
        <g transform={`translate(${cx} ${base + s2y - 214.5})`}>
          {f > sep + 20 && <Flame x={0} y={0} f={f} s={0.6} />}
          <g transform="scale(0.65) translate(0 330)">
            <rect x="-40" y="-480" width="80" height="150" fill="#0d1526" stroke={L} strokeWidth="4" />
            <rect x="-34" y={-474 + 138 * (1 - fuel2 / 100)} width="68" height={138 * (fuel2 / 100)} fill={`${OR}55`} />
            <path d="M -40 -480 Q -40 -560 0 -600 Q 40 -560 40 -480 Z" fill={`${C}22`} stroke={C} strokeWidth="4" />
          </g>
        </g>
        <g opacity={interpolate(f, [sep, sep + 20], [0, 1], clamp) * interpolate(f, [sep + 80, sep + 110], [1, 0], clamp)}>
          <text x={cx + 140} y="560" fontFamily={H} fontWeight="900" fontSize="44" fill={M}>Ajralish!</text>
        </g>
        {/* massa */}
        <g transform="translate(1260 300)">
          <text x="0" y="0" fontFamily={MONO} fontSize="26" fill={MU}>uchishdagi massa</text>
          <rect x="0" y="30" width="520" height="70" rx="12" fill={`${OR}55`} stroke={OR} strokeWidth="3" />
          <rect x="468" y="30" width="52" height="70" rx="12" fill={`${C}55`} stroke={C} strokeWidth="3" />
          <text x="20" y="77" fontFamily={H} fontWeight="900" fontSize="34" fill={TX}>~90% yoqilg'i</text>
          <text x="494" y="140" textAnchor="middle" fontFamily={MONO} fontSize="22" fill={C}>10%</text>
          <text x="0" y="230" fontFamily={MONO} fontSize="26" fill={MU}>1-bosqich yoqilg'isi</text>
          <rect x="0" y="250" width="520" height="30" rx="8" fill="#0d1526" stroke="#1b2a44" strokeWidth="2" />
          <rect x="0" y="250" width={5.2 * fuel1} height="30" rx="8" fill={OR} />
          <text x="0" y="340" fontFamily={MONO} fontSize="26" fill={MU}>2-bosqich yoqilg'isi</text>
          <rect x="0" y="360" width="520" height="30" rx="8" fill="#0d1526" stroke="#1b2a44" strokeWidth="2" />
          <rect x="0" y="360" width={5.2 * fuel2} height="30" rx="8" fill={L} />
        </g>
      </svg>
      <Caps items={[[10, "Raketa massasining ~90% i yoqilg'i va oksidlovchi."], [150, "Birinchi bosqich bo'shagach, u tashlab yuboriladi."], [250, "Qolgan yengil qism ikkinchi dvigatel bilan yanada tezlashadi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Siolkovskiy */
const Tsiolkovsky: React.FC = () => {
  const f = useCurrentFrame();
  const R = interpolate(f, [40, 280], [1, 20], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const dv = (r: number) => 3.3 * Math.log(r);
  const X0 = 260, X1 = 1160, Y0 = 800, Hh = 480;
  const xs = (r: number) => X0 + ((r - 1) / 19) * (X1 - X0);
  const ys = (v: number) => Y0 - (v / 11) * Hh;
  const pts = Array.from({length: 96}).map((_, i) => 1 + (i / 95) * (R - 1)).map((r) => `${xs(r)},${ys(dv(r))}`).join(' ');
  return (
    <AbsoluteFill>
      <Title k="04 · SIOLKOVSKIY" t="Δv = vₑ · ln(m₀ / m₁)" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#3a4a6a" strokeWidth="3" />
        <line x1={X0} y1={Y0} x2={X0} y2={Y0 - Hh} stroke="#3a4a6a" strokeWidth="3" />
        {[1, 5, 10, 15, 20].map((r) => <text key={r} x={xs(r)} y={Y0 + 36} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>{r}</text>)}
        <text x={(X0 + X1) / 2} y={Y0 + 70} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>massa nisbati m₀/m₁</text>
        {[0, 4, 8].map((v) => <text key={v} x={X0 - 16} y={ys(v) + 8} textAnchor="end" fontFamily={MONO} fontSize="22" fill={MU}>{v}</text>)}
        <line x1={X0} y1={ys(9.4)} x2={X1} y2={ys(9.4)} stroke={M} strokeWidth="3" strokeDasharray="10 8" />
        <text x={X0 + 20} y={ys(9.4) - 14} textAnchor="start" fontFamily={MONO} fontSize="22" fill={M}>orbitaga kerak: ~9,4 km/s</text>
        <polyline points={pts} fill="none" stroke={C} strokeWidth="6" />
        <circle cx={xs(R)} cy={ys(dv(R))} r="12" fill={C} />
        {R >= 10 && <g><line x1={xs(10)} y1={Y0} x2={xs(10)} y2={ys(dv(10))} stroke={L} strokeDasharray="6 6" strokeWidth="2" /><circle cx={xs(10)} cy={ys(dv(10))} r="10" fill={L} /></g>}
      </svg>
      <div style={{position: 'absolute', left: 1300, top: 330, width: 520, fontFamily: H, color: TX}}>
        <div style={{fontFamily: MONO, fontSize: 24, color: MU}}>vₑ = 3,3 km/s</div>
        <div style={{fontSize: 30, color: MU, marginTop: 30}}>massa nisbati</div>
        <div style={{fontWeight: 900, fontSize: 64}}>{R.toFixed(1).replace('.', ',')}</div>
        <div style={{fontSize: 30, color: MU, marginTop: 20}}>tezlik ortishi Δv</div>
        <div style={{fontWeight: 900, fontSize: 72, color: dv(R) >= 9.4 ? L : C}}>{dv(R).toFixed(1).replace('.', ',')} km/s</div>
      </div>
      <Caps items={[[10, "Raketa qancha tezlashishini Siolkovskiy tenglamasi aytadi."], [130, "Massa nisbati 10 bo'lsa ham Δv ≈ 7,6 km/s — orbitaga yetmaydi."], [250, "Logarifm sababli yoqilg'i qo'shish kam foyda beradi. Yechim — bosqichlash."]]} />
    </AbsoluteFill>
  );
};

/* 5. Orbita */
const Orbit: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 760, cy = 560, R = 230;
  const shots = [
    {s: 20, v: 0.45, c: MU},
    {s: 80, v: 0.7, c: OR},
    {s: 140, v: 0.9, c: M},
    {s: 200, v: 1, c: L},
  ];
  const traj = (v: number, n: number) => {
    const r0 = R + 40, vc = 4, GM = vc * vc * r0;
    let x = 0, y = -r0, vx = v * vc, vy = 0;
    const pts: string[] = [];
    for (let i = 0; i < n; i++) {
      const r = Math.hypot(x, y);
      if (r < R) break;
      const g = GM / (r * r);
      vx += (-x / r) * g;
      vy += (-y / r) * g;
      x += vx;
      y += vy;
      pts.push(`${(cx + x).toFixed(1)},${(cy + y).toFixed(1)}`);
    }
    return pts;
  };
  return (
    <AbsoluteFill>
      <Title k="05 · ORBITA" t="Doim yiqilib, lekin tushmay" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <Stars />
        <circle cx={cx} cy={cy} r={R} fill="#0d2a4a" stroke={C} strokeWidth="4" />
        <path d={`M ${cx - 120} ${cy - 120} q 60 30 120 -10 q 40 60 100 40`} fill="none" stroke={L} strokeOpacity=".5" strokeWidth="6" />
        <rect x={cx - 8} y={cy - R - 50} width="16" height="40" fill={TX} />
        {shots.map((sh) => {
          const n = Math.max(0, Math.floor((f - sh.s) * 4));
          const pts = traj(sh.v, Math.min(n, sh.v === 1 ? 2000 : 600));
          if (!pts.length) return null;
          const last = pts[pts.length - 1].split(',');
          return (
            <g key={sh.s}>
              <polyline points={pts.join(' ')} fill="none" stroke={sh.c} strokeWidth="4" />
              <circle cx={last[0]} cy={last[1]} r="9" fill={sh.c} />
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 1240, top: 330, fontFamily: H, color: TX}}>
        {shots.map((sh, i) => (
          <div key={i} style={{opacity: interpolate(f, [sh.s, sh.s + 20], [0, 1], clamp), fontSize: 34, fontWeight: 800, color: sh.c, marginBottom: 22}}>
            {sh.v === 1 ? '7,8 km/s → orbita' : `${(sh.v * 7.8).toFixed(1).replace('.', ',')} km/s → qaytib tushadi`}
          </div>
        ))}
        <div style={{opacity: interpolate(f, [270, 300], [0, 1], clamp), fontSize: 28, color: MU, marginTop: 20}}>≈ 28 000 km/soat</div>
      </div>
      <Caps items={[[10, "Narsani yonga otsangiz, u egri chiziq bo'ylab Yerga tushadi."], [130, "Tezlik oshgani sari u uzoqroqqa tushadi."], [240, "~7,8 km/s da Yer yuzasi egilib «qochib» ulguradi — bu orbita, vaznsizlik shundan."]]} />
    </AbsoluteFill>
  );
};

/* 6. Qayta qo'nish */
const Landing: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [20, 330], [0, 1], clamp);
  const y = interpolate(t, [0, 0.55, 1], [280, 600, 820], {easing: Easing.out(Easing.quad)});
  const rot = interpolate(t, [0, 0.25], [180, 0], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const burn = (t > 0.18 && t < 0.3) || t > 0.6;
  const v = Math.round(interpolate(t, [0, 0.6, 1], [2100, 900, 0], clamp));
  const legs = interpolate(t, [0.85, 0.95], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Title k="06 · QAYTA ISHLATISH" t="Birinchi bosqich orqaga qo'nadi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <Stars />
        <rect x="560" y="826" width="400" height="16" rx="6" fill="#1b2a44" stroke={MU} strokeWidth="2" />
        <text x="760" y="870" textAnchor="middle" fontFamily={MONO} fontSize="20" fill={MU}>qo'nish maydoni</text>
        <g transform={`translate(760 ${y}) rotate(${rot})`}>
          {burn && <Flame x={0} y={0} f={f} s={0.7} />}
          <g transform="scale(0.6)">
            <rect x="-40" y="-330" width="80" height="310" fill="#0d1526" stroke={C} strokeWidth="4" />
            <path d="M -22 -20 L -28 0 H 28 L 22 -20 Z" fill="#1a2b52" stroke={C} strokeWidth="3" />
            <g stroke={TX} strokeWidth="5">
              <line x1="-40" y1="-300" x2={-40 - 30 * Math.min(1, t * 4)} y2="-300" />
              <line x1="40" y1="-300" x2={40 + 30 * Math.min(1, t * 4)} y2="-300" />
              <line x1="-40" y1="-60" x2={-40 - 70 * legs} y2={-60 + 70 * legs} />
              <line x1="40" y1="-60" x2={40 + 70 * legs} y2={-60 + 70 * legs} />
            </g>
          </g>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 1240, top: 330, fontFamily: H, color: TX}}>
        <div style={{fontSize: 30, color: MU}}>tezlik</div>
        <div style={{fontWeight: 900, fontSize: 80, color: v === 0 ? L : C}}>{v} km/soat</div>
        <div style={{fontFamily: MONO, fontSize: 26, color: burn ? OR : MU, marginTop: 20}}>{burn ? 'dvigatel yoqildi' : 'erkin tushish'}</div>
        <div style={{fontSize: 34, fontWeight: 800, color: L, marginTop: 30, opacity: interpolate(t, [0.96, 1], [0, 1], clamp)}}>Qo'ndi ✓</div>
      </div>
      <Caps items={[[10, "Ajralgandan keyin birinchi bosqich orqaga buriladi va dvigatelini qayta yoqadi."], [130, "Panjarasimon qanotlar uni boshqaradi, oxirgi yonishda tezlik aynan yerda nolga tushadi."], [250, "Qayta ishlatish kosmosga chiqish narxini bir necha baravar arzonlashtirdi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="10" t="Raketa" />;
const O: React.FC = () => <Outro t="Ta'sir · aks ta'sir · orbita" />;
const SCENES: Scene[] = [[I, 180], [Newton, 370], [Engine, 380], [Stages, 380], [Tsiolkovsky, 370], [Orbit, 380], [Landing, 380], [O, 210]];
export const RAKETA_TOTAL = total(SCENES);
export const Raketa: React.FC = () => <Video scenes={SCENES} />;
