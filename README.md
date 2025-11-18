# Next.js CodeHacks Template

A production-ready Next.js template with everything you need to ship fast.

## Features

- ✅ **Next.js 16** with App Router
- ✅ **TypeScript** strict mode
- ✅ **Tailwind CSS v4** for styling
- ✅ **Monorepo** structure with pnpm workspaces
- ✅ **Internationalization** (i18n) with next-intl (English & Spanish)
- ✅ **Google Analytics 4** & **Google Tag Manager** integration
- ✅ **Version label** component for easy debugging
- ✅ **Image localization** examples
- ✅ **OG tags** localization for social sharing
- ✅ **Dark mode** support
- ✅ **Responsive** design
- ✅ **SEO** optimized

## Project Structure

```
.next-js-codehacks-template/
├── apps/
│   └── web/                    # Main Next.js application
│       ├── app/                # App Router
│       ├── components/         # React components
│       ├── lib/                # Utilities
│       ├── i18n/               # Internationalization
│       └── public/             # Static assets
├── packages/
│   ├── core/                   # Shared utilities
│   └── ui/                     # Shared UI components
└── package.json                # Root package.json
```

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Set Up Environment Variables

Copy the development environment file and configure:

```bash
cd apps/web
cp .env.development.example .env.development
```

Edit `.env.development` and set:
- `NEXT_PUBLIC_BASE_URL`: Your site URL
- `NEXT_PUBLIC_GTM_ID`: Your Google Tag Manager ID (optional)

### 3. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
pnpm build
```

## Internationalization (i18n)

This template includes bilingual support (English & Spanish) using `next-intl`.

### Adding a New Language

1. Add the locale to `apps/web/i18n/routing.ts`
2. Create translation file: `apps/web/i18n/messages/{locale}.json`
3. Add localized images to `apps/web/public/images/{locale}/`

### Translation Files

Located in `apps/web/i18n/messages/`:
- `en.json` - English translations
- `es.json` - Spanish translations

## Google Analytics Setup

See `apps/web/ANALYTICS_SETUP_GUIDE.md` for detailed instructions on setting up GA4 and GTM.

## Customization

### Change Colors

Edit `apps/web/app/globals.css` to customize your color scheme.

### Add Pages

Create new routes in `apps/web/app/[locale]/your-page/page.tsx`

### Add Components

- Shared components: `packages/ui/src/components/`
- App-specific components: `apps/web/components/`

### Add Utilities

- Shared utilities: `packages/core/src/`
- App-specific utilities: `apps/web/lib/`

## Deployment

This template is ready to deploy to:
- **Vercel** (recommended)
- **Netlify**
- **Cloudflare Workers** (see `apps/web` for configuration)

## License

MIT
