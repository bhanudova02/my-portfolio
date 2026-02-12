export default function BlogPostPage({ post }) {
  const formattedDate = post.published_date
    ? new Date(post.published_date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    : ""
  const contentBlocks = Array.isArray(post.content) ? post.content : []

  return (
    <main className="bg-gray-50">
      <section>
        <div className="py-14 md:py-20 w-[90%] max-w-4xl mx-auto">
          <p className="inline-flex rounded-xs bg-teal-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            {post.tag}
          </p>
          <h1 className="main-title-size font-extrabold text-zinc-800 mt-4 leading-tight">{post.title}</h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-zinc-500">
            <span>{formattedDate}</span>
            <span>•</span>
            <span>{post.read_time}</span>
          </div>
          <p className="mt-5 text-base text-zinc-600 leading-relaxed">{post.excerpt}</p>
        </div>
      </section>

      <section>
        <div className="pb-16 md:pb-20 w-[90%] max-w-4xl mx-auto">
          <article className="bg-white rounded-xs border border-gray-200 p-6 md:p-8 space-y-4">
            {contentBlocks.map((paragraph, index) => (
              <p key={`${post.slug}-${index}`} className="text-zinc-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
