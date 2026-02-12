import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { getAdminSession, loginAdminWithCredentials } from "../lib/adminAuth"
import { supabase } from "../lib/supabase"

export default function DashboardAdminLoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    let isMounted = true

    const checkExistingAuth = async () => {
      const adminSession = getAdminSession()
      if (adminSession?.id) {
        navigate("/dashboard", { replace: true })
        return
      }

      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (session && isMounted) {
        navigate("/dashboard", { replace: true })
        return
      }

      if (isMounted) setIsChecking(false)
    }

    checkExistingAuth()
    return () => {
      isMounted = false
    }
  }, [navigate])

  const handleLogin = async (event) => {
    event.preventDefault()
    setErrorMessage("")
    setIsLoading(true)

    try {
      await loginAdminWithCredentials(username.trim(), password)
      navigate("/dashboard", { replace: true })
    } catch (error) {
      setErrorMessage(error.message || "Login failed. Please check your credentials.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-linear-to-r from-indigo-900 to-zinc-900">
      {isChecking ? (
        <p className="text-sm text-gray-300">Checking authentication...</p>
      ) : (
      <section className="w-full max-w-md p-8 space-y-6 bg-white rounded-md">
        <h1 className="text-2xl font-bold text-center text-gray-800">Admin Login</h1>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="text-sm font-semibold text-zinc-700">Username</label>
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter your username"
              className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2.5 text-sm"
              required
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-zinc-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2.5 text-sm"
              required
              disabled={isLoading}
            />
          </div>

          {errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-zinc-800 hover:bg-zinc-700 disabled:opacity-70 text-white py-2.5 rounded-md text-sm font-semibold"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="text-center">
          <Link to="/dashboard/login" className="text-sm text-blue-900 hover:underline font-semibold">
            Not an admin? Login with Google
          </Link>
        </div>
      </section>
      )}
    </main>
  )
}
