import Link from "next/link";
import Layout from "./components/Layout";

const renderingModes = [
  {
    slug: "csr",
    title: "Client-Side Rendering",
    shortTitle: "CSR",
    description: "Content is rendered in the browser using JavaScript. Best for interactive UIs and dynamic content.",
    color: "from-blue-500 to-blue-600",
    icon: "⚡",
    pros: ["Interactive", "Real-time updates", "No server load"],
    cons: ["Slower initial load", "Not SEO friendly", "Requires JavaScript"],
  },
  {
    slug: "ssr",
    title: "Server-Side Rendering",
    shortTitle: "SSR",
    description: "Content is rendered on the server for every request. Best for dynamic content that changes frequently.",
    color: "from-purple-500 to-purple-600",
    icon: "🚀",
    pros: ["SEO friendly", "Fast FCP", "Dynamic content"],
    cons: ["Higher server load", "Slower response time", "Harder to cache"],
  },
  {
    slug: "ssg",
    title: "Static Site Generation",
    shortTitle: "SSG",
    description: "Content is rendered at build time and served as static HTML. Best for content that changes rarely.",
    color: "from-green-500 to-green-600",
    icon: "📦",
    pros: ["Blazing fast", "CDN friendly", "No server load"],
    cons: ["Static content", "Slow rebuild", "Update delay"],
  },
  {
    slug: "isr",
    title: "Incremental Static Regeneration",
    shortTitle: "ISR",
    description: "Combines the best of SSG and SSR. Static pages regenerate on demand. Best for hybrid content.",
    color: "from-orange-500 to-orange-600",
    icon: "🔄",
    pros: ["Fast initial load", "Automatic updates", "Scalable"],
    cons: ["Complex setup", "Stale cache risk"],
  },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-6">
            Next.js Rendering Patterns
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Explore the four fundamental rendering strategies in Next.js 16. Understand when to use each pattern
            and build production-grade applications with optimal performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#modes"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Explore Modes
            </Link>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors"
            >
              Next.js Docs
            </a>
          </div>
        </div>
      </section>

      {/* Rendering Modes Grid */}
      <section id="modes" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4">Rendering Strategies</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
          Each rendering strategy has unique trade-offs. Choose based on your content type and use case.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {renderingModes.map((mode) => (
            <Link href={`/${mode.slug}`} key={mode.slug}>
              <div className="h-full p-8 rounded-xl border-2 border-gray-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-xl transition-all cursor-pointer bg-white dark:bg-slate-800/50">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{mode.icon}</span>
                  <h3 className="text-2xl font-bold">{mode.shortTitle}</h3>
                </div>
                <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">{mode.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{mode.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <h5 className="font-semibold text-green-600 dark:text-green-400 mb-2 text-sm">✓ Pros</h5>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      {mode.pros.map((pro) => (
                        <li key={pro}>• {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-red-600 dark:text-red-400 mb-2 text-sm">✗ Cons</h5>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      {mode.cons.map((con) => (
                        <li key={con}>• {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold">
                  View Demo <span className="ml-2">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-800 rounded-2xl max-w-6xl mx-auto mb-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl font-bold text-blue-600">4</p>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Rendering Modes</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-purple-600">16+</p>
            <p className="text-gray-600 dark:text-gray-400 mt-2">All Next.js Features</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-green-600">100%</p>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Production Ready</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-orange-600">∞</p>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Scalable</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
