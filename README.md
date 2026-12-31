# Kaushik Roy — Portfolio

A responsive single-page portfolio built with React 19, TanStack Start, Tailwind CSS v4, and Framer Motion.

## Run locally

Install [Bun](https://bun.sh/), then run:

```sh
bun install
bun run dev
```

Open the local URL shown by the development server. To create a production bundle, run `bun run build`; deploy through Lovable's Publish action or a compatible TanStack Start host.

## Edit content

- `src/data/portfolio.ts` — skills, projects, experience, achievements, education, and social links. Replace empty `github` and `demo` project URLs to enable their links, and replace the generic social profile URLs with your own.
- `src/routes/index.tsx` — introduction, About copy, contact details, and page metadata.
- `src/styles.css` — semantic color palette, typography, and visual styles.
- `src/assets/kaushik-resume.pdf.asset.json` — uploaded résumé asset pointer used by Download Resume.

The hero uses a typographic monogram until a profile photo is provided. The contact form validates input and opens the visitor's email application with a prepared message; it does **not** store messages or send emails itself. This avoids a backend and requires the visitor to send from their email app.

## Accessibility & performance

Motion respects reduced-motion settings. Project art is lightweight CSS/vector markup rather than large image downloads. Navigation, form errors, and interactive controls are keyboard accessible.
