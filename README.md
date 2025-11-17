# AI Code Next Template

A production-ready **pnpm monorepo** template with Next.js 16, TypeScript, and Tailwind CSS 4. Features beautiful UI components, shared utilities, and zero-config setup.

## Features

- 📦 **pnpm Workspaces** - Efficient monorepo with shared packages
- ⚛️ **Next.js 16** - App Router, Server Components, Turbopack
- 🎨 **Tailwind CSS 4** - Shared component library with beautiful UI
- 📘 **TypeScript** - Full type safety across all packages
- 🧪 **Cypress** - E2E testing configured and ready
- 🚀 **Zero Warnings** - Clean builds out of the box

## Project Structure

```
ai-code-next-template/
├── apps/
│   └── web/                 # Next.js application
├── packages/
│   ├── ui/                  # React components with Tailwind
│   └── utils/               # TypeScript utilities
├── pnpm-workspace.yaml      # Workspace configuration
└── package.json             # Root scripts
```

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+

Install pnpm if you haven't:
```bash
npm install -g pnpm
```

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
pnpm dev              # Start Next.js dev server
pnpm build            # Build all packages and apps
pnpm build:packages   # Build packages only
pnpm build:web        # Build web app only
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm test:e2e         # Run Cypress tests
pnpm clean            # Clean all build artifacts
```

## Packages

### @repo/ui

Reusable React components with Tailwind CSS:
- `Button` - Multiple variants and sizes
- `Card` - Content container with optional title/description

```tsx
import { Button, Card } from "@repo/ui";

<Button variant="primary" size="lg">Click Me</Button>
<Card title="Hello">Content here</Card>
```

### @repo/utils

TypeScript utility functions:
- `formatDate()` - Format dates for display
- `capitalize()` - Capitalize first letter
- `truncate()` - Truncate strings with ellipsis

```ts
import { formatDate, capitalize } from "@repo/utils";

formatDate(new Date());  // "November 17, 2025"
capitalize("hello");     // "Hello"
```

## Adding a New Package

1. Create package directory:
```bash
mkdir -p packages/my-package/src
```

2. Add `package.json`:
```json
{
  "name": "@repo/my-package",
  "version": "0.0.0",
  "private": true,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts"
}
```

3. Install in apps:
```bash
pnpm add @repo/my-package --filter @repo/web
```

## Monorepo Benefits

- **Code Reuse** - Share components and utilities across apps
- **Single Source of Truth** - Centralized dependencies and configuration
- **Type Safety** - TypeScript types work seamlessly across packages
- **Fast Builds** - pnpm's efficient caching and linking
- **Easy Refactoring** - Changes propagate across the monorepo

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.0.3 | React framework |
| React | 19.2.0 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Styling |
| pnpm | 9.x | Package manager |
| Cypress | 15.6.0 | E2E testing |

## Development Notes

- All components are **Server Components** by default (add `'use client'` when needed)
- Uses **system fonts** to avoid external dependencies
- Tailwind styles are shared via `@repo/ui/styles.css`
- Package builds output to `dist/` directories

## Customization

1. Update package names in `package.json` files
2. Modify metadata in `apps/web/app/layout.tsx`
3. Update page content in `apps/web/app/page.tsx`
4. Add your components to `packages/ui/src/`
5. Add your utilities to `packages/utils/src/`

## Testing

```bash
# Run E2E tests in headless mode
pnpm test:e2e:headless

# Open Cypress GUI
pnpm --filter @repo/web cypress:open
```

## Building for Production

```bash
# Build all packages and apps
pnpm build

# Build packages first, then web app
pnpm build:packages
pnpm build:web

# Start production server
pnpm start
```

## Troubleshooting

**Build fails with module not found:**
- Run `pnpm install` to ensure workspace links are created
- Rebuild packages: `pnpm build:packages`

**TypeScript errors in IDE:**
- Restart TypeScript server
- Ensure packages are built: `pnpm build:packages`

**Cypress GUI crashes:**
- Use headless mode: `pnpm test:e2e:headless`

## License

MIT - Use freely for any project
