import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchBlogs } from "../lib/api";

export default function BlogPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadBlogs = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const data = await fetchBlogs();
        if (isMounted) setPosts(data);
      } catch (error) {
        if (isMounted) setErrorMessage(error.message || "Failed to load blogs.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadBlogs();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="bg-gray-50">
      <section>
        <div className="pt-8 pb-14 md:py-14 lg:py-[72px] w-[90%] max-w-6xl mx-auto text-center">
          <p className="inline-flex rounded-xs bg-teal-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            Blog
          </p>
          <h1 className="main-title-size font-extrabold text-zinc-800 mt-4">Latest Shopify Section Insights</h1>
          <p className="mt-4 text-sm md:text-base text-zinc-600 max-w-2xl mx-auto">
            Short practical articles on Liquid sections, UI patterns, and custom Shopify implementation.
          </p>
        </div>
      </section>

      <section>
        <div className="pb-14 md:pb-20 w-[90%] max-w-6xl mx-auto">
          {isLoading ? (
            <p className="text-sm text-zinc-500">Loading blogs...</p>
          ) : null}
          {errorMessage ? (
            <p className="text-sm text-red-600 mb-4">{errorMessage}</p>
          ) : null}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <button
                key={post.id || post.slug}
                type="button"
                onClick={() => navigate(`/blog/${post.slug}`)}
                className="w-full text-left rounded-xs bg-white p-5 border border-gray-200 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="inline-flex rounded-xs bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
                      {post.tag}
                    </span>
                    <p className="text-xs text-zinc-500">{post.read_time}</p>
                  </div>
                  <img src={post.image_url || "/logo.png"} alt={post.title} className="h-16 w-24 rounded-xs object-cover" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-zinc-800">{post.title}</h2>
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{post.excerpt}</p>
                <span className="inline-block mt-5 text-sm font-semibold text-teal-700">
                  Read Article
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
