'use client';

import { useEffect, useState } from 'react';
import Layout from '../components/Layout';

export default function CsrPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-700">
            Client-Side Rendering
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            Content is fetched and rendered in the browser using JavaScript.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Rendering</p>
              <p className="font-bold text-blue-600">Browser</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Data Fetching</p>
              <p className="font-bold text-blue-600">Client-side</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">SEO</p>
              <p className="font-bold text-red-600">Poor</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Speed</p>
              <p className="font-bold text-yellow-600">Slower</p>
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mb-12 p-6 bg-blue-50 dark:bg-slate-800 rounded-lg border-l-4 border-blue-600">
          <h3 className="font-bold text-lg mb-3">Best For:</h3>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
            <li>Highly interactive dashboards</li>
            <li>Real-time updates and chat applications</li>
            <li>Single-page applications (SPAs)</li>
            <li>User-specific content</li>
          </ul>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            <p className="ml-4 text-gray-600 dark:text-gray-400">Fetching posts from client...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400">
            Error: {error}
          </div>
        )}

        {/* Data Display */}
        {data && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Posts ({data.length})</h2>
            <div className="grid gap-6">
              {data.map((post, index) => (
                <div
                  key={post.id}
                  className="p-6 border-2 border-gray-200 dark:border-slate-700 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 transition-colors bg-white dark:bg-slate-800"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center font-bold text-blue-600">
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
        )}
      </div>
    </Layout>
  );
}