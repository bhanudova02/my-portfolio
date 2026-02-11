import { useEffect, useMemo, useRef, useState } from "react"
import BlogPage from "./components/BlogPage"
import BlogPostPage from "./components/BlogPostPage"
import CategorySection from "./components/CategorySection"
import CategoryPage from "./components/CategoryPage"
import ContactPage from "./components/ContactPage"
import FeaturedSection from "./components/FeaturedSection"
import FloatingWhatsAppButton from "./components/FloatingWhatsAppButton"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Hero from "./components/Hero"
import TutorialPage from "./components/TutorialPage"
import TutorialVideoSection from "./components/TutorialVideoSection"
import { getBlogBySlug } from "./lib/blogs"
import { getCategoryBySlug } from "./lib/categories"

function App() {
  const [pathname, setPathname] = useState(window.location.pathname)
  const [isPageLoading, setIsPageLoading] = useState(false)
  const loadingTimeoutRef = useRef(null)

  const startPageLoading = () => {
    setIsPageLoading(true)

    if (loadingTimeoutRef.current) {
      window.clearTimeout(loadingTimeoutRef.current)
    }

    loadingTimeoutRef.current = window.setTimeout(() => {
      setIsPageLoading(false)
    }, 420)
  }

  useEffect(() => {
    const handleLocationChange = () => {
      setPathname(window.location.pathname)
      startPageLoading()
    }

    window.addEventListener("popstate", handleLocationChange)

    return () => {
      window.removeEventListener("popstate", handleLocationChange)

      if (loadingTimeoutRef.current) {
        window.clearTimeout(loadingTimeoutRef.current)
      }
    }
  }, [])

  const handleNavigate = (to) => {
    if (window.location.pathname === to) {
      return
    }

    startPageLoading()
    window.history.pushState({}, "", to)
    setPathname(to)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const activeCategory = useMemo(() => {
    const categoryMatch = pathname.match(/^\/categories\/([^/]+)$/)
    if (!categoryMatch) {
      return null
    }
    return getCategoryBySlug(categoryMatch[1])
  }, [pathname])

  const activeBlogPost = useMemo(() => {
    const blogMatch = pathname.match(/^\/blog\/([^/]+)$/)
    if (!blogMatch) {
      return null
    }
    return getBlogBySlug(blogMatch[1])
  }, [pathname])

  const isHome = pathname === "/"
  const isBlogRoute = pathname === "/blog"
  const isBlogPostRoute = pathname.startsWith("/blog/")
  const isContactRoute = pathname === "/contact"
  const isTutorialsRoute = pathname === "/tutorials"
  const isCategoryRoute = pathname.startsWith("/categories/")

  return (
    <>
      {isPageLoading && (
        <div className="fixed inset-0 z-[70] pointer-events-none page-loading-overlay">
          <div className="page-loading-bar" />
          <div className="h-full w-full flex items-center justify-center">
            <div className="page-loading-spinner" />
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 bg-white">
        <Header pathname={pathname} onNavigate={handleNavigate} />
      </header>

      {isHome && (
        <main>
          <Hero />
          <FeaturedSection />
          <TutorialVideoSection />
          <CategorySection onNavigate={handleNavigate} />
        </main>
      )}

      {isTutorialsRoute && <TutorialPage />}
      {isBlogRoute && <BlogPage onNavigate={handleNavigate} />}
      {isBlogPostRoute && activeBlogPost && <BlogPostPage post={activeBlogPost} />}
      {isContactRoute && <ContactPage />}

      {isCategoryRoute && activeCategory && (
        <CategoryPage category={activeCategory} />
      )}

      {isCategoryRoute && !activeCategory && (
        <main className="bg-gray-50 min-h-[40vh]">
          <div className="w-[90%] max-w-6xl mx-auto py-16">
            <h1 className="text-3xl font-bold text-zinc-800">Category not found</h1>
            <p className="text-gray-600 mt-3">The selected category does not exist.</p>
            <button
              type="button"
              onClick={() => handleNavigate("/")}
              className="mt-6 bg-zinc-800 text-white px-4 py-2.5 rounded-sm border border-gray-200 hover:bg-zinc-700 transition-colors"
            >
              Go to Home
            </button>
          </div>
        </main>
      )}

      {isBlogPostRoute && !activeBlogPost && (
        <main className="bg-gray-50 min-h-[40vh]">
          <div className="w-[90%] max-w-6xl mx-auto py-16">
            <h1 className="text-3xl font-bold text-zinc-800">Blog not found</h1>
            <p className="text-gray-600 mt-3">The requested article does not exist.</p>
            <button
              type="button"
              onClick={() => handleNavigate("/blog")}
              className="mt-6 bg-zinc-800 text-white px-4 py-2.5 rounded-sm border border-gray-200 hover:bg-zinc-700 transition-colors"
            >
              Go to Blog
            </button>
          </div>
        </main>
      )}

      <footer>
        <Footer />
      </footer>
      {isContactRoute && <FloatingWhatsAppButton />}
    </>
  )
}

export default App
