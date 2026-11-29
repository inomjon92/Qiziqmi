# Qanday ishlaydi

Texnologiyalar qanday yasaladi va qanday ishlaydi — o'zbek tilidagi interaktiv ta'limiy sayt.

- Statik HTML/CSS/JS, build kerak emas. Vercel'ga to'g'ridan-to'g'ri joylanadi.
- `assets/style.css` — umumiy dizayn, `assets/site.js` — sohalar ro'yxati, sarlavha, fon.
- `sohalar/<slug>/index.html` — har bir soha alohida sahifa.
- Yangi soha tayyor bo'lganda: sahifani yozing, `site.js` da `ready:true` qo'ying.
- Tayyor bo'lmagan sohalar `sohalar/tez-orada.html` ga yo'naltiriladi (vercel.json).
- Video qo'shish: sahifadagi `VIDEOS` massiviga `['YouTubeID','Sarlavha']` yozing.

Lokal ko'rish: `npx serve .`
