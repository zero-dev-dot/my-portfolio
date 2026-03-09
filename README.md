# Personal Portfolio Site

Modern personal portfolio built with Astro, React, TypeScript, and SQLite.

## Tech Stack

- **Astro 4.x** - Static site framework
- **React 18** - Interactive components
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **SQLite** (better-sqlite3) - Database for projects
- **Node 18.18** - Runtime

## Setup

1. Install dependencies:
```bash
npm install
```

2. Initialize database:
```bash
node -e "import('./src/lib/db.ts')"
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
/
├── public/          # Static assets
├── src/
│   ├── components/  # React components
│   ├── layouts/     # Astro layouts
│   ├── lib/         # Database & utilities
│   └── pages/       # Astro pages
├── data.db          # SQLite database
└── package.json
```

## Customization

- Update personal info in `src/pages/index.astro`
- Modify projects in `src/lib/db.ts`
- Adjust skills in `src/components/Skills.tsx`
- Change colors in `tailwind.config.mjs`

## Deploy

Deploy to Vercel, Netlify, or any static hosting:

```bash
npm run build
```

The `dist/` folder contains the static site.
