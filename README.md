# Muhammad Raihan Musalah — Developer Portfolio

Portfolio pribadi menggunakan HTML, CSS, dan Vanilla JavaScript yang dipisahkan agar mudah dirawat. Backend tetap memakai Vercel Serverless Functions.

## Struktur
- `index.html`: kerangka halaman.
- `assets/css/styles.css`: styling, responsivitas, splash screen.
- `assets/js/app.js`: interaksi, navigasi, animasi, dan API.
- `api/`: endpoint health, portfolio, dan contact.
- `icon.png`: logo portfolio dan splash.

## Fitur
- Responsif untuk Android, tablet, dan desktop.
- Profil Muhammad Raihan Musalah, S.S, lahir 21 September 1998.
- Project ManYaw ditambahkan ke daftar.
- Link Saluran WhatsApp dan Grup WhatsApp diperbarui.
- Splash screen dengan logo dan teks Loading...
- Vanilla JavaScript, reduced-motion, dan API cache.

## Lokal
Node.js 18+: `npm run dev`, lalu buka `http://localhost:3000`.

## Vercel
Framework Preset Other, Root Directory `./`, tanpa build command dan output directory. Tailwind CDN dipertahankan karena halaman menggunakan utility classes; pemindahan Tailwind ke CSS build lokal dapat menjadi optimasi lanjutan.
