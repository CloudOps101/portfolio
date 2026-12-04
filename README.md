# Opeyemi Ayeni — Portfolio

Personal portfolio of Opeyemi David Ayeni, Senior Full-Stack Developer.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, static generation) + React 19 + TypeScript
- Tailwind CSS v4
- [Motion](https://motion.dev) for scroll-linked and reveal animations
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling

## Structure

```
src/lib/data.ts            All content: profile, projects, services, experience
src/app/page.tsx           Home page
src/app/work/[slug]        Case-study pages (one per project in data.ts)
src/components             Sections and UI primitives
public/work                Project cover images
public/Opeyemi_Ayeni_Resume.pdf
resume/build.mjs           Resume source: `node resume/build.mjs` writes resume.html, then print it to PDF from Chrome
```

To edit copy, links or projects, change `src/lib/data.ts`.

## Develop

```bash
npm install
npm run dev
```

## Deploy

Import the repository at [vercel.com/new](https://vercel.com/new). No environment variables or extra configuration are needed.
