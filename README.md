# Abhay Singh — Personal Developer Portfolio

Modern, responsive, dark-first personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. All content is centralized in [`src/data.js`](./src/data.js) for effortless updates.

## Features

- **Cinematic Dark Theme + Light Mode Toggle** (persisted in `localStorage`)
- **Single Data File (`src/data.js`)** for bio, stats, skills, projects, experience, and social links
- **Smooth Animations & Interactive Polish**: Animated gradient typography, role typewriter, scroll-reveal sections, 3D tilt project cards, and desktop-only cursor glow
- **Accessibility & Performance**: Respects `prefers-reduced-motion`, semantic landmarks, keyboard-friendly navigation, SEO + Open Graph tags, and Lighthouse-optimized Vite chunking
- **Vercel-Ready**: Includes `vercel.json` with SPA rewrites and immutable asset caching

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Create a production build
npm run build

# 4. Preview the production build locally
npm run preview
```

## Customization & Pending TODOs

Search for `TODO` across the codebase before deploying:

1. **Resume PDF**: Replace `public/resume.pdf` (currently a placeholder PDF) with your actual resume PDF.
2. **Project Links (`src/data.js`)**:
   - Add `liveUrl` for **KisanSetu (KisanQueue)** when deployed.
   - Add `liveUrl` and `githubUrl` for **PYQ Hub**.
3. **Contact Form (`src/data.js`)**:
   - Create a free form on [Formspree](https://formspree.io/) and replace `YOUR_FORMSPREE_ID` in `portfolioData.contact.formspreeEndpoint` (currently falls back to opening the visitor's email client with a prefilled `mailto:` message).
4. **Skills (`src/data.js`)**: Review `skillGroups` (e.g., `C`, `C++`, `Java`) to match your current stack.
5. **Open Graph URL (`index.html`)**: Update `og:url` to match your live Vercel domain.

## Deploying to Vercel

### Option A: Vercel Dashboard (Recommended)
1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel
# Follow prompts, then deploy to production:
vercel --prod
```
