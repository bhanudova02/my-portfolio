import { useEffect, useState } from "react"
import { Navigate, Outlet, useLocation } from "react-router-dom"
import { getAdminProfileFromSession } from "../lib/adminAuth"
import { isDashboardEmailAllowed } from "../lib/auth"
import { supabase } from "../lib/supabase"

const ROUTE_PERMISSIONS = {
  "/dashboard/notifications": "Notifications",
  "/dashboard/create-admin": "Create Admin",
}

export default function DashboardProtectedRoute() {
  const location = useLocation()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    let isMounted = true

    const checkAccess = async () => {
      const adminUser = await getAdminProfileFromSession()
      if (adminUser) {
        if (isMounted) {
          setUser({
            id: adminUser.id,
            displayName: adminUser.username,
            username: adminUser.username,
            email: "",
            avatar: "",
            isAdmin: true,
            permissions: adminUser.permissions || [],
          })
          setIsCheckingAuth(false)
        }
        return
      }

      const {
        data: { session },
      } = await supabase.auth.getSession()

      const isAllowed = !!session?.user?.email && isDashboardEmailAllowed(session.user.email)
      if (session && !isAllowed) {
        await supabase.auth.signOut()
      }

      if (isMounted) {
        if (session && isAllowed) {
          setUser({
            id: session.user.id,
            displayName:
              session.user.user_metadata?.full_name ||
              session.user.user_metadata?.name ||
              session.user.email?.split("@")[0] ||
              "User",
            email: session.user.email || "",
            avatar: session.user.user_metadata?.avatar_url || "",
            isAdmin: false,
            permissions: [],
          })
        } else {
          setUser(null)
        }
        setIsCheckingAuth(false)
      }
    }

    checkAccess()
    return () => {
      isMounted = false
    }
  }, [])

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <p className="text-sm text-slate-600">Checking authentication...</p>
      </main>
    )
  }

  if (!user) {
    return <Navigate to="/dashboard/login" state={{ from: location }} replace />
  }

  if (user.isAdmin) {
    const requiredPermission = ROUTE_PERMISSIONS[location.pathname]
    if (requiredPermission && !(user.permissions || []).includes(requiredPermission)) {
      return <Navigate to="/dashboard" replace />
    }
  }

  return <Outlet context={{ user }} />
}
