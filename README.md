# Ayush Pandey — Portfolio

A professional, dark-themed portfolio site built with **Next.js 14** (App Router), **Tailwind CSS 4**, and **TypeScript**.

## Features

- ✨ Dark theme with neon cyan/purple accents and glassmorphism
- 📱 Fully responsive (mobile, tablet, desktop)
- 🚀 SEO optimized with Open Graph & Twitter meta tags
- 🎞️ Scroll-triggered animations via Intersection Observer
- 🤗 AI & ML section showcasing HuggingFace Spaces
- 📄 Resume download button

## Sections

1. **Hero** — Name, tagline, contact CTAs, animated background
2. **Skills** — 4 grouped categories with hover effects
3. **Featured Projects** — 7 project cards with links to GitHub, live sites, app stores
4. **AI & ML** — HuggingFace Spaces (MagicEraser, Age Detection, Low Light Fixer)
5. **Contact** — Email, LinkedIn, GitHub with resume download
6. **Footer** — Social links and copyright

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Next.js — click **Deploy**
4. No environment variables are required for the base setup

### Optional Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_SITE_URL` | Your production URL for SEO | `https://ayushpandey.dev` |

### Custom Domain

1. In Vercel dashboard → **Settings** → **Domains**
2. Add your custom domain and follow DNS instructions
3. Update the `url` in `layout.tsx` metadata to match

## Adding Your Resume

Place your resume file at `public/resume.pdf`. The download button will serve this file automatically.

## Adding a Profile Photo

Replace the emoji placeholder in `src/components/Hero.tsx` with an `<Image>` tag pointing to your photo in the `public/` directory.

## Tech Stack

- [Next.js 14](https://nextjs.org/) — React framework with App Router
- [Tailwind CSS 4](https://tailwindcss.com/) — Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Google Fonts](https://fonts.google.com/) — Inter & Poppins

## License

MIT © Ayush Pandey
