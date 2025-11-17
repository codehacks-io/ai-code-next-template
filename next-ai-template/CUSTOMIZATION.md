# Customization Guide

This guide will help you customize this template for your specific project. Follow these steps in order when starting a new project.

## Essential Changes (Required)

These changes must be made for every new project:

### 1. Update Package Name

**File:** `package.json`

```json
{
  "name": "next-ai-template",  // ← Change this to your project name
  "version": "0.1.0",
  "private": true,
  // ...
}
```

**Example:**
```json
{
  "name": "my-awesome-app",
  "version": "0.1.0",
  "private": true,
  // ...
}
```

### 2. Update Metadata

**File:** `app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: "Next.js AI Template",           // ← Change this
  description: "A minimal Next.js template optimized for AI-driven development",  // ← Change this
};
```

**Example:**
```typescript
export const metadata: Metadata = {
  title: "My Awesome App",
  description: "An amazing application that does incredible things",
};
```

### 3. Update Home Page Content

**File:** `app/page.tsx`

Replace the template content with your project-specific content:

```typescript
// Change the header
<h1 className="...">
  Next.js AI Template  // ← Change this
</h1>

// Change the description
<p className="...">
  A minimal Next.js template optimized for AI-driven development  // ← Change this
</p>

// Update or remove the features list
<ul className="...">
  {/* Update these features to match your project */}
</ul>
```

### 4. Update/Remove About Page

**File:** `app/about/page.tsx`

**Option A:** Update the content for your project
```typescript
<h1 className="...">
  About This Template  // ← Change to "About My App"
</h1>
```

**Option B:** Delete if not needed
```bash
rm -rf app/about
```

If you delete the about page, also remove the link from `app/page.tsx`:
```typescript
// Remove this link:
<Link href="/about" className="...">
  View About Page
</Link>
```

### 5. Update Cypress Tests

**File:** `cypress/e2e/routes.cy.ts`

Update the test routes to match your application:

```typescript
describe('Template Routes', () => {
  const routes = [
    '/',
    '/about'  // ← Update these routes to match your app
  ]
  // ...
```

Update test assertions:
```typescript
it('should have working navigation from home page', () => {
  cy.visit('/')

  // Update these to match your content
  cy.contains('View About Page').should('be.visible')
  cy.contains('Next.js AI Template').should('be.visible')
})
```

## Optional Changes

### Adding New Pages

**1. Create a new page:**

```bash
mkdir app/your-page
```

**2. Add page.tsx:**

```typescript
// app/your-page/page.tsx
export default function YourPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-bold mb-6">Your Page Title</h1>
        {/* Your content */}
      </div>
    </div>
  );
}
```

**3. Add to Cypress tests:**

```typescript
// cypress/e2e/routes.cy.ts
const routes = [
  '/',
  '/about',
  '/your-page'  // ← Add new route
]
```

### Adding Components

**1. Create components directory:**

```bash
mkdir -p app/components
```

**2. Create a component:**

```typescript
// app/components/YourComponent.tsx
export default function YourComponent() {
  return (
    <div className="...">
      {/* Component content */}
    </div>
  );
}
```

**3. Import and use:**

```typescript
// app/page.tsx
import YourComponent from "@/app/components/YourComponent";

export default function Home() {
  return (
    <div>
      <YourComponent />
    </div>
  );
}
```

### Using Client Components

By default, all components are Server Components. Use 'use client' when you need:
- React hooks (useState, useEffect, etc.)
- Browser APIs
- Event handlers
- Third-party libraries that require client-side JavaScript

**Example:**

```typescript
// app/components/Counter.tsx
'use client'

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

### Customizing Styles

#### Global Styles

**File:** `app/globals.css`

Add your custom CSS variables and styles:

```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;

  /* Add your custom variables */
  --primary: #3b82f6;
  --secondary: #8b5cf6;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);

  /* Add custom theme colors */
  --color-primary: var(--primary);
  --color-secondary: var(--secondary);
}

/* Add custom animations */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fadeIn {
  animation: fadeIn 0.5s ease-in-out;
}
```

#### Tailwind Classes

Use Tailwind's utility classes for styling:

```typescript
<div className="bg-blue-500 text-white p-4 rounded-lg hover:bg-blue-600 transition-colors">
  Styled with Tailwind
</div>
```

### Adding External Fonts (Not Recommended)

While this template uses system fonts to avoid issues, you can add external fonts if needed:

**Option 1: Local Font Files (Recommended)**

```bash
# Create fonts directory
mkdir -p public/fonts

# Add your font files to public/fonts/
# YourFont-Regular.woff2
# YourFont-Bold.woff2
```

```css
/* app/globals.css */
@font-face {
  font-family: 'YourFont';
  src: url('/fonts/YourFont-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

body {
  font-family: 'YourFont', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

**Option 2: Google Fonts (May cause build issues)**

Only use if you understand the risks (network errors, build failures).

```typescript
// app/layout.tsx
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
```

### Environment Variables

**1. Create .env.local:**

```bash
# .env.local (never commit this file)
NEXT_PUBLIC_API_URL=http://localhost:3001
DATABASE_URL=postgresql://...
SECRET_KEY=your-secret-key
```

**2. Use in your app:**

```typescript
// Client-side (must start with NEXT_PUBLIC_)
const apiUrl = process.env.NEXT_PUBLIC_API_URL

// Server-side only
const dbUrl = process.env.DATABASE_URL
```

### Adding API Routes

**1. Create API route:**

```bash
mkdir -p app/api/hello
```

```typescript
// app/api/hello/route.ts
import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ message: 'Hello from API' })
}

export async function POST(request: Request) {
  const body = await request.json()
  return NextResponse.json({ received: body })
}
```

**2. Use from client component:**

```typescript
'use client'

import { useEffect, useState } from 'react'

export default function ApiExample() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch('/api/hello')
      .then(res => res.json())
      .then(setData)
  }, [])

  return <div>{data?.message}</div>
}
```

## Checklist for New Projects

Use this checklist when starting a new project:

- [ ] Update `package.json` name
- [ ] Update metadata in `app/layout.tsx`
- [ ] Update home page content in `app/page.tsx`
- [ ] Update or remove about page
- [ ] Update Cypress tests for your routes
- [ ] Run `npm install` to install dependencies
- [ ] Run `npm run dev` to verify everything works
- [ ] Run `npm run build` to ensure clean build
- [ ] Run `npm run test:e2e:headless` to verify tests pass
- [ ] Update this README.md with project-specific information
- [ ] Delete or update CUSTOMIZATION.md (this file)
- [ ] Update .gitignore if needed
- [ ] Initialize git repository if needed: `git init`

## AI Agent Prompts

When working with AI agents on this template, use these prompts:

### Initial Setup
```
This is a Next.js 16 project with TypeScript and Tailwind CSS 4. Key points:
- All components are Server Components by default
- Use system fonts (no Google Fonts)
- Use Tailwind classes or inline styles (no styled-jsx)
- Cypress is configured for E2E testing
- Run `npm run build` to verify changes compile without errors
- Visit all routes to catch runtime errors
```

### Adding Features
```
Add a new [feature] to this Next.js project. Remember:
- Use Server Components unless you need client-side interactivity
- Add 'use client' directive if using React hooks or event handlers
- Update Cypress tests in cypress/e2e/routes.cy.ts for new routes
- Keep styling consistent with existing pages
- Test all changes by running npm run build
```

### Debugging
```
Debug [issue] in this Next.js project. This project uses:
- Next.js 16 with App Router
- Tailwind CSS 4 (CSS-first with @import)
- TypeScript
- Server Components (no 'use client' unless needed)
- System fonts (no external font loading)

Run these commands to verify:
1. npm run build (check for build errors)
2. npm run dev (check runtime errors)
3. npm run test:e2e:headless (run E2E tests)
```

## Common Issues and Solutions

### Issue: Build Warnings

**Symptom:** Build completes but shows warnings

**Solution:** Run `npm run build` and fix all warnings. This template should build with zero warnings.

### Issue: Cypress Tests Fail

**Symptom:** Tests fail when you run `npm run test:e2e:headless`

**Solution:**
1. Make sure dev server is not running
2. Check that test routes in `cypress/e2e/routes.cy.ts` match your app
3. Update test assertions to match your content

### Issue: TypeScript Errors

**Symptom:** Red squiggly lines in VS Code

**Solution:**
1. Run `npm install` to ensure all types are installed
2. Restart TypeScript server in VS Code
3. Check `tsconfig.json` for correct configuration

## Next Steps

After customizing this template:

1. **Delete unnecessary files:**
   - Remove `CUSTOMIZATION.md` (this file) once you're done
   - Update `README.md` with project-specific information

2. **Set up your development environment:**
   - Configure ESLint rules if needed
   - Add Prettier for code formatting
   - Set up pre-commit hooks with Husky

3. **Plan your application:**
   - Define your routes and pages
   - Plan your component structure
   - Set up your data fetching strategy

4. **Start building!**
