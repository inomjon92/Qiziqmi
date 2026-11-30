import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const C = '#3ee8ff', M = '#ff3d9a', L = '#b6ff3e', BG = '#05070d', TX = '#e8f1ff', MU = '#8ea3c4';
export const H = "'Inter Display', 'Inter', sans-serif";
export const MONO = "'JetBrains Mono', monospace";
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;


export const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const x = 50 + Math.sin(f / 90) * 20, y = 40 + Math.cos(f / 120) * 15;
  return (
    <AbsoluteFill style={{background: BG}}>
      <AbsoluteFill style={{background: `radial-gradient(900px 600px at ${x}% ${y}%, rgba(62,232,255,.14), transparent 60%), radial-gradient(700px 500px at ${100 - x}% ${100 - y}%, rgba(255,61,154,.12), transparent 60%)`}} />
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(62,232,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(62,232,255,.06) 1px, transparent 1px)', backgroundSize: '64px 64px', backgroundPosition: `0 ${f * 0.4}px`}} />
    </AbsoluteFill>
  );
};

export const Fade: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 15, d - 15, d], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export const Title: React.FC<{k: string; t: string}> = ({k, t}) => {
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

export const Caps: React.FC<{items: [number, string][]}> = ({items}) => {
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

export const glow = (c: string, a = 0.6) => `0 0 24px ${c}${Math.round(a * 255).toString(16).padStart(2, '0')}`;


export const Intro: React.FC<{n: string; t: string}> = ({n, t}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 10, fps, config: {damping: 14}});
  const s2 = spring({frame: f - 35, fps, config: {damping: 16}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
      <div style={{fontFamily: MONO, color: C, fontSize: 28, letterSpacing: 8, opacity: s}}>SOHA {n} / 18</div>
      <div style={{fontFamily: H, fontWeight: 900, fontSize: 150, color: TX, transform: `scale(${0.8 + s * 0.2})`, opacity: s, textShadow: glow(C, 0.4)}}>{t}</div>
      <div style={{fontFamily: H, fontWeight: 800, fontSize: 84, opacity: s2, background: `linear-gradient(90deg, ${C}, ${M})`, WebkitBackgroundClip: 'text', color: 'transparent'}}>qanday ishlaydi?</div>
      <div style={{marginTop: 40, width: interpolate(f, [40, 120], [0, 700], clamp), height: 3, background: `linear-gradient(90deg, transparent, ${C}, ${M}, transparent)`}} />
    </AbsoluteFill>
  );
};

export const Outro: React.FC<{t: string}> = ({t}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 16}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30}}>
      <div style={{fontFamily: H, fontWeight: 900, fontSize: 90, color: TX, opacity: s, transform: `scale(${0.9 + 0.1 * s})`, textAlign: 'center'}}>{t}</div>
      <div style={{fontFamily: H, fontWeight: 700, fontSize: 44, color: MU, opacity: s}}>Batafsil, simulyator va viktorina — saytda</div>
      <div style={{fontFamily: MONO, fontSize: 52, color: C, opacity: interpolate(f, [30, 50], [0, 1], clamp), textShadow: glow(C)}}>qiziqmi.vercel.app</div>
    </AbsoluteFill>
  );
};

export type Scene = [React.FC, number];
export const total = (sc: Scene[]) => sc.reduce((a, s) => a + s[1], 0);
export const Video: React.FC<{scenes: Scene[]}> = ({scenes}) => {
  let from = 0;
  return (
    <AbsoluteFill>
      <Bg />
      {scenes.map(([S, d], i) => {
        const el = (
          <Sequence key={i} from={from} durationInFrames={d}>
            <Fade d={d}><S /></Fade>
          </Sequence>
        );
        from += d;
        return el;
      })}
    </AbsoluteFill>
  );
};
