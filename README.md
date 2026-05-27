# Muhammed Afthab — Portfolio Site

Premium dark industrial-luxury portfolio for a Custom Gaming PC Specialist.

## Quick Start

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## Deploy to Vercel

### Option A: GitHub → Vercel (recommended)

1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo
4. Vercel auto-detects Vite — just click **Deploy**
5. Done. You get a `.vercel.app` URL instantly

### Option B: Vercel CLI (no GitHub needed)

```bash
npm i -g vercel
vercel
```

Follow the prompts. Takes 30 seconds.

## Add Your Photos

### Portrait
Drop your photo into `public/` (e.g. `public/portrait.jpg`), then in `src/App.jsx` find the portrait section and replace the placeholder `<div>` with:

```jsx
<img src="/portrait.jpg" alt="Muhammed Afthab" style={{width:'100%',height:'100%',objectFit:'cover'}} />
```

### Build Photos
1. Create `public/builds/` folder
2. Drop your images there (e.g. `crimson-loop.jpg`, `prism-tower.jpg`)
3. In `src/App.jsx`, update the `builds` array — change `src: null` to `src: "/builds/crimson-loop.jpg"`

### OG Image
Replace `public/og-image.png` with a 1200×630px preview image of your site for social media sharing.

## Custom Domain

In Vercel dashboard → your project → Settings → Domains → add your domain and update DNS as instructed.

## Contact Form

The form is UI-only. To make it functional, pick one:

- **Formspree**: Add `action="https://formspree.io/f/YOUR_ID"` and `method="POST"` to the `<form>` tag
- **EmailJS**: Add their SDK and handle `onSubmit`
- **Netlify Forms**: Add `data-netlify="true"` if hosting on Netlify instead

## Tech Stack

- React 18
- Vite 5
- Zero CSS frameworks — all inline styles matching the original design tokens
- Google Fonts: Syne, DM Sans, JetBrains Mono
- No external dependencies beyond React
