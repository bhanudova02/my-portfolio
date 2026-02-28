import { useEffect, useState, useRef } from "react"
import { useNavigate, useParams } from "react-router-dom"
import BlogPostPage from "./BlogPostPage"
import RouteNotFoundView from "./RouteNotFoundView"
import { getBlogBySlug } from "../lib/blogs"
import { applySeo, setJsonLd } from "../lib/seo"
import { SiGoogletranslate } from "react-icons/si"
import { FaCheck } from "react-icons/fa"

function toIsoDate(dateString) {
  const parsed = new Date(dateString)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString()
}

function BlogPostRoute() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const post = slug ? getBlogBySlug(slug) : null
  const [showLangMenu, setShowLangMenu] = useState(false)
  const [currentLang, setCurrentLang] = useState("English")
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowLangMenu(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    if (!post) {
      applySeo({
        title: "bhanudova.in",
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
      title: "bhanudova.in",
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

  const languages = ["English", "Telugu", "Hindi"]

  return (
    <>
      <BlogPostPage post={post} currentLang={currentLang} />
      
      {/* Floating Translate Button & Menu */}
      <div className="fixed right-5 bottom-5 z-[60]" ref={menuRef}>
        {showLangMenu && (
          <div className="absolute bottom-16 right-0 mb-2 w-40 bg-white rounded-xl shadow-2xl border border-zinc-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="p-2 space-y-1">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setCurrentLang(lang)
                    setShowLangMenu(false)
                    // Future logic for translation can go here
                  }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                    currentLang === lang 
                      ? "bg-teal-50 text-teal-700" 
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                  }`}
                >
                  {lang}
                  {currentLang === lang && <FaCheck className="text-xs" />}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          aria-label="Translate Page"
          onClick={() => setShowLangMenu(!showLangMenu)}
          className="flex items-center gap-2.5 px-5 py-3 rounded-full bg-teal-600 text-white hover:bg-teal-700 transition-all shadow-lg shadow-teal-900/20 active:scale-95 cursor-pointer group border border-white/10"
        >
          <SiGoogletranslate className="text-xl group-hover:scale-110 transition-transform" />
          <span className="text-sm font-bold tracking-wide">Translate</span>
        </button>
      </div>
    </>
  )
}

export default BlogPostRoute;
