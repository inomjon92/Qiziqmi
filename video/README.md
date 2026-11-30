# Animatsion videolar (Remotion)

- Har soha uchun `src/<Nom>.tsx` (sahnalar), `src/Root.tsx` da `Composition id="<slug>"`.
- Umumiy komponentlar: `src/ui.tsx` (Bg, Title, Caps, Intro, Outro, Video, ranglar). Namuna: `src/Smartfon.tsx`.
- Render: `sh video/render.sh <slug>` → `videolar/<slug>.mp4` + `videolar/<slug>.jpg`.
- Saytga ulash: `sohalar/<slug>/data.js` da `videos:[['/videolar/<slug>.mp4','Sarlavha']]`.
- Uslub: 1920×1080, 30 fps, ~90–100 s, 6 ta sahna + intro/outro, o'zbekcha subtitrlar, ovozsiz.
