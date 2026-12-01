import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, M, L, TX, MU, H, MONO, clamp, Title, Caps, Intro, Outro, Video, Scene, total} from './ui';

const OR = '#ffb03e';

/* vase profile: half-width at height t (0..1) */
const prof = (t: number) => 110 + 50 * Math.sin(t * Math.PI * 1.3) - 40 * t;

/* 1. Qatlamlarga bo'lish */
const Slice: React.FC = () => {
  const f = useCurrentFrame();
  const n = 15;
  const split = interpolate(f, [60, 140], [0, 1], clamp);
  const steps = ['3D model', 'slaser', 'G-kod', 'printer'];
  return (
    <AbsoluteFill>
      <Title k="01 · QATLAMLAR" t="Buyum tilimlarga bo'linadi" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {Array.from({length: n}, (_, i) => {
          const t = i / (n - 1);
          const w = prof(t);
          const y = 780 - i * 24 - i * split * 6;
          const show = interpolate(f, [i * 2, i * 2 + 15], [0, 1], clamp);
          return <rect key={i} x={560 - w} y={y} width={w * 2} height={22} rx="4" fill={`rgba(62,232,255,${0.12 + t * 0.3})`} stroke={C} strokeWidth="2" opacity={show} />;
        })}
        <text x="560" y="845" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={MU} opacity={split}>qatlam: 0,05–0,3 mm</text>
      </svg>
      <div style={{position: 'absolute', left: 1000, top: 330, fontFamily: H}}>
        {steps.map((s, i) => {
          const o = interpolate(f, [150 + i * 35, 175 + i * 35], [0, 1], clamp);
          return (
            <div key={s} style={{opacity: o, display: 'flex', alignItems: 'center', marginBottom: 22}}>
              <div style={{width: 300, padding: '16px 24px', border: `2px solid ${[C, OR, L, M][i]}`, borderRadius: 12, color: [C, OR, L, M][i], fontWeight: 900, fontSize: 36, background: '#0b1224'}}>{s}</div>
              {i < 3 && <div style={{marginLeft: 20, color: MU, fontSize: 32}}>↓</div>}
            </div>
          );
        })}
      </div>
      <Caps items={[[10, "3D printer buyumni minglab yupqa qatlamlarga bo'lib, pastdan yuqoriga quradi."], [130, "Kompyuterdagi 3D modelni slaser dasturi qatlamlarga ajratadi."], [250, "Natija — G-kod: printer uchun «bu yerga bor, shuncha plastik chiqar» ko'rsatmalari."]]} />
    </AbsoluteFill>
  );
};

/* 2. FDM printer */
const Fdm: React.FC = () => {
  const f = useCurrentFrame();
  const layerT = 40; // frames per layer
  const layer = Math.min(9, Math.floor(f / layerT));
  const u = (f % layerT) / layerT;
  const dir = layer % 2 === 0 ? 1 : -1;
  const lw = 220 - layer * 8;
  const x0 = 640 - lw / 2;
  const hx = dir > 0 ? x0 + u * lw : x0 + lw - u * lw;
  const bedY = 760;
  const ly = bedY - (layer + 1) * 16;
  const hy = ly - 60;
  return (
    <AbsoluteFill>
      <Title k="02 · FDM" t="Eritilgan plastik ip" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x="300" y="290" width="680" height="520" rx="10" fill="none" stroke="#3a4a6a" strokeWidth="4" />
        <line x1="300" y1={hy - 10} x2="980" y2={hy - 10} stroke="#3a4a6a" strokeWidth="10" />
        <circle cx="1080" cy="380" r="55" fill="none" stroke={L} strokeWidth="4" />
        <circle cx="1080" cy="380" r="18" fill={L} opacity=".4" />
        <path d={`M1030 395 Q ${(1030 + hx) / 2} ${hy - 120} ${hx} ${hy - 30}`} stroke={L} strokeWidth="3" fill="none" />
        {Array.from({length: layer}, (_, i) => {
          const w = 220 - i * 8;
          return <rect key={i} x={640 - w / 2} y={bedY - (i + 1) * 16} width={w} height="14" rx="3" fill={`rgba(62,232,255,${0.25 + i * 0.05})`} />;
        })}
        {layer < 10 && <rect x={dir > 0 ? x0 : hx} y={ly} width={dir > 0 ? hx - x0 : x0 + lw - hx} height="14" rx="3" fill={M} />}
        <rect x="420" y={bedY} width="440" height="18" fill="#1a2b52" stroke={OR} strokeWidth="3" />
        <g transform={`translate(${hx},${hy})`}>
          <rect x="-40" y="-40" width="80" height="60" rx="8" fill="#1a2b52" stroke={M} strokeWidth="3" />
          <path d="M-14 20 H14 L6 44 H-6 Z" fill={M} />
        </g>
        <text x="640" y="845" textAnchor="middle" fontFamily={MONO} fontSize="24" fill={OR}>isitiladigan stol</text>
      </svg>
      <div style={{position: 'absolute', left: 1220, top: 470, fontFamily: H, color: TX}}>
        {[['200–260 °C', 'hotend harorati', M], ['0,4 mm', 'soplo teshigi', C], ['X · Y · Z', 'qadamli motorlar', L]].map(([a, b, c], i) => (
          <div key={a} style={{opacity: interpolate(f, [40 + i * 60, 70 + i * 60], [0, 1], clamp), marginBottom: 26}}>
            <div style={{fontWeight: 900, fontSize: 40, color: c}}>{a}</div>
            <div style={{fontSize: 26, color: MU}}>{b}</div>
          </div>
        ))}
      </div>
      <Caps items={[[10, "Eng keng tarqalgan FDM printer plastik ipni (filament) tortib, issiq boshda eritadi."], [130, "0,4 mm li soplodan chiqqan plastik stolga tushib, darhol qotadi."], [250, "Qatlam tugagach, bosh bir oz ko'tariladi va keyingi qatlamni chizadi."]]} />
    </AbsoluteFill>
  );
};

/* 3. G-kod */
const GCODE: [string, number[]][] = [
  ['G28', [0, 0]],
  ['G1 Z0.2 F1200', [0, 0]],
  ['G1 X40 Y0 E2.1 F1800', [40, 0]],
  ['G1 X40 Y40 E4.2', [40, 40]],
  ['G1 X0 Y40 E6.3', [0, 40]],
  ['G1 X0 Y0 E8.4', [0, 0]],
  ['G1 X40 Y40 E11.3', [40, 40]],
  ['G1 Z0.4', [40, 40]],
];
const Gcode: React.FC = () => {
  const f = useCurrentFrame();
  const shown = Math.min(GCODE.length, Math.floor(f / 30) + 1);
  const ox = 960, oy = 760, s = 9;
  const pts = GCODE.slice(0, shown).map(([, p]) => [ox + p[0] * s, oy - p[1] * s]);
  return (
    <AbsoluteFill>
      <Title k="03 · G-KOD" t="Printerning tili" />
      <div style={{position: 'absolute', left: 140, top: 300, width: 700, padding: 30, background: '#0b1224', border: `2px solid #24324f`, borderRadius: 14, fontFamily: MONO, fontSize: 32, lineHeight: 1.55}}>
        {GCODE.slice(0, shown).map(([l], i) => (
          <div key={i} style={{color: i === shown - 1 ? L : TX}}>
            <span style={{color: OR}}>{l.split(' ')[0]}</span> {l.split(' ').slice(1).join(' ')}
          </div>
        ))}
      </div>
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {Array.from({length: 6}, (_, i) => (
          <g key={i}>
            <line x1={ox + i * 72} y1={oy} x2={ox + i * 72} y2={oy - 360} stroke="#18233d" strokeWidth="2" />
            <line x1={ox} y1={oy - i * 72} x2={ox + 360} y2={oy - i * 72} stroke="#18233d" strokeWidth="2" />
          </g>
        ))}
        <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={C} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="14" fill={M} />
        <text x={ox} y={oy + 40} fontFamily={MONO} fontSize="24" fill={MU}>X →</text>
        <text x={ox - 60} y={oy - 330} fontFamily={MONO} fontSize="24" fill={MU}>Y</text>
      </svg>
      <div style={{position: 'absolute', left: 1400, top: 400, fontFamily: MONO, fontSize: 26, color: MU, lineHeight: 1.7}}>
        <div><span style={{color: OR}}>G1</span> — chiziq bo'ylab yur</div>
        <div><span style={{color: C}}>X Y Z</span> — nuqta, mm</div>
        <div><span style={{color: M}}>E</span> — chiqadigan ip</div>
        <div><span style={{color: L}}>F</span> — tezlik</div>
      </div>
      <Caps items={[[10, "G-kod — oddiy matn: har qator bitta harakat buyrug'i."], [120, "G1 X40 Y0 E2.1 — «40 mm o'ngga yur va shu yo'lda 2,1 mm ip chiqar»."], [240, "Bitta buyum uchun yuz minglab shunday qator yoziladi."]]} />
    </AbsoluteFill>
  );
};

/* 4. Perimetr, infill, tayanch */
const Infill: React.FC = () => {
  const f = useCurrentFrame();
  const per = interpolate(f, [20, 90], [0, 1], clamp);
  const inf = interpolate(f, [100, 220], [0, 1], clamp);
  const sup = interpolate(f, [240, 300], [0, 1], clamp);
  const S = 360, x = 260, y = 330;
  const lines = 12;
  return (
    <AbsoluteFill>
      <Title k="04 · ICHKI TUZILMA" t="Ichi bo'sh, lekin mustahkam" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        <rect x={x} y={y} width={S} height={S} rx="10" fill="none" stroke={C} strokeWidth="12" strokeDasharray={S * 4} strokeDashoffset={S * 4 * (1 - per)} />
        <clipPath id="cl"><rect x={x + 10} y={y + 10} width={S - 20} height={S - 20} /></clipPath>
        <g clipPath="url(#cl)" opacity={0.9}>
          {Array.from({length: lines}, (_, i) => {
            const o = interpolate(inf, [i / lines, (i + 1) / lines], [0, 1], clamp);
            const d = (i + 1) * (S * 2) / (lines + 1);
            return (
              <g key={i} opacity={o}>
                <line x1={x + d} y1={y} x2={x + d - S} y2={y + S} stroke={OR} strokeWidth="5" />
                <line x1={x + S - d} y1={y} x2={x + 2 * S - d} y2={y + S} stroke={OR} strokeWidth="5" />
              </g>
            );
          })}
        </g>
        <text x={x + S / 2} y={y + S + 50} textAnchor="middle" fontFamily={MONO} fontSize="26" fill={MU}>infill ≈ 20%</text>
        {/* overhang + supports */}
        <g transform="translate(1000,0)">
          <rect x="60" y="560" width="120" height="240" fill="rgba(62,232,255,.25)" stroke={C} strokeWidth="3" />
          <rect x="60" y="500" width="380" height="60" fill="rgba(62,232,255,.25)" stroke={C} strokeWidth="3" />
          {Array.from({length: 8}, (_, i) => (
            <line key={i} x1={210 + i * 30} y1="800" x2={210 + i * 30} y2={800 - 300 * sup} stroke={M} strokeWidth="5" strokeDasharray="10 6" />
          ))}
          <rect x="20" y="800" width="480" height="14" fill="#1a2b52" />
          <text x="330" y="470" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="34" fill={M} opacity={sup}>tayanchlar</text>
        </g>
      </svg>
      <Caps items={[[10, "Slaser avval tashqi devorni — perimetrni chizadi."], [110, "Ichi to'r naqsh (infill) bilan to'ldiriladi: kam plastik, lekin mustahkam."], [240, "Havoda osilib qoladigan qismlar uchun keyin olib tashlanadigan tayanchlar qo'shiladi."]]} />
    </AbsoluteFill>
  );
};

/* 5. SLA va SLS */
const Light: React.FC = () => {
  const f = useCurrentFrame();
    const grow = interpolate(f, [0, 360], [0, 1], clamp);
  const lx = 1300 + 260 * Math.sin(f / 9);
  return (
    <AbsoluteFill>
      <Title k="05 · NUR BILAN" t="Smola va kukun" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {/* SLA */}
        <rect x="300" y="300" width="460" height="18" fill="#3a4a6a" />
        <rect x="490" y="318" width="80" height={60 + grow * 200} fill="rgba(62,232,255,.35)" stroke={C} strokeWidth="3" />
        <rect x="300" y="620" width="460" height="120" rx="8" fill="rgba(182,255,62,.12)" stroke={L} strokeWidth="3" />
        <rect x="300" y="760" width="460" height="40" rx="6" fill="#1a2b52" stroke="#7a5cff" strokeWidth="3" />
        <path d={`M530 760 L530 ${385 + grow * 200}`} stroke="#9b7bff" strokeWidth="10" opacity={0.5 + 0.5 * Math.sin(f / 3)} />
        <text x="530" y="840" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="36" fill={L}>SLA / DLP</text>
        {/* SLS */}
        <rect x="1050" y="560" width="520" height="220" fill="rgba(255,176,62,.12)" stroke={OR} strokeWidth="3" />
        {Array.from({length: 90}, (_, i) => (
          <circle key={i} cx={1060 + ((i * 53) % 500)} cy={570 + ((i * 37) % 200)} r="4" fill={OR} opacity=".5" />
        ))}
        <rect x="1200" y="580" width={220 * grow + 20} height="40" fill={M} opacity=".7" />
        <rect x="1280" y="300" width="40" height="40" rx="6" fill="#1a2b52" stroke={M} strokeWidth="3" />
        <line x1="1300" y1="340" x2={lx} y2="590" stroke={M} strokeWidth="5" />
        <circle cx={lx} cy="590" r="12" fill="#fff" opacity=".9" />
        <text x="1310" y="840" textAnchor="middle" fontFamily={H} fontWeight="900" fontSize="36" fill={OR}>SLS / metall</text>
      </svg>
      <Caps items={[[10, "SLA/DLP: ultrabinafsha nur suyuq smolani qatlamma-qatlam qotiradi."], [120, "Natija juda silliq va aniq — zargarlik va stomatologiyada ishlatiladi."], [240, "SLS va metall printerda lazer kukun qatlamini eritib, bir-biriga payvandlaydi."]]} />
    </AbsoluteFill>
  );
};

/* 6. Qo'llanish */
const Uses: React.FC = () => {
  const f = useCurrentFrame();
  const items: [string, string, string][] = [
    ['Raketa dvigateli', 'injektor va kanallar — bir bo\'lak', M],
    ['Tibbiyot', 'protez, implant, tish qoplamasi', C],
    ['Qurilish', 'betondan uy devorlari', OR],
    ['Prototip', 'g\'oyadan buyumgacha — bir kun', L],
  ];
  return (
    <AbsoluteFill>
      <Title k="06 · QO'LLANISH" t="O'yinchoqdan raketagacha" />
      <div style={{position: 'absolute', left: 140, top: 300, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, width: 1640}}>
        {items.map(([a, b, c], i) => {
          const o = interpolate(f, [20 + i * 50, 50 + i * 50], [0, 1], clamp);
          return (
            <div key={a} style={{opacity: o, transform: `translateY(${(1 - o) * 30}px)`, padding: '30px 36px', border: `2px solid ${c}`, borderRadius: 16, background: '#0b1224', fontFamily: H}}>
              <div style={{fontWeight: 900, fontSize: 44, color: c}}>{a}</div>
              <div style={{fontSize: 30, color: MU, marginTop: 8}}>{b}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 140, top: 700, fontFamily: MONO, fontSize: 28, color: TX, opacity: interpolate(f, [230, 260], [0, 1], clamp)}}>
        metall kukuni <span style={{color: OR}}>20–60 µm</span> · lazer <span style={{color: M}}>200–1 000 Vt</span> · argon muhiti
      </div>
      <Caps items={[[10, "3D printer an'anaviy usulda yasab bo'lmaydigan murakkab shakllarni yasaydi."], [130, "Raketa injektorlari, protezlar va hatto uy devorlari shu usulda quriladi."], [240, "Metall detallar lazer bilan eritilgach, termik ishlov va HIP dan o'tadi."]]} />
    </AbsoluteFill>
  );
};

const I: React.FC = () => <Intro n="17" t="3D printer" />;
const O: React.FC = () => <Outro t="Qatlam · qatlam · buyum" />;
const SCENES: Scene[] = [[I, 180], [Slice, 360], [Fdm, 400], [Gcode, 370], [Infill, 370], [Light, 370], [Uses, 370], [O, 210]];
export const PRINTER_TOTAL = total(SCENES);
export const Printer3D: React.FC = () => <Video scenes={SCENES} />;
