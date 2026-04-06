import Layout from "../components/Layout";

export default async function SsgPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
    {
      cache: "force-cache",
    }
  );
  const data = await response.json();

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-700">
            Static Site Generation
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            Content is rendered once at build time and served as static HTML. Blazingly fast and ultra-scalable.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-green-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Rendering</p>
              <p className="font-bold text-green-600">Build Time</p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Data Fetching</p>
              <p className="font-bold text-green-600">Build Time</p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Performance</p>
              <p className="font-bold text-green-600">Best</p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Cost</p>
              <p className="font-bold text-green-600">Cheapest</p>
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mb-12 p-6 bg-green-50 dark:bg-slate-800 rounded-lg border-l-4 border-green-600">
          <h3 className="font-bold text-lg mb-3">Best For:</h3>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
            <li>Marketing websites and blogs</li>
            <li>Documentation sites</li>
            <li>E-commerce product pages</li>
            <li>Content that changes rarely</li>
          </ul>
        </div>

        {/* Note */}
        <div className="mb-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg text-yellow-800 dark:text-yellow-200">
          <p className="font-semibold mb-2">💡 Best viewed in production</p>
          <p>To experience true SSG, run <code className="bg-yellow-100 dark:bg-yellow-900 px-2 py-1 rounded">npm run build && npm run start</code></p>
        </div>

        {/* Data Display */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Posts ({data.length})</h2>
          <div className="grid gap-6">
            {data.map((post, index) => (
              <div
                key={post.id}
                className="p-6 border-2 border-gray-200 dark:border-slate-700 rounded-lg hover:border-green-500 dark:hover:border-green-400 transition-colors bg-white dark:bg-slate-800"
              >
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center font-bold text-green-600">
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