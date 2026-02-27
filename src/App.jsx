import { useEffect, useRef, useState } from "react"
import AboutPage from "./components/AboutPage"
import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import BlogPage from "./components/BlogPage"
import BlogPostRoutePage from "./components/BlogPostRoutePage"
import CategoryRoutePage from "./components/CategoryRoutePage"
import ContactPage from "./components/ContactPage"
import FloatingWhatsAppButton from "./components/FloatingWhatsAppButton"
import Footer from "./components/Footer"
import Header from "./components/Header"
import HomePage from "./components/HomePage"
import { applySeo, setJsonLd } from "./lib/seo"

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
    if (pathname === "/") {
      applySeo({
        title: "Bhanu Dova | Shopify Developer & Shopify Liquid Expert",
        description:
          "Bhanu Dova (BhanuDova, Bhanudova, Bhanu Dova) is a Telugu Shopify developer sharing practical Shopify Liquid code, theme sections, and ecommerce UI patterns.",
        path: "/",
        keywords: [
          "shopify expert",
          "shopify theme developer",
          "shopify liquid expert",
          "ecommerce ui developer",
          "india shopify developer",
          "shopify related developer",
          "bhanu dova shopify",
        ],
      })

      setJsonLd("home-site-schema", {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            name: "Bhanu Dova",
            alternateName: ["BhanuDova", "Bhanudova", "bhanuDova", "Bhanu Dova", "bhanu dova"],
            url: "https://bhanudova.in/",
            jobTitle: "Shopify Developer",
            description:
              "Bhanu Dova (BhanuDova, Bhanudova, Bhanu Dova) is a Telugu Shopify developer sharing practical Shopify Liquid code, theme sections, and ecommerce UI patterns.",
            knowsAbout: [
              "Shopify",
              "Shopify Liquid",
              "Shopify Theme Development",
              "React",
              "Frontend Development",
            ],
          },
          {
            "@type": "WebSite",
            name: "Bhanu Dova",
            url: "https://bhanudova.in/",
            inLanguage: "en",
            potentialAction: {
              "@type": "ReadAction",
              target: "https://bhanudova.in/blog",
            },
          },
          {
            "@type": "ProfessionalService",
            name: "Bhanu Dova Shopify Development",
            url: "https://bhanudova.in/",
            serviceType: [
              "Shopify theme development",
              "Shopify Liquid development",
              "Custom Shopify sections",
              "Shopify storefront UI development",
            ],
            areaServed: "Worldwide",
          },
        ],
      })
      return
    }

    setJsonLd("home-site-schema", null)

    if (pathname === "/contact") {
      applySeo({
        title: "Contact Bhanu Dova | Shopify Developer",
        description:
          "Contact Bhanu Dova for Shopify theme customization, Shopify Liquid development, and frontend ecommerce UI work.",
        path: "/contact",
        keywords: ["shopify contact", "hire shopify developer", "custom shopify sections"],
      })
      return
    }

    if (pathname === "/about") {
      applySeo({
        title: "About Bhanu Dova | Shopify Developer Services",
        description:
          "Official about page of Bhanu Dova, a Telugu Shopify developer focused on custom theme development, Liquid coding, and reusable ecommerce sections.",
        path: "/about",
        keywords: ["about bhanu dova", "shopify developer services", "shopify liquid developer"],
      })
      return
    }

    if (pathname === "/blog") {
      applySeo({
        title: "Shopify Blog | Bhanu Dova",
        description:
          "Read practical Shopify and Liquid tutorials by Bhanu Dova, including storefront customization and Shopify developer tips.",
        path: "/blog",
        keywords: ["shopify tutorials", "shopify liquid tutorial", "shopify developer blog"],
      })
      return
    }

    if (pathname.startsWith("/categories/")) {
      applySeo({
        title: "Shopify Section Categories | Bhanu Dova",
        description:
          "Browse Shopify section categories, reusable Liquid blocks, and storefront UI examples by Bhanu Dova.",
        path: pathname,
        keywords: ["shopify sections", "shopify section code", "shopify liquid sections"],
      })
      return
    }

    if (pathname.startsWith("/blog/")) {
      return
    }

    applySeo({
      title: "Bhanu Dova | Shopify Developer",
      description:
        "Bhanu Dova is a Shopify developer focused on custom sections, Liquid development, and storefront UI performance.",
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
        <Route path="/blog/:slug" element={<BlogPostRoutePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/categories/:slug" element={<CategoryRoutePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer>
        <Footer />
      </footer>
      {pathname === "/contact" && <FloatingWhatsAppButton />}
    </>
  )
}

export default App
