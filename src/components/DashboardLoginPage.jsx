import { useEffect, useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { Link, Navigate, useLocation } from "react-router-dom"
import { isDashboardEmailAllowed } from "../lib/auth"
import { getAdminSession } from "../lib/adminAuth"
import { supabase } from "../lib/supabase"

export default function DashboardLoginPage() {
  const location = useLocation()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")
  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    let isMounted = true

    const checkSession = async () => {
      const adminSession = getAdminSession()
      if (adminSession?.id) {
        if (isMounted) {
          setIsAuthenticated(true)
          setIsCheckingAuth(false)
        }
        return
      }

      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (session?.user?.email && !isDashboardEmailAllowed(session.user.email)) {
        await supabase.auth.signOut()
        if (isMounted) {
          setIsAuthenticated(false)
          setErrorMessage("Your Google account is not authorized for dashboard access.")
          setIsCheckingAuth(false)
        }
        return
      }

      if (isMounted) {
        setIsAuthenticated(!!session)
        setIsCheckingAuth(false)
      }
    }

    checkSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user?.email && !isDashboardEmailAllowed(session.user.email)) {
        await supabase.auth.signOut()
        setIsAuthenticated(false)
        setErrorMessage("Your Google account is not authorized for dashboard access.")
      } else {
        setIsAuthenticated(!!session)
      }
      setIsCheckingAuth(false)
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  const handleGoogleLogin = async () => {
    setErrorMessage("")
    setIsRedirecting(true)

    const redirectPath = location.state?.from?.pathname || "/dashboard"
    const redirectTo = `${window.location.origin}${redirectPath}`

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
      },
    })

    if (error) {
      setErrorMessage(error.message || "Google login failed.")
      setIsRedirecting(false)
    }
  }

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen bg-linear-to-r from-indigo-900 to-zinc-900 flex items-center justify-center p-4">
        <p className="text-sm text-gray-300">Checking authentication...</p>
      </main>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <main className="flex justify-center items-center min-h-screen p-4 bg-linear-to-r from-indigo-900 to-zinc-900">
      <section className="w-full md:w-[60%] lg:max-w-md bg-white border border-gray-300 rounded-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 mt-2">Sign in to continue</p>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isRedirecting}
          className="flex items-center justify-center gap-3 w-full border border-gray-300 rounded-lg py-3 font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-70 transition"
        >
          <FcGoogle size={22} />
          {isRedirecting ? "Redirecting..." : "Continue with Google"}
        </button>

        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="px-3 text-sm text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <div className="text-center">
          <Link to="/dashboard/admin-login" className="font-medium text-blue-600 hover:text-blue-500">
            Login as Admin
          </Link>
        </div>

        {errorMessage ? <p className="text-sm text-red-600 mt-4 text-center">{errorMessage}</p> : null}

        <p className="text-xs text-center text-gray-500 mt-6">Secure login powered by Google</p>
      </section>
    </main>
  )
}
