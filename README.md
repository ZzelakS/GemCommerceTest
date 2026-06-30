# Happy Dog Bites — Landing Page

A pixel-close recreation of the "What makes us different" dog food landing page, built with Next.js 15 (App Router) + TypeScript + Tailwind CSS.

## Stack
- Next.js (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4

## Local development
```bash
npm install
npm run dev
```
Visit http://localhost:3000

## Deploying to Vercel
1. Push this folder to a GitHub repo, or
2. Run `npx vercel` from inside this folder and follow the prompts, or
3. Drag-and-drop deploy: `vercel --prod` after `vercel login`.

No environment variables are required. Images are pulled from Unsplash at request time via plain `<img>` tags, so no API keys are needed.

## Structure
```
app/
  layout.tsx        # Root layout + metadata
  page.tsx           # Composes all page sections
  globals.css        # Tailwind import + base styles
components/
  Hero.tsx            # Top section: headline, split bowl image, 4 feature cards, CTA
  FeatureCard.tsx      # Icon + title + description, reused 4x in Hero
  NutritionSection.tsx # "Nutrition is the foundation..." stats block
  ImageTextSection.tsx # Generic image/text two-column layout, reused twice
  CtaButton.tsx        # Shared orange call-to-action button
types/
  content.ts          # Shared TS interfaces for feature/stat data
```
