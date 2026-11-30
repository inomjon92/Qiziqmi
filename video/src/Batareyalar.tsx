import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const AN = '#9d7bff', KA = '#ffb03e';

/* Hujayra sxemasi: anod | elektrolit+separator | katod, tashqi zanjir */
const Cell: React.FC<{dir: 1 | -1; t: number; lamp?: boolean; charger?: boolean}> = ({dir, t, lamp, charger}) => {
  const X = 460, Y = 480, W = 1000, Hh = 320;
  const sepX = X + W / 2;
  const ions = Array.from({length: 12}).map((_, i) => {
    const ph = ((t * 0.006 * dir + i / 12) % 1 + 1) % 1;
    const x = X + 140 + ph * (W - 280);
    const y = Y + 50 + ((i * 53) % (Hh - 100));
    return <g key={i}><circle cx={x} cy={y} r="16" fill={L} opacity=".9" /><text x={x} y={y + 6} textAnchor="middle" fontFamily={MONO} fontSize="15" fill="#05070d" fontWeight="700">Li⁺</text></g>;
  });
  const path = `M ${X + 60} ${Y} V ${Y - 140} H ${X + W - 60} V ${Y}`;
  const len = 140 * 2 + (W - 120);
  const el = Array.from({length: 10}).map((_, i) => {
    let d = ((t * 4 * dir + (i * len) / 10) % len + len) % len;
    let x, y;
    if (d < 140) { x = X + 60; y = Y - d; } else if (d < 140 + W - 120) { x = X + 60 + (d - 140); y = Y - 140; } else { x = X + W - 60; y = Y - 140 + (d - 140 - (W - 120)); }
    return <circle key={i} cx={x} cy={y} r="9" fill={C} style={{filter: `drop-shadow(0 0 8px ${C})`}} />;
  });
  return (
    <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
      <path d={path} fill="none" stroke="#3a4a6a" strokeWidth="8" />
      {el}
      {lamp && <g><circle cx={X + W / 2} cy={Y - 140} r="40" fill="#ffe27a" style={{filter: 'drop-shadow(0 0 30px #ffe27a)'}} /><text x={X + W / 2} y={Y - 200} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={MU}>telefon / lampa</text></g>}
      {charger && <g><rect x={X + W / 2 - 120} y={Y - 175} width="240" height="70" rx="12" fill="#0d1526" stroke={M} strokeWidth="4" /><text x={X + W / 2} y={Y - 130} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="28" fill={M}>zaryadlovchi</text></g>}
      <rect x={X} y={Y} width={W} height={Hh} rx="20" fill="#0a1120" stroke="#3a4a6a" strokeWidth="4" />
      <rect x={X} y={Y} width="130" height={Hh} rx="20" fill={`${AN}44`} stroke={AN} strokeWidth="4" />
      <rect x={X + W - 130} y={Y} width="130" height={Hh} rx="20" fill={`${KA}44`} stroke={KA} strokeWidth="4" />
      <line x1={sepX} y1={Y + 10} x2={sepX} y2={Y + Hh - 10} stroke={MU} strokeWidth="4" strokeDasharray="12 10" />
      {ions}
      <text x={X + 65} y={Y + Hh + 50} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="30" fill={AN}>Anod (−)</text>
      <text x={X + 65} y={Y + Hh + 84} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>grafit</text>
      <text x={X + W - 65} y={Y + Hh + 50} textAnchor="middle" fontFamily={H} fontWeight="800" fontSize="30" fill={KA}>Katod (+)</text>
      <text x={X + W - 65} y={Y + Hh + 84} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>metall oksidi</text>
      <text x={sepX} y={Y + Hh + 50} textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="26" fill={TX}>elektrolit + separator</text>
    </svg>
  );
};

/* 1. Tuzilish */
const Parts: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Title k="01 · TUZILISH" t="Batareya ichida nima bor?" />
      <Cell dir={1} t={0} />
      <Caps items={[[10, "Batareya kimyoviy energiyani saqlaydi va uni elektr tokiga aylantiradi."], [120, "Ichida ikki elektrod bor: anod (−) va katod (+). Ular orasida elektrolit."], [230, "Separator — ingichka plyonka: ionlarni o'tkazadi, lekin elektrodlarni tegishtirmaydi."]]} />
      <div style={{opacity: interpolate(f, [0, 1], [1, 1])}} />
    </AbsoluteFill>
  );
};

/* 2. Razryad */
const Discharge: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Title k="02 · ISHLATISH" t="Razryad: ionlar katodga yuguradi" />
      <Cell dir={1} t={f} lamp />
      <Caps items={[[10, "Anoddagi litiy atomlari elektron beradi va Li⁺ ioniga aylanadi."], [120, "Elektronlar tashqi zanjir — telefon platasi orqali oqib, ishni bajaradi."], [240, "Li⁺ ionlari esa elektrolit orqali katodga o'tadi va u yerda elektron bilan qo'shiladi."]]} />
    </AbsoluteFill>
  );
};

/* 3. Zaryad + CC/CV grafigi */
const Charge: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [20, 380], [0, 1], clamp);
  const X0 = 1180, X1 = 1780, Y0 = 820, Y1 = 380;
  const V = (x: number) => (x < 0.6 ? 3.0 + (1.2 * x) / 0.6 : 4.2);
  const I = (x: number) => (x < 0.6 ? 1 : Math.exp(-(x - 0.6) * 6));
  const pts = (fn: (x: number) => number, lo: number, hi: number) => Array.from({length: 60}).map((_, i) => i / 59).filter((x) => x <= p).map((x) => `${X0 + x * (X1 - X0)},${Y0 - ((fn(x) - lo) / (hi - lo)) * (Y0 - Y1)}`).join(' ');
  const soc = Math.round(interpolate(p, [0, 0.6, 1], [0, 80, 100]));
  return (
    <AbsoluteFill>
      <Title k="03 · ZARYADLASH" t="Ionlar orqaga qaytadi" />
      <div style={{position: 'absolute', left: -280, top: 40, transform: 'scale(.72)', transformOrigin: '50% 50%', width: 1920, height: 1080}}>
        <Cell dir={-1} t={f} charger />
      </div>
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#3a4a6a" strokeWidth="3" />
        <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 20} stroke="#3a4a6a" strokeWidth="3" />
        <line x1={X0 + 0.6 * (X1 - X0)} y1={Y1 - 20} x2={X0 + 0.6 * (X1 - X0)} y2={Y0} stroke="#3a4a6a" strokeDasharray="8 8" strokeWidth="2" />
        <polyline points={pts(V, 2.8, 4.3)} fill="none" stroke={M} strokeWidth="5" />
        <polyline points={pts(I, 0, 1.1)} fill="none" stroke={C} strokeWidth="5" />
        <text x={X0 + 10} y={Y1 - 70} fontFamily={MONO} fontSize="24" fill={M}>kuchlanish → 4,2 V</text>
        <text x={X0 + 10} y={Y1 - 38} fontFamily={MONO} fontSize="24" fill={C}>tok</text>
        <text x={X0 + 0.3 * (X1 - X0)} y={Y0 + 36} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>doimiy tok</text>
        <text x={X0 + 0.8 * (X1 - X0)} y={Y0 + 36} textAnchor="middle" fontFamily={MONO} fontSize="22" fill={MU}>doimiy kuchlanish</text>
        <text x={X1} y={Y1 + 60} textAnchor="end" fontFamily={H} fontWeight="800" fontSize="56" fill={L}>{soc}%</text>
      </svg>
      <Caps items={[[10, "Zaryadlovchi elektronlarni teskari tomonga haydaydi — ionlar anodga qaytadi."], [150, "Avval tok doimiy: batareya tez to'ladi. ~80% gacha shu bosqich."], [260, "4,2 V ga yetgach, BMS tokni kamaytiradi. Shuning uchun oxirgi 20% sekin to'ladi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Energiya zichligi */
const DEN: [string, number, string][] = [['Qo\'rg\'oshin-kislota', 35, '#8ea3c4'], ['Nikel-metall gidrid', 80, AN], ['Li-ion (LFP)', 160, C], ['Li-ion (NMC)', 250, L], ['Qattiq jismli (kelajak)', 400, M]];
const Density: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Title k="04 · TURLARI" t="1 kg batareyada qancha energiya?" />
      <div style={{position: 'absolute', left: 200, top: 300, display: 'flex', flexDirection: 'column', gap: 30}}>
        {DEN.map((d, i) => {
          const w = interpolate(f, [20 + i * 30, 70 + i * 30], [0, d[1] * 2.0], {...clamp, easing: Easing.out(Easing.cubic)});
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24}}>
              <div style={{width: 420, textAlign: 'right', fontFamily: H, fontWeight: 700, fontSize: 32, color: TX}}>{d[0]}</div>
              <div style={{width: w, height: 60, borderRadius: 12, background: `${d[2]}33`, border: `3px solid ${d[2]}`, boxShadow: `0 0 30px ${d[2]}55`}} />
              <div style={{fontFamily: MONO, fontSize: 30, color: d[2], opacity: interpolate(f, [60 + i * 30, 80 + i * 30], [0, 1], clamp)}}>{i === 4 ? '~' : ''}{d[1]} Vt·soat/kg</div>
            </div>
          );
        })}
      </div>
      <Caps items={[[10, "Batareya turlari 1 kg massaga qancha energiya sig'dirishi bilan farq qiladi."], [150, "Telefon va elektromobillarda litiy-ion ishlatiladi: u yengil va sig'imli."], [270, "Taqqoslang: benzinda ~12 000 Vt·soat/kg — litiy-iondan qariyb 50 marta ko'p."]]} />
    </AbsoluteFill>
  );
};

/* 5. Paket */
const Pack: React.FC = () => {
  const f = useCurrentFrame();
  const st = f < 120 ? 0 : f < 240 ? 1 : 2;
  const cells = st === 0 ? 1 : st === 1 ? 24 : 24 * 8;
  return (
    <AbsoluteFill>
      <Title k="05 · ELEKTROMOBIL" t="Yacheyka → modul → paket" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, display: 'flex', justifyContent: 'center', gap: 60}}>
        {['Yacheyka', 'Modul', 'Paket + BMS'].map((n, i) => (
          <div key={i} style={{fontFamily: H, fontWeight: 800, fontSize: 36, color: i === st ? C : MU, borderBottom: `4px solid ${i === st ? C : 'transparent'}`, paddingBottom: 8}}>{n}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center'}}>
        {st === 0 && <div style={{width: 120, height: 400, borderRadius: 30, border: `4px solid ${L}`, background: `linear-gradient(180deg, ${L}33, transparent)`, boxShadow: `0 0 40px ${L}55`}} />}
        {st === 1 && <div style={{display: 'grid', gridTemplateColumns: 'repeat(12, 40px)', gap: 8, padding: 20, border: `3px solid ${C}`, borderRadius: 16}}>{Array.from({length: cells}).map((_, i) => <div key={i} style={{width: 40, height: 150, borderRadius: 10, border: `2px solid ${L}`, background: `${L}22`}} />)}</div>}
        {st === 2 && (
          <div style={{position: 'relative', width: 1100, height: 420, borderRadius: 40, border: `3px solid ${C}`, padding: 26, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14}}>
            {Array.from({length: 8}).map((_, i) => <div key={i} style={{borderRadius: 10, border: `2px solid ${L}`, background: `repeating-linear-gradient(90deg, ${L}33 0 10px, transparent 10px 14px)`, opacity: interpolate(f, [240 + i * 6, 260 + i * 6], [0, 1], clamp)}} />)}
            <div style={{position: 'absolute', right: -170, top: 150, width: 140, height: 90, borderRadius: 12, border: `3px solid ${M}`, background: `${M}26`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: M}}>BMS</div>
          </div>
        )}
      </div>
      <Caps items={[[10, "Bitta yacheyka ~3,6 V beradi. Telefonda bitta yacheyka yetarli."], [130, "Elektromobil uchun yacheykalar ketma-ket va parallel ulanib modulga yig'iladi."], [250, "Paket 400–800 V va 50–100 kVt·soat beradi. BMS har yacheykaning harorati va zaryadini kuzatadi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Umr va qayta ishlash */
const Life: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [20, 260], [0, 1], clamp);
  const X0 = 300, X1 = 1100, Y0 = 820, Y1 = 380;
  const curve = (k: number) => Array.from({length: 50}).map((_, i) => i / 49).filter((x) => x <= p).map((x) => `${X0 + x * (X1 - X0)},${Y1 + (1 - Math.exp(-x * k)) * 0.9 * (Y0 - Y1) * 0.45}`).join(' ');
  return (
    <AbsoluteFill>
      <Title k="06 · UMR" t="Batareya qanday «qariydi»?" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#3a4a6a" strokeWidth="3" />
        <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 30} stroke="#3a4a6a" strokeWidth="3" />
        <text x={X0 - 14} y={Y1 + 8} textAnchor="end" fontFamily={MONO} fontSize="24" fill={MU}>100%</text>
        <text x={(X0 + X1) / 2} y={Y0 + 44} textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU}>zaryad sikllari →</text>
        <polyline points={curve(1.6)} fill="none" stroke={M} strokeWidth="5" />
        <polyline points={curve(0.7)} fill="none" stroke={L} strokeWidth="5" />
        <text x={X1 + 20} y={Y1 + 0.9 * (Y0 - Y1) * 0.45 * (1 - Math.exp(-1.6)) + 8} fontFamily={H} fontWeight="700" fontSize="28" fill={M} opacity={p > 0.95 ? 1 : 0}>0–100% doim</text>
        <text x={X1 + 20} y={Y1 + 0.9 * (Y0 - Y1) * 0.45 * (1 - Math.exp(-0.7)) + 8} fontFamily={H} fontWeight="700" fontSize="28" fill={L} opacity={p > 0.95 ? 1 : 0}>20–80% oralig'ida</text>
        <g opacity={interpolate(f, [250, 290], [0, 1], clamp)}>
          <circle cx="1560" cy="600" r="150" fill="none" stroke={C} strokeWidth="8" strokeDasharray={`${0.95 * 942} 942`} transform="rotate(-90 1560 600)" />
          <text x="1560" y="615" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="64" fill={C}>95%</text>
          <text x="1560" y="800" textAnchor="middle" fontFamily={H} fontWeight="700" fontSize="28" fill={TX}>qayta ishlab olinadi</text>
        </g>
      </svg>
      <Caps items={[[10, "Har zaryad siklida elektrodlar ozgina yemiriladi — sig'im asta kamayadi."], [140, "Batareyani 20–80% oralig'ida saqlash va qizdirmaslik uning umrini uzaytiradi."], [260, "Eski batareyadan litiy, nikel va kobaltning 95% gacha qismini qaytarib olish mumkin."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="05" t="Batareya" />;
const O: React.FC = () => <Outro t="Kimyo → ionlar → elektr toki" />;
const SCENES: Scene[] = [[I, 180], [Parts, 330], [Discharge, 360], [Charge, 400], [Density, 380], [Pack, 370], [Life, 380], [O, 210]];
export const BATAREYALAR_TOTAL = total(SCENES);
export const Batareyalar: React.FC = () => <Video scenes={SCENES} />;
