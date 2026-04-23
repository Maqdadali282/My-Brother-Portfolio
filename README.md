# Azeem Ali — Premium Portfolio Website

Dark-themed luxury portfolio built with Next.js 15 App Router, Tailwind CSS v4, and smooth animations.

## Quick Start

```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build & Deploy

```bash
# Production build
npm run build
npm start

# Deploy to Vercel (easiest)
# 1. Push to GitHub
# 2. Import at vercel.com — auto-detects Next.js, click Deploy
```

## Project Structure

```
azeem-portfolio/
├── app/
│   ├── layout.tsx        # Root layout + metadata
│   ├── page.tsx          # Full portfolio (all sections)
│   └── globals.css       # Tailwind + CSS variables
├── public/images/        # profile.png + gallery images
├── next.config.js
└── package.json
```

## Sections
- Hero — profile pic, name, animated tagline
- About — bio, info cards
- Forex Trading — strategy cards
- Experience — full career timeline
- Skills — badges + language bars
- Gallery — UAE journey photo grid
- Contact — email, phone, LinkedIn

## Customise
All data is at the top of app/page.tsx in clearly labelled arrays: SKILLS, EXPERIENCE, TRADING_CARDS, GALLERY_IMAGES.
Colors are CSS variables in globals.css (--gold, --navy).
