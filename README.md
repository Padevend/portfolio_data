# Pavel Mbah Ndam — AI & Data Engineering Portfolio

Bilingual (English / French) personal portfolio and research notebook built with **Astro**, **React**, **TypeScript**, **Tailwind CSS**, **Hugeicons**, **Markdoc**, and **Keystatic CMS**.

> "Exploring the frontiers of intelligence."  
> *Clever by nature. Engineered by design.*

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Astro (`output: 'server'` + prerendered static public routes) |
| Interactive UI | React (`@astrojs/react`) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + semantic CSS theme tokens |
| Icons | Hugeicons (`@hugeicons/react` + `@hugeicons/core-free-icons`) |
| Typography | Space Grotesk, Inter, IBM Plex Mono (`@fontsource/*`) |
| CMS | Keystatic (`@keystatic/core`, `@keystatic/astro`) |
| Content Format | Markdoc (`.mdoc`) & YAML (`.yaml`) |
| Deployment | Vercel (`@astrojs/vercel`) |
| Package Manager | Bun / pnpm |

---

## Architecture

```text
src/
  components/
    astro/
      navigation/     # Sticky Header & minimal Footer
      pages/          # Shared bilingual page templates (no duplicated logic)
      sections/       # Modular homepage editorial sections
      shared/         # SectionHeader, Badge
    icons/            # Centralized static Hugeicons exports
    react/            # Interactive islands (ThemeToggle, LanguageSwitcher, MobileNavigation, filters, ContactForm)
  content/
    projects/         # Bilingual Markdoc project case studies (.mdoc)
    posts/            # Bilingual Markdoc articles & research notes (.mdoc)
    skills/           # Technical skills & learning stages (.yaml)
    experiences/      # Internships & experience entries (.yaml)
    education/        # Academic entries (.yaml)
    testimonials/     # Authorized recommendations (.yaml)
    singletons/       # site-settings, homepage-content, navigation-settings
  i18n/               # EN / FR translation dictionaries & URL helpers
  layouts/            # BaseLayout, MainLayout, ProjectLayout, ArticleLayout
  pages/
    index.astro       # Root redirect (/en by default, or saved cookie preference)
    en/               # English routes (/en, /en/projects, /en/skills, /en/blog, /en/contact)
    fr/               # French routes (/fr, /fr/projects, /fr/skills, /fr/blog, /fr/contact)
    api/contact.ts    # Validated contact endpoint with spam honeypot
    robots.txt.ts     # Dynamic robots.txt with sitemap reference
  styles/             # themes.css, typography.css, global.css
  utils/              # Content loaders, SEO JSON-LD builders, theme helpers
```

---

## Installation & Local Development

### Prerequisites

- Node.js `>= 22.20`
- Bun (`bun install`) or pnpm (`pnpm install`)

### 1. Install dependencies

```bash
bun install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` for local customization if needed:

```bash
cp .env.example .env
```

By default, when `PUBLIC_KEYSTATIC_STORAGE_MODE` is unset or set to `local`, Keystatic runs in **local mode** and writes content files directly to `src/content/`.

### 3. Start the development server

```bash
bun run dev
# or background mode per AGENTS.md:
npx astro dev --background
```

- Public site: `http://localhost:4321/en` and `http://localhost:4321/fr`
- Keystatic Admin UI: `http://localhost:4321/keystatic`

### 4. Type-check and build

```bash
bunx astro check
bun run build
```

---

## Managing Content with Keystatic

Open `/keystatic` in the browser to manage all collections and singletons without editing source code:

- **Singletons**:
  - `Site Settings`: Full name, wordmark, brand signature, location, availability indicator, email, GitHub, LinkedIn, résumé URL, SEO defaults.
  - `Homepage Content`: Bilingual (`en` & `fr`) copy for Hero, About, Research Interests, Research & Experimentation (`05 / BEYOND PROJECTS`), Vision, and CTA.
  - `Navigation Settings`: Navigation item labels, visibility, and CTA résumé toggle.
- **Collections**:
  - `Projects`, `Blog Posts`, `Skills`, `Experiences`, `Education`, `Testimonials`.

### Adding a Project

1. Open `/keystatic` → **Projects** → **Create**.
2. Set `Locale` (`en` or `fr`) and a shared `Translation Key` (e.g., `omea`) if creating both English and French entries.
3. Fill in `Title`, `Short Description`, `Category`, `Status`, `Featured`, `Technologies`, and any optional structured fields (`Problem Statement`, `Objectives`, `Methodology`, `Architecture`, `Results`, `Limitations`, `Future Work`).
4. Add extended Markdoc notes in the editor and save.

### Publishing an Article

1. Open `/keystatic` → **Blog Posts** → **Create**.
2. Choose `Locale`, optional `Translation Key`, `Category`, `Tags`, `Publication Date`, `Reading Time`, and `References`.
3. Write the article using Markdoc headings (`##`, `###`) so the table of contents is generated automatically.

### Managing Translations

- UI chrome, labels, categories, and route paths live in `src/i18n/en.ts` and `src/i18n/fr.ts`.
- Projects and blog posts use `locale` (`en` | `fr`) and an optional `translationKey`.
- When both translations share the same `translationKey`, the language switcher routes directly between translated URLs and emits matching `hreflang` tags.
- If a translation does not exist for one language, the site avoids mixing languages in listings and renders a graceful fallback notice if a user visits the untranslated item directly.

### Testimonials Safeguard

Testimonials in `src/content/testimonials/` are only displayed publicly when `permissionConfirmed: true` is explicitly checked in Keystatic.

---

## Configuring GitHub Mode & Vercel Deployment

Public pages (`/en/*`, `/fr/*`) are statically prerendered (`export const prerender = true`), while Keystatic (`/keystatic`, `/api/keystatic/*`), root locale detection (`/`), and `/api/contact` run server-side through `@astrojs/vercel`.

### 1. Switch Keystatic to GitHub Mode

In Vercel Environment Variables (or `.env` when testing GitHub mode), set:

```env
PUBLIC_KEYSTATIC_STORAGE_MODE=github
PUBLIC_KEYSTATIC_GITHUB_OWNER=your-github-username
PUBLIC_KEYSTATIC_GITHUB_REPO=portfolio_Data
```

### 2. Configure the GitHub App

1. Deploy the project to Vercel first (so you have your production domain, e.g., `https://your-domain.vercel.app`).
2. Visit `https://your-domain.vercel.app/keystatic`.
3. Keystatic will guide you through creating a GitHub App for your repository:
   - **Callback URL**: `https://your-domain.vercel.app/api/keystatic/github/oauth/callback`
   - **Permissions**: Repository Contents (`Read & Write`), Pull Requests (`Read & Write`), Metadata (`Read-only`).
4. Add the generated credentials to Vercel Environment Variables:
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET` (random 32+ character string)
5. Redeploy Vercel so the new environment variables take effect.

### 3. Contact Form Delivery (Optional)

`/api/contact` validates fields server-side and includes a honeypot field (`website`). To deliver messages by email in production, configure either:

- **Resend**: set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`, or
- **Formspree**: set `FORMSPREE_ENDPOINT`.

### 4. Production Environment Variables Checklist

See [.env.example](.env.example) for all supported variables:

- `PUBLIC_SITE_URL`
- `PUBLIC_KEYSTATIC_STORAGE_MODE` (`local` or `github`)
- `PUBLIC_KEYSTATIC_GITHUB_OWNER`
- `PUBLIC_KEYSTATIC_GITHUB_REPO`
- `KEYSTATIC_GITHUB_CLIENT_ID`
- `KEYSTATIC_GITHUB_CLIENT_SECRET`
- `KEYSTATIC_SECRET`
- `RESEND_API_KEY` / `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` or `FORMSPREE_ENDPOINT`
