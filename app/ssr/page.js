import Layout from "../components/Layout";

export default async function SsrPage() {
  const timestamp = new Date().toLocaleString();

  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
    {
      cache: "no-store",
    }
  );
  const data = await response.json();

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-purple-700">
            Server-Side Rendering
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            Content is rendered on the server for every request, ensuring fresh data on each load.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Rendering</p>
              <p className="font-bold text-purple-600">Server</p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Data Fetching</p>
              <p className="font-bold text-purple-600">Per Request</p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">SEO</p>
              <p className="font-bold text-green-600">Excellent</p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Freshness</p>
              <p className="font-bold text-green-600">Always New</p>
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mb-12 p-6 bg-purple-50 dark:bg-slate-800 rounded-lg border-l-4 border-purple-600">
          <h3 className="font-bold text-lg mb-3">Best For:</h3>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
            <li>Content that changes frequently</li>
            <li>Personalized user content</li>
            <li>SEO-critical pages</li>
            <li>Real-time data dashboards</li>
          </ul>
        </div>

        {/* Metadata */}
        <div className="mb-8 p-4 bg-gray-100 dark:bg-slate-700 rounded-lg font-mono text-sm">
          <p className="text-gray-600 dark:text-gray-400">Generated at: <span className="font-bold">{timestamp}</span></p>
          <p className="text-gray-600 dark:text-gray-400 mt-2">This page is rendered fresh on every request with no caching.</p>
        </div>

        {/* Data Display */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Posts ({data.length})</h2>
          <div className="grid gap-6">
            {data.map((post, index) => (
              <div
                key={post.id}
                className="p-6 border-2 border-gray-200 dark:border-slate-700 rounded-lg hover:border-purple-500 dark:hover:border-purple-400 transition-colors bg-white dark:bg-slate-800"
              >
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center font-bold text-purple-600">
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