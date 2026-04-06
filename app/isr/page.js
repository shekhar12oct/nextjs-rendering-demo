import Layout from "../components/Layout";

export const revalidate = 10;

export default async function IsrPage() {
  const timestamp = new Date().toLocaleString();

  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );
  const data = await response.json();

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-orange-700">
            Incremental Static Regeneration
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            Combines the best of SSG and SSR. Static pages that regenerate on demand with a revalidation interval.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-orange-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Initial Render</p>
              <p className="font-bold text-orange-600">Build Time</p>
            </div>
            <div className="p-4 bg-orange-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Revalidation</p>
              <p className="font-bold text-orange-600">10 Seconds</p>
            </div>
            <div className="p-4 bg-orange-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">SEO</p>
              <p className="font-bold text-green-600">Excellent</p>
            </div>
            <div className="p-4 bg-orange-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Freshness</p>
              <p className="font-bold text-green-600">Good</p>
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mb-12 p-6 bg-orange-50 dark:bg-slate-800 rounded-lg border-l-4 border-orange-600">
          <h3 className="font-bold text-lg mb-3">Best For:</h3>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
            <li>E-commerce product catalogs</li>
            <li>Blog posts with occasional updates</li>
            <li>Directory listings</li>
            <li>Content with moderate update frequency</li>
          </ul>
        </div>

        {/* Revalidation Info */}
        <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-blue-900 dark:text-blue-200">
          <p className="font-semibold mb-2">⏱️ Revalidation Every 10 Seconds</p>
          <p className="mb-3">This page is: </p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Pre-rendered at build time for instant loads</li>
            <li>Served as static HTML until revalidation period expires</li>
            <li>Regenerated in the background on the next request after 10 seconds</li>
            <li>Automatically updated without rebuilding the entire site</li>
          </ul>
        </div>

        {/* Cache Info */}
        <div className="mb-8 p-4 bg-gray-100 dark:bg-slate-700 rounded-lg font-mono text-sm">
          <p className="text-gray-600 dark:text-gray-400">Last Generated: <span className="font-bold">{timestamp}</span></p>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Refresh the page after 10 seconds to trigger revalidation</p>
        </div>

        {/* Data Display */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Posts ({data.length})</h2>
          <div className="grid gap-6">
            {data.map((post, index) => (
              <div
                key={post.id}
                className="p-6 border-2 border-gray-200 dark:border-slate-700 rounded-lg hover:border-orange-500 dark:hover:border-orange-400 transition-colors bg-white dark:bg-slate-800"
              >
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center font-bold text-orange-600">
                    {index + 1}
                  </span>
                  <div className="flex-grow">
                    <h3 className="font-bold text-lg mb-2">{post.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">User {post.userId} • Post #{post.id}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}