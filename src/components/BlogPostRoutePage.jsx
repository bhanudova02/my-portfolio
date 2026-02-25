import { useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import BlogPostPage from "./BlogPostPage"
import RouteNotFoundView from "./RouteNotFoundView"
import { getBlogBySlug } from "../lib/blogs"

function toIsoDate(dateString) {
  const parsed = new Date(dateString)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString()
}

export default function BlogPostRoutePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const post = slug ? getBlogBySlug(slug) : null

  useEffect(() => {
    if (!post) return

    const siteUrl = window.location.origin
    const postUrl = `${siteUrl}/blog/${post.slug}`
    const publishedAt = toIsoDate(post.date)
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

    const scriptId = "blog-post-ld-json"
    const existingScript = document.getElementById(scriptId)
    if (existingScript) existingScript.remove()

    const script = document.createElement("script")
    script.id = scriptId
    script.type = "application/ld+json"
    script.text = JSON.stringify(schema)
    document.head.appendChild(script)

    return () => {
      const current = document.getElementById(scriptId)
      if (current) current.remove()
    }
  }, [post])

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
