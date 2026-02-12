import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import { onAuthStateChanged } from "firebase/auth"
import { auth, isFirebaseConfigured } from "../lib/firebase"

export default function AdminProtectedRoute({ children }) {
  const [isCheckingAuth, setIsCheckingAuth] = useState(() => isFirebaseConfigured && !!auth)
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user)
      setIsCheckingAuth(false)
    })

    return unsubscribe
  }, [])

  if (!isFirebaseConfigured) {
    return <Navigate to="/admin" replace />
  }

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <p className="text-sm text-zinc-600">Checking admin session...</p>
      </main>
    )
  }

  if (!currentUser) {
    return <Navigate to="/admin" replace />
  }

  return children
}
