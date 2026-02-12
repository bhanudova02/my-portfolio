import { useEffect, useState } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { isDashboardEmailAllowed } from "../lib/auth"
import { supabase } from "../lib/supabase"

export default function DashboardProtectedRoute({ children }) {
  const location = useLocation()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    let isMounted = true

    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      const isAllowed = !!session?.user?.email && isDashboardEmailAllowed(session.user.email)
      if (session && !isAllowed) {
        await supabase.auth.signOut()
      }

      if (isMounted) {
        setIsAuthenticated(!!session && isAllowed)
        setIsCheckingAuth(false)
      }
    }

    checkSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const isAllowed = !!session?.user?.email && isDashboardEmailAllowed(session.user.email)
      if (session && !isAllowed) {
        await supabase.auth.signOut()
        setIsAuthenticated(false)
      } else {
        setIsAuthenticated(!!session && isAllowed)
      }
      setIsCheckingAuth(false)
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <p className="text-sm text-slate-600">Checking authentication...</p>
      </main>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/dashboard/login" state={{ from: location }} replace />
  }

  return children
}
