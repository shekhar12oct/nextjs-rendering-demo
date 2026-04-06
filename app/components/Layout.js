import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                N
              </div>
              <span className="font-bold text-lg hidden sm:inline bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                Next.js Demo
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                href="/"
                className="px-3 sm:px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/csr"
                className="px-3 sm:px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                CSR
              </Link>
              <Link
                href="/ssr"
                className="px-3 sm:px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                SSR
              </Link>
              <Link
                href="/ssg"
                className="px-3 sm:px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                SSG
              </Link>
              <Link
                href="/isr"
                className="px-3 sm:px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                ISR
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Next.js Demo</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                A production-grade application showcasing all rendering patterns in Next.js 16.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Resources</h3>
              <ul className="text-gray-600 dark:text-gray-400 text-sm space-y-2">
                <li>
                  <a href="https://nextjs.org" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Next.js
                  </a>
                </li>
                <li>
                  <a href="https://vercel.com" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Vercel
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Rendering Modes</h3>
              <ul className="text-gray-600 dark:text-gray-400 text-sm space-y-2">
                <li>CSR - Client-Side Rendering</li>
                <li>SSR - Server-Side Rendering</li>
                <li>SSG - Static Site Generation</li>
                <li>ISR - Incremental Static Regeneration</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-slate-700 pt-8 text-center text-gray-600 dark:text-gray-400 text-sm">
            <p>&copy; 2026 Next.js Rendering Demo. Built with Next.js 16 and Tailwind CSS.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
