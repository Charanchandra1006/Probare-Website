# Probare Website

Official landing page, Windows installer download hub, and web app gateway for **Probare**.

- **Web Application:** [probare.vercel.app](https://probare.vercel.app/)
- **Desktop Platform:** Windows 64-bit

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Background Visuals:** WebGPU FFT particle ocean (`vgpu` + WGSL compute/render shaders in `src/components/fft-ocean/`)
- **Icons & Analytics:** `lucide-react`, `@vercel/analytics`
- **Linting:** `oxlint`

## Getting Started

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in a WebGPU-capable browser to preview the site locally.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build production assets to `dist/` |
| `npm run lint` | Run `oxlint` across the codebase |
| `npm run preview` | Preview the production build locally |

## Configuration

Site metadata, download links, and release info are driven by:

1. **`site.config.ts`**: Central configuration for `productName`, `releaseStage`, `downloadUrl`, `webAppUrl`, `version`, `fileSizeMB`, `sha256`, `releaseDate`, and optional support/legal links (`supportContact`, `privacyUrl`, `termsUrl`, `copyrightHolder`). Empty strings automatically hide optional footer sections.
2. **`releases.json`**: Release history metadata maintained by the release update script.
3. **`scripts/update-release.ts`**: Computes the SHA-256 checksum, file size in MB, and modification date from a local Windows installer `.exe` and updates `site.config.ts` and `releases.json`.

### Updating Release Metadata

Whenever a new Windows `.exe` installer is published, update `downloadUrl` and `version` in `site.config.ts`, then run:

```bash
npx tsx scripts/update-release.ts "path/to/installer.exe"
```

## Project Structure

```text
├── index.html                  # HTML entry point, SEO metadata, and SVG favicon
├── site.config.ts              # App URLs, version, and site configuration
├── releases.json               # Release metadata history
├── scripts/
│   └── update-release.ts       # Installer hash/size/date updater
└── src/
    ├── App.tsx                 # Page layout and section composition
    ├── index.css               # Dark theme tokens and custom utilities
    ├── main.tsx                # Application bootstrap
    └── components/
        ├── Header.tsx          # Navigation bar and mobile drawer
        ├── Hero.tsx            # Hero banner and 3D workspace preview
        ├── Problem.tsx         # Old way vs. Probare comparison
        ├── Lifecycle.tsx       # Scroll-driven 4-stage workflow
        ├── WorksOffline.tsx    # Interactive online/offline toggle
        ├── SLA.tsx             # Interactive SLA escalation scrubber
        ├── Roles.tsx           # Role-based access preview
        ├── Features.tsx        # Cross-department, AI assist, analytics, and audit trail sections
        ├── Download.tsx        # Windows desktop installer download section
        ├── WebApp.tsx          # Browser web app section (probare.vercel.app)
        ├── FAQ.tsx             # Frequently asked questions accordion
        ├── Footer.tsx          # Site footer and links
        └── fft-ocean/          # WebGPU FFT ocean renderer and WGSL shaders
```

## Security Headers

For production hosting, configure HTTP security headers on your provider:

```text
/*
  Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://github.com; font-src 'self'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
```

## Deployment

Probare Website is a static Vite + React application and builds to `dist/`:

- **Vercel:** Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`
- **Netlify / Cloudflare Pages:** Build Command `npm run build`, Publish Directory `dist`
