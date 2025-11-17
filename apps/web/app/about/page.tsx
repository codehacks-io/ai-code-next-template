import Link from "next/link";
import { Button, Card } from "@repo/ui";
import { capitalize } from "@repo/utils";

export default function About() {
  const features = [
    { name: "monorepo", icon: "📦" },
    { name: "workspaces", icon: "🔗" },
    { name: "components", icon: "🎨" },
    { name: "utilities", icon: "🔧" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950">
      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Back Button */}
        <Link href="/">
          <Button variant="outline" size="sm" className="mb-8">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Button>
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
            About This Template
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            A modern monorepo structure for scalable applications
          </p>
        </div>

        {/* Overview */}
        <div className="mb-12">
          <Card title="What is this?" className="mb-8">
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              This is a production-ready monorepo template powered by <strong>pnpm workspaces</strong>.
              It demonstrates best practices for building scalable applications with shared component
              libraries and utility functions.
            </p>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card title="🎯 Monorepo Benefits">
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>• Shared code across multiple apps</li>
                <li>• Centralized dependency management</li>
                <li>• Consistent tooling and configuration</li>
                <li>• Easier refactoring and testing</li>
              </ul>
            </Card>

            <Card title="⚡ pnpm Advantages">
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>• 3x faster than npm/yarn</li>
                <li>• Efficient disk space usage</li>
                <li>• Built-in workspace support</li>
                <li>• Strict dependency isolation</li>
              </ul>
            </Card>
          </div>
        </div>

        {/* Package Structure */}
        <Card title="Package Structure" className="mb-12">
          <div className="space-y-4">
            <div className="flex items-start">
              <code className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded font-mono text-sm font-semibold">
                apps/web
              </code>
              <p className="ml-4 text-slate-600 dark:text-slate-400 text-sm">
                Next.js application (this site)
              </p>
            </div>
            <div className="flex items-start">
              <code className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded font-mono text-sm font-semibold">
                packages/ui
              </code>
              <p className="ml-4 text-slate-600 dark:text-slate-400 text-sm">
                Reusable React components with Tailwind
              </p>
            </div>
            <div className="flex items-start">
              <code className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded font-mono text-sm font-semibold">
                packages/utils
              </code>
              <p className="ml-4 text-slate-600 dark:text-slate-400 text-sm">
                TypeScript utility functions
              </p>
            </div>
          </div>
        </Card>

        {/* Demo: Capitalize Function */}
        <Card title="Live Demo: Utility Functions" className="mb-12">
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            The <code className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded">capitalize</code> function from <code className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded">@repo/utils</code>:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 rounded-lg text-center"
              >
                <div className="text-3xl mb-2">{feature.icon}</div>
                <div className="font-semibold text-slate-900 dark:text-slate-100">
                  {capitalize(feature.name)}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Getting Started */}
        <Card title="Getting Started">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">1. Install Dependencies</h4>
              <code className="block px-4 py-3 bg-slate-900 dark:bg-slate-950 text-green-400 rounded-lg text-sm font-mono">
                pnpm install
              </code>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">2. Start Development</h4>
              <code className="block px-4 py-3 bg-slate-900 dark:bg-slate-950 text-green-400 rounded-lg text-sm font-mono">
                pnpm dev
              </code>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">3. Build All Packages</h4>
              <code className="block px-4 py-3 bg-slate-900 dark:bg-slate-950 text-green-400 rounded-lg text-sm font-mono">
                pnpm build
              </code>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link href="/">
            <Button variant="primary" size="lg">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
