import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        {/* Header */}
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
          Next.js AI Template
        </h1>

        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
          A minimal Next.js template optimized for AI-driven development
        </p>

        {/* Feature List */}
        <div className="space-y-4 mb-12 text-left bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
            Features
          </h2>
          <ul className="space-y-3 text-slate-600 dark:text-slate-400">
            <li className="flex items-start">
              <span className="text-blue-500 mr-3">✓</span>
              <span>Next.js 16 with App Router and Turbopack</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-3">✓</span>
              <span>TypeScript for type-safe development</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-3">✓</span>
              <span>Tailwind CSS 4 with CSS-first configuration</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-3">✓</span>
              <span>System fonts (no external font dependencies)</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-3">✓</span>
              <span>Cypress E2E testing configured</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-3">✓</span>
              <span>Clean build with zero errors/warnings</span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="space-y-4">
          <Link
            href="/about"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            View About Page
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-500">
            Start building your AI-driven project
          </p>
        </div>
      </div>
    </div>
  );
}
