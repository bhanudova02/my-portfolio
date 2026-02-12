import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import './index.css'
import BlogPage from './components/BlogPage'
import BlogPostRoutePage from './components/BlogPostRoutePage'
import CategoryRoutePage from './components/CategoryRoutePage'
import ContactPage from './components/ContactPage'
import DashboardAdminLoginPage from './components/DashboardAdminLoginPage'
import DashboardLoginPage from './components/DashboardLoginPage'
import DashboardProtectedRoute from './components/DashboardProtectedRoute'
import Header from './components/Header'
import HomePage from './components/HomePage'
import Footer from './components/Footer'
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton'
import CreateAdminPage from './components/dashboard/CreateAdminPage'
import DashboardHomePage from './components/dashboard/DashboardHomePage'
import DashboardLayout from './components/dashboard/DashboardLayout'
import DashboardPlaceholderPage from './components/dashboard/DashboardPlaceholderPage'

function AppShell() {
  const { pathname } = useLocation()
  const isDashboardRoute = pathname.startsWith('/dashboard')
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

    window.scrollTo({ top: 0, behavior: 'auto' })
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
      {!isDashboardRoute ? (
        <header className="sticky top-0 z-50 bg-white">
          <Header />
        </header>
      ) : null}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostRoutePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/categories/:slug" element={<CategoryRoutePage />} />
        <Route path="/dashboard/login" element={<DashboardLoginPage />} />
        <Route path="/dashboard/admin-login" element={<DashboardAdminLoginPage />} />
        <Route element={<DashboardProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHomePage />} />
            <Route path="notifications" element={<DashboardPlaceholderPage title="Notifications" />} />
            <Route path="create-admin" element={<CreateAdminPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!isDashboardRoute ? (
        <>
          <footer>
            <Footer />
          </footer>
          {pathname === '/contact' && <FloatingWhatsAppButton />}
        </>
      ) : null}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  </StrictMode>,
)
