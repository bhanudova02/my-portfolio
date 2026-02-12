import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth"
import { auth, isFirebaseConfigured } from "../lib/firebase"

function resolveEmailFromUsername(username) {
  const value = username.trim()
  if (value.includes("@")) {
    return value
  }

  const domain = import.meta.env.VITE_ADMIN_EMAIL_DOMAIN
  return domain ? `${value}@${domain}` : value
}

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/admin/dashboard", { replace: true })
      }
    })

    return unsubscribe
  }, [navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!isFirebaseConfigured || !auth) {
      setErrorMessage("Firebase is not configured. Add env values first.")
      return
    }

    setIsSubmitting(true)
    setErrorMessage("")

    try {
      const email = resolveEmailFromUsername(username)
      await signInWithEmailAndPassword(auth, email, password)
      navigate("/admin/dashboard", { replace: true })
    } catch (error) {
      setErrorMessage(error?.message || "Login failed. Please check credentials.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <section className="w-full max-w-md bg-white border border-gray-200 rounded-md p-6 sm:p-7 shadow-sm">
        <h1 className="text-2xl font-bold text-zinc-800">Admin Login</h1>
        <p className="text-sm text-zinc-500 mt-2">Use your Firebase auth credentials.</p>

        {!isFirebaseConfigured && (
          <div className="mt-4 rounded-sm border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800">
            Firebase env values are missing. Configure `.env` before login.
          </div>
        )}

        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="admin-username" className="block text-sm font-semibold text-zinc-700 mb-1.5">
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="admin or admin@email.com"
              className="w-full rounded-sm border border-gray-300 px-3.5 py-2.5 text-sm text-zinc-700 outline-none focus:border-teal-500"
              required
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-sm font-semibold text-zinc-700 mb-1.5">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
              className="w-full rounded-sm border border-gray-300 px-3.5 py-2.5 text-sm text-zinc-700 outline-none focus:border-teal-500"
              required
            />
          </div>

          {errorMessage && (
            <p className="text-xs text-red-600">{errorMessage}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-zinc-800 hover:bg-zinc-700 disabled:opacity-70 text-white text-sm font-semibold px-4 py-2.5 rounded-sm cursor-pointer transition-colors"
          >
            {isSubmitting ? "Signing in..." : "Login"}
          </button>
        </form>
      </section>
    </main>
  )
}
