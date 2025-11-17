# Next.js AI Template

A minimal Next.js template specifically optimized for AI-driven development. This template includes all the essential configurations and best practices to get started quickly without common pitfalls.

## Features

- **Next.js 16** - Latest version with App Router, Server Components, and Turbopack
- **TypeScript** - Full type safety across the application
- **Tailwind CSS 4** - CSS-first configuration with system fonts (no external dependencies)
- **Cypress 15** - E2E testing framework with headless support
- **ESLint** - Code quality and consistency checks
- **Clean Build** - Zero errors and warnings out of the box

## Why This Template?

### 1. Optimized for AI Development
- **No Configuration Headaches**: Avoids common issues like Google Fonts network errors, styled-jsx in Server Components, and build warnings
- **Testing Built-In**: Cypress E2E testing catches runtime errors that compile-time checks miss
- **Minimal Boilerplate**: Less code to delete means AI agents can focus on building features

### 2. Production-Ready Setup
- **System Fonts Only**: No external font loading that can cause TLS/network issues
- **CSS-First Tailwind**: Using Tailwind CSS 4's `@import` syntax for cleaner configuration
- **Server Components by Default**: All components are Server Components unless explicitly marked as client components

### 3. Battle-Tested
This template was created after building a production Next.js application and encountering (and solving) common issues:
- styled-jsx errors in Server Components
- Google Fonts build failures
- Cypress GUI crashes in headless environments
- Build warnings and errors

## Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your app.

### Available Scripts

- `npm run dev` - Start development server with Turbopack (fast refresh)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint checks
- `npm run test:e2e` - Run Cypress E2E tests
- `npm run test:e2e:headless` - Run Cypress in headless mode
- `npm run cypress:open` - Open Cypress GUI (requires display)

## Project Structure

```
next-ai-template/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── globals.css            # Global styles with Tailwind imports
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
├── cypress/
│   ├── e2e/
│   │   └── routes.cy.ts       # E2E tests
│   └── support/
│       ├── commands.ts        # Custom Cypress commands
│       └── e2e.ts             # Cypress support file
├── cypress.config.ts          # Cypress configuration
├── next.config.ts             # Next.js configuration
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## Testing

### Cypress E2E Testing

This template includes Cypress for end-to-end testing, which is crucial for catching runtime errors that TypeScript can't detect.

**Run tests in headless mode (recommended for CI/CD):**
```bash
npm run test:e2e:headless
```

**Open Cypress GUI (requires display):**
```bash
npm run cypress:open
```

**Manual testing with curl (alternative for headless environments):**
```bash
# Start dev server
npm run dev &

# Test routes
curl -f http://localhost:3000 && echo "✓ Home page"
curl -f http://localhost:3000/about && echo "✓ About page"
```

### Test Coverage

The included Cypress tests verify:
- All routes load without errors
- No critical console errors occur
- Navigation works correctly
- Pages render expected content

## Customization

Before starting your project, see [CUSTOMIZATION.md](./CUSTOMIZATION.md) for a detailed guide on:
- What to rename (package name, metadata, etc.)
- How to add new pages
- How to customize styling
- Common modifications

## Key Technical Decisions

### 1. System Fonts Instead of Google Fonts

**Why:** Google Fonts can cause build failures due to network/TLS issues, especially in containerized or headless environments.

**Implementation:**
```css
/* app/globals.css */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
}
```

### 2. Tailwind CSS 4 with CSS-First Configuration

**Why:** Cleaner, more maintainable than traditional JavaScript configuration.

**Implementation:**
```css
/* app/globals.css */
@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
}
```

### 3. No styled-jsx

**Why:** styled-jsx in Server Components causes "Invalid import 'client-only'" errors.

**Alternative:** Use inline styles or Tailwind classes:
```tsx
{/* Good: Inline style */}
<div style={{ animationDelay: '2s' }} />

{/* Good: Tailwind classes */}
<div className="delay-200" />

{/* Bad: styled-jsx in Server Component */}
<style jsx>{`...`}</style>
```

### 4. All Components are Server Components by Default

**Why:** Better performance, smaller bundle size, simpler mental model.

**When to use 'use client':**
- Components using React hooks (useState, useEffect, etc.)
- Components using browser APIs
- Components with event handlers (onClick, onChange, etc.)
- Third-party components that require client-side JavaScript

## Troubleshooting

### Build Errors

**Error:** `Failed to fetch font from Google Fonts`
- **Cause:** External font loading
- **Solution:** This template uses system fonts. If you add Google Fonts, consider local hosting.

**Error:** `Invalid import 'client-only'` (styled-jsx)
- **Cause:** Using styled-jsx in Server Components
- **Solution:** Use Tailwind classes or inline styles instead

### Testing Issues

**Cypress GUI crashes**
- **Cause:** Headless environment without display/GPU
- **Solution:** Use `npm run test:e2e:headless` or curl-based testing

## Version Information

- Next.js: 16.0.3
- React: 19.2.0
- TypeScript: 5.x
- Tailwind CSS: 4.x
- Cypress: 15.6.0

## License

MIT - Feel free to use this template for any project.

## Contributing

This template was created based on lessons learned from AI-driven development. If you encounter issues or have improvements, please share them!
