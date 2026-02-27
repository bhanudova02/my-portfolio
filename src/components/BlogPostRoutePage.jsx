import { useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import BlogPostPage from "./BlogPostPage"
import RouteNotFoundView from "./RouteNotFoundView"
import { getBlogBySlug } from "../lib/blogs"
import { applySeo, setJsonLd } from "../lib/seo"

function toIsoDate(dateString) {
  const parsed = new Date(dateString)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString()
}

export default function BlogPostRoutePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const post = slug ? getBlogBySlug(slug) : null

  useEffect(() => {
    if (!post) {
      applySeo({
        title: "Blog Not Found | Bhanu Dova",
        description: "The requested Shopify article is not available.",
        path: `/blog/${slug || ""}`,
        robots: "noindex, follow",
      })
      setJsonLd("blog-post-ld-json", null)
      return
    }

    const postPath = `/blog/${post.slug}`
    const postUrl = `https://bhanudova.in${postPath}`
    const publishedAt = toIsoDate(post.date)

    applySeo({
      title: `${post.title} | Bhanu Dova`,
      description: post.excerpt,
      path: postPath,
      type: "article",
      keywords: post.keywords || [],
    })

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      mainEntityOfPage: postUrl,
      url: postUrl,
      author: {
        "@type": "Person",
        name: post.author || "Bhanu Dova",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: Number(Number(post.rating || 0).toFixed(1)),
        ratingCount: Number(post.ratingCount || 0),
        bestRating: 5,
        worstRating: 1,
      },
    }

    if (publishedAt) {
      schema.datePublished = publishedAt
      schema.dateModified = publishedAt
    }

    setJsonLd("blog-post-ld-json", schema)

    return () => {
      setJsonLd("blog-post-ld-json", null)
    }
  }, [post, slug])

  if (!post) {
    return (
      <RouteNotFoundView
        title="Blog not found"
        message="The requested article does not exist."
        buttonLabel="Go to Blog"
        onAction={() => navigate("/blog")}
      />
    )
  }

  return <BlogPostPage post={post} />
}
