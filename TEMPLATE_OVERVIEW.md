# Next.js CodeHacks Template - Overview

A production-ready Next.js 16 template extracted from a real production application, containing all the essential features and best practices for building modern web applications.

## 🎯 What Makes This Template Special

This isn't just another boilerplate. It's a **battle-tested template** extracted from a production chess training application, keeping all the infrastructure goodness while removing domain-specific complexity.

## ✨ Features Included

### 🌐 Internationalization (i18n)
- **Full bilingual support** (English & Spanish) using `next-intl`
- **Localized images** - Different images per language
- **Localized OG tags** - Social sharing images per language
- **Type-safe translations** - No missing translation keys
- **SEO optimized** - Proper meta tags for each language

### 📊 Analytics & Tracking
- **Google Tag Manager (GTM)** integration
- **Google Analytics 4 (GA4)** ready
- **Event tracking** - CTA clicks, navigation, language switches
- **Page view tracking** - Automatic client-side navigation tracking
- **Type-safe events** - Fully typed analytics events
- **Complete setup guide** - Step-by-step GTM & GA4 configuration

### 🏗️ Monorepo Structure
- **pnpm workspaces** - Fast, disk-efficient package manager
- **Shared packages** - Reusable utilities and components
- **Type-safe** - Strict TypeScript across all packages
- **@template/core** - String, date, and utility functions
- **@template/ui** - Shared React components (Button, Card)

### 🎨 Beautiful Design
- **Tailwind CSS v4** - Latest version with modern features
- **Dark mode ready** - Full dark mode support
- **Neutral blue theme** - Professional, clean design
- **Responsive** - Mobile-first design
- **Accessible** - ARIA labels, semantic HTML

### 🔧 Developer Experience
- **TypeScript strict mode** - Maximum type safety
- **No 'any' types** - Proper typing throughout
- **Version label** - See version & environment at a glance
- **Hot reload** - Instant feedback during development
- **Clear structure** - Easy to navigate and understand

### 🚀 Production Ready
- **Environment configs** - Separate dev/production configs
- **Build optimization** - Next.js 16 with App Router
- **SEO optimized** - Meta tags, OG tags, structured data
- **Performance** - Optimized for Core Web Vitals
- **Security** - No hardcoded secrets, env-based config

## 📁 Project Structure

```
.next-js-codehacks-template/
├── apps/
│   └── web/                           # Main Next.js application
│       ├── app/
│       │   ├── [locale]/              # Locale-based routing
│       │   │   ├── layout.tsx         # Root layout
│       │   │   └── page.tsx           # Home page
│       │   └── globals.css            # Global styles
│       ├── components/
│       │   ├── Analytics.tsx          # GTM integration
│       │   ├── HomePage.tsx           # Main page component
│       │   ├── LanguageSwitcher.tsx   # Language toggle
│       │   └── VersionLabel.tsx       # Version display
│       ├── i18n/
│       │   ├── messages/
│       │   │   ├── en.json           # English translations
│       │   │   └── es.json           # Spanish translations
│       │   ├── request.ts            # i18n request handler
│       │   └── routing.ts            # Locale routing config
│       ├── lib/
│       │   ├── analytics.ts          # Analytics utilities
│       │   └── version.ts            # Version utilities
│       ├── public/
│       │   └── images/
│       │       ├── en/               # English images
│       │       └── es/               # Spanish images
│       ├── types/
│       │   └── window.d.ts           # Global type definitions
│       ├── middleware.ts             # Next.js middleware
│       ├── next.config.ts            # Next.js config
│       ├── package.json              # App dependencies
│       └── tsconfig.json             # TypeScript config
│
├── packages/
│   ├── core/                         # Shared utilities
│   │   ├── src/
│   │   │   ├── utils/
│   │   │   │   ├── strings.ts       # String utilities
│   │   │   │   └── dates.ts         # Date utilities
│   │   │   └── index.ts             # Package exports
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── ui/                           # Shared UI components
│       ├── src/
│       │   ├── components/
│       │   │   ├── Button.tsx       # Button component
│       │   │   └── Card.tsx         # Card component
│       │   └── index.ts             # Package exports
│       ├── package.json
│       └── tsconfig.json
│
├── package.json                      # Root package.json
├── pnpm-workspace.yaml               # Monorepo config
├── tsconfig.json                     # Base TypeScript config
├── README.md                         # Main README
├── QUICK_START.md                    # Quick start guide
└── TEMPLATE_OVERVIEW.md              # This file
```

## 🎓 Key Concepts

### Internationalization Flow

1. URL determines locale: `/` = English, `/es` = Spanish
2. Middleware intercepts request, sets locale
3. Layout loads correct translation file
4. Components use `useTranslations()` hook
5. Images loaded from locale-specific folders

### Analytics Flow

1. GTM script injected in production only
2. Events tracked via dataLayer
3. GTM forwards to GA4
4. Type-safe event definitions
5. Development logging for debugging

### Package Usage

```typescript
// Using @template/core
import { capitalize, formatDate } from '@template/core';

const title = capitalize('hello world');  // "Hello world"
const date = formatDate(new Date());      // "2024-01-15"

// Using @template/ui
import { Button, Card } from '@template/ui';

<Button variant="primary">Click me</Button>
<Card padding="lg">Content</Card>
```

## 🎯 What Was Removed from Original

The original application was a chess training platform. We removed:
- Chess board rendering logic
- Game state management (coordinates, moves)
- Chess-specific hooks (useCoordinateGame, useBoardLayout)
- Chess pieces SVGs and visualizations
- Domain-specific business logic
- Amber/orange color scheme (replaced with neutral blue)

## ✅ What Was Kept

Everything production-ready:
- Complete i18n setup with examples
- Full analytics integration
- Monorepo structure
- Version labeling system
- Environment configuration
- Type safety throughout
- Build and deployment configs
- Documentation and guides

## 📚 Included Documentation

1. **README.md** - Main project overview
2. **QUICK_START.md** - Get started in 5 minutes
3. **ANALYTICS_SETUP_GUIDE.md** - Complete GTM/GA4 setup
4. **TEMPLATE_OVERVIEW.md** - This file
5. **Package-specific READMEs** - In each image folder

## 🔄 Customization Points

### 1. Branding
- Change site name in `i18n/messages/*.json`
- Update colors in `app/globals.css`
- Replace logo icon in components

### 2. Content
- Edit translation files for your content
- Replace placeholder images
- Update meta descriptions

### 3. Features
- Add new pages in `app/[locale]/your-page/`
- Create new shared components in `packages/ui/`
- Add utilities in `packages/core/`

### 4. Analytics
- Configure your GTM container
- Set up custom events for your features
- Add conversion tracking

## 🚦 Getting Started

1. **Clone/Copy** this template
2. **Install** dependencies: `pnpm install`
3. **Configure** environment: Copy `.env.*.example` files
4. **Customize** branding and content
5. **Build** your features
6. **Deploy** to Vercel/Netlify/Cloudflare

See `QUICK_START.md` for detailed instructions.

## 🎁 What You Get

A template that would take **weeks to set up properly**:
- ✅ Monorepo configuration (1-2 days)
- ✅ i18n with next-intl (2-3 days)
- ✅ Analytics setup (1-2 days)
- ✅ Image localization (1 day)
- ✅ Type-safe everything (ongoing effort)
- ✅ Beautiful design (2-3 days)
- ✅ Documentation (1-2 days)

**Total saved: ~10-15 days of work**

Instead, you can start building features **immediately**.

## 🤝 Contributing

This is a template, not a library. Fork it, customize it, make it yours!

## 📄 License

MIT - Use it however you want!

---

**Built with ❤️ by CodeHacks**

Start shipping faster. Focus on your unique features, not boilerplate.
