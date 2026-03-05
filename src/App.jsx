import { useEffect, useRef, useState } from "react"
import AboutPage from "./components/AboutPage"
import { Routes, Route, useLocation } from "react-router-dom"
import BlogPage from "./components/BlogPage"
import BlogPostRoute from "./components/BlogPostRoute"
import CategoryRoute from "./components/CategoryRoute"
import ContactPage from "./components/ContactPage"
import FloatingWhatsAppButton from "./components/FloatingWhatsAppButton"
import Footer from "./components/Footer"
import Header from "./components/Header"
import HomePage from "./components/HomePage"
import ShopifyPage from "./components/ShopifyPage"
import RouteNotFoundView from "./components/RouteNotFoundView"
import { applySeo, setJsonLd, getBaseSchema } from "./lib/seo"
import { SEO_CONFIG } from "./lib/seo_config"

function App() {
  const { pathname } = useLocation()
  const [isPageLoading, setIsPageLoading] = useState(false)
  const hasMountedRef = useRef(false)
  const loadingTimeoutRef = useRef(null)
  const loadingRafRef = useRef(null)

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }

    loadingRafRef.current = window.requestAnimationFrame(() => {
      setIsPageLoading(true)
    })

    if (loadingTimeoutRef.current) {
      window.clearTimeout(loadingTimeoutRef.current)
    }

    loadingTimeoutRef.current = window.setTimeout(() => {
      setIsPageLoading(false)
    }, 420)

    window.scrollTo({ top: 0, behavior: "auto" })
  }, [pathname])

  useEffect(() => {
    return () => {
      if (loadingRafRef.current) {
        window.cancelAnimationFrame(loadingRafRef.current)
      }
      if (loadingTimeoutRef.current) {
        window.clearTimeout(loadingTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    // 1. Handle Static Pages
    if (SEO_CONFIG[pathname]) {
      applySeo(SEO_CONFIG[pathname])
      
      // Global schema for home page
      if (pathname === "/") {
        setJsonLd("global-schema", getBaseSchema())
      } else {
        setJsonLd("global-schema", null)
      }
      return
    }

    // 2. Clear global schema if not on Home
    setJsonLd("global-schema", null)

    // 3. Handle Category Pages (Dynamic)
    if (pathname.startsWith("/categories/")) {
      applySeo({
        title: "bhanudova.in",
        description: "Browse Shopify section categories, reusable Liquid blocks, and storefront UI examples by Bhanu Dova.",
        path: pathname,
        keywords: ["shopify sections", "shopify section code", "shopify liquid sections"],
      })
      return
    }

    // 4. Blog Post SEO is handled within BlogPostRoutePage
    if (pathname.startsWith("/blog/")) {
      return
    }

    // 5. Default Fallback
    applySeo({
      title: "bhanudova.in",
      description: "Bhanu Dova is an experienced Shopify developer specializing in custom Liquid sections, theme development, and ecommerce UI.",
      path: pathname,
      robots: "noindex, follow",
    })
  }, [pathname])

  return (
    <>
      {isPageLoading && (
        <div className="fixed inset-0 z-70 pointer-events-none page-loading-overlay">
          <div className="page-loading-bar" />
          <div className="h-full w-full flex items-center justify-center">
            <div className="page-loading-spinner" />
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 bg-white">
        <Header />
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostRoute />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/shopify" element={<ShopifyPage />} />
        <Route path="/categories/:slug" element={<CategoryRoute />} />
        <Route
          path="*"
          element={
            <RouteNotFoundView
              title="Page not found"
              message="The page you are trying to access does not exist."
              buttonLabel="Go to Home"
              onAction={() => window.location.assign("/")}
            />
          }
        />
      </Routes>

      <footer>
        <Footer />
      </footer>
      {!pathname.startsWith("/blog/") && <FloatingWhatsAppButton />}
    </>
  )
}

export default App
