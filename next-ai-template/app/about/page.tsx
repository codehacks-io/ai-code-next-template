import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 mb-8 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>

        {/* Header */}
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
          About This Template
        </h1>

        <div className="space-y-8">
          {/* Overview */}
          <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
              Overview
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              This is a minimal Next.js template specifically optimized for AI-driven development.
              It includes all the essential configurations and best practices learned from building
              production-ready applications with AI assistance.
            </p>
          </section>

          {/* Why This Template */}
          <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
              Why This Template?
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p>
                <strong className="text-slate-900 dark:text-slate-100">Zero Configuration Issues:</strong> {" "}
                Avoids common pitfalls like Google Fonts network errors, styled-jsx in Server Components,
                and build warnings that can slow down AI-driven development.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-slate-100">Testing Built-In:</strong> {" "}
                Cypress E2E testing is pre-configured and ready to catch runtime errors that
                compile-time checks might miss.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-slate-100">Clean Foundation:</strong> {" "}
                Minimal boilerplate means less code to delete and modify when starting a new project.
                AI agents can focus on building features instead of cleanup.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-slate-100">Modern Stack:</strong> {" "}
                Uses the latest versions of Next.js, React, TypeScript, and Tailwind CSS with
                best practices baked in.
              </p>
            </div>
          </section>

          {/* What's Included */}
          <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
              What's Included
            </h2>
            <ul className="space-y-3 text-slate-600 dark:text-slate-400">
              <li className="flex items-start">
                <span className="text-blue-500 mr-3 mt-1">→</span>
                <span><strong>Next.js 16:</strong> Latest version with App Router, Server Components, and Turbopack</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-3 mt-1">→</span>
                <span><strong>TypeScript:</strong> Full type safety across the entire application</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-3 mt-1">→</span>
                <span><strong>Tailwind CSS 4:</strong> CSS-first configuration with system fonts</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-3 mt-1">→</span>
                <span><strong>Cypress 15:</strong> E2E testing framework with headless support</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-3 mt-1">→</span>
                <span><strong>ESLint:</strong> Code quality and consistency checks</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-3 mt-1">→</span>
                <span><strong>Clean Build:</strong> Zero errors and warnings out of the box</span>
              </li>
            </ul>
          </section>

          {/* Getting Started */}
          <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
              Getting Started
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Check the README.md and CUSTOMIZATION.md files for detailed instructions on:
            </p>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400 list-disc list-inside ml-4">
              <li>Installation and setup</li>
              <li>Development workflow</li>
              <li>Testing with Cypress</li>
              <li>What to rename for your project</li>
              <li>Common customization tasks</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
