import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { createBlog, createCategoryCard, fetchCategories } from "../lib/api"

const DASHBOARD_SESSION_KEY = "dashboard_is_logged_in"

export default function DashboardPage() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [isLoadingCategories, setIsLoadingCategories] = useState(true)

  const [blogForm, setBlogForm] = useState({
    slug: "",
    title: "",
    excerpt: "",
    tag: "",
    read_time: "",
    published_date: "",
    image_url: "",
    content: "",
  })
  const [blogStatus, setBlogStatus] = useState({ type: "", message: "" })
  const [isSubmittingBlog, setIsSubmittingBlog] = useState(false)

  const [cardForm, setCardForm] = useState({
    category_id: "",
    title: "",
    file_name: "",
    image_url: "",
    main_code: "",
  })
  const [cardStatus, setCardStatus] = useState({ type: "", message: "" })
  const [isSubmittingCard, setIsSubmittingCard] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadCategories = async () => {
      setIsLoadingCategories(true)
      try {
        const data = await fetchCategories()
        if (isMounted) {
          setCategories(data)
          setCardForm((prev) => ({
            ...prev,
            category_id: data[0]?.id ? String(data[0].id) : "",
          }))
        }
      } catch (error) {
        if (isMounted) {
          setCategories([])
          setCardStatus({ type: "error", message: error.message || "Failed to load categories." })
        }
      } finally {
        if (isMounted) setIsLoadingCategories(false)
      }
    }

    loadCategories()
    return () => {
      isMounted = false
    }
  }, [])

  const categoryOptions = useMemo(
    () => categories.map((category) => ({ label: category.name, value: String(category.id) })),
    [categories],
  )

  const handleLogout = () => {
    localStorage.removeItem(DASHBOARD_SESSION_KEY)
    navigate("/dashboard/login", { replace: true })
  }

  const handleBlogChange = (event) => {
    const { name, value } = event.target
    setBlogForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleCardChange = (event) => {
    const { name, value } = event.target
    setCardForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleBlogSubmit = async (event) => {
    event.preventDefault()
    setIsSubmittingBlog(true)
    setBlogStatus({ type: "", message: "" })

    try {
      const contentArray = blogForm.content
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)

      await createBlog({
        slug: blogForm.slug.trim(),
        title: blogForm.title.trim(),
        excerpt: blogForm.excerpt.trim(),
        tag: blogForm.tag.trim(),
        read_time: blogForm.read_time.trim(),
        published_date: blogForm.published_date || null,
        image_url: blogForm.image_url.trim() || null,
        content: contentArray,
      })

      setBlogStatus({ type: "success", message: "Blog created successfully." })
      setBlogForm({
        slug: "",
        title: "",
        excerpt: "",
        tag: "",
        read_time: "",
        published_date: "",
        image_url: "",
        content: "",
      })
    } catch (error) {
      setBlogStatus({ type: "error", message: error.message || "Failed to create blog." })
    } finally {
      setIsSubmittingBlog(false)
    }
  }

  const handleCardSubmit = async (event) => {
    event.preventDefault()
    setIsSubmittingCard(true)
    setCardStatus({ type: "", message: "" })

    try {
      await createCategoryCard({
        category_id: Number(cardForm.category_id),
        title: cardForm.title.trim(),
        file_name: cardForm.file_name.trim(),
        image_url: cardForm.image_url.trim() || null,
        main_code: cardForm.main_code.trim(),
      })

      setCardStatus({ type: "success", message: "Section card created successfully." })
      setCardForm((prev) => ({
        ...prev,
        title: "",
        file_name: "",
        image_url: "",
        main_code: "",
      }))
    } catch (error) {
      setCardStatus({ type: "error", message: error.message || "Failed to create section card." })
    } finally {
      setIsSubmittingCard(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        <header className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-teal-600 font-medium">Dashboard</p>
            <h1 className="text-2xl font-bold text-slate-800">Content Admin</h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-slate-800 hover:bg-black text-white px-4 py-2 text-sm font-medium transition-colors"
          >
            Logout
          </button>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <form onSubmit={handleBlogSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-800">Add Blog</h2>

            <input
              name="slug"
              value={blogForm.slug}
              onChange={handleBlogChange}
              placeholder="Slug (example: shopify-speed-tips)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
              required
            />
            <input
              name="title"
              value={blogForm.title}
              onChange={handleBlogChange}
              placeholder="Title"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
              required
            />
            <textarea
              name="excerpt"
              value={blogForm.excerpt}
              onChange={handleBlogChange}
              placeholder="Short excerpt"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm min-h-20"
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                name="tag"
                value={blogForm.tag}
                onChange={handleBlogChange}
                placeholder="Tag"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                required
              />
              <input
                name="read_time"
                value={blogForm.read_time}
                onChange={handleBlogChange}
                placeholder="Read time (5 min read)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                required
              />
              <input
                type="date"
                name="published_date"
                value={blogForm.published_date}
                onChange={handleBlogChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                required
              />
            </div>

            <input
              name="image_url"
              value={blogForm.image_url}
              onChange={handleBlogChange}
              placeholder="Image URL"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />

            <textarea
              name="content"
              value={blogForm.content}
              onChange={handleBlogChange}
              placeholder="Blog paragraphs (one paragraph per line)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm min-h-28"
              required
            />

            {blogStatus.message ? (
              <p className={`text-sm ${blogStatus.type === "error" ? "text-red-600" : "text-teal-700"}`}>{blogStatus.message}</p>
            ) : null}

            <button
              type="submit"
              disabled={isSubmittingBlog}
              className="rounded-lg bg-teal-600 hover:bg-teal-700 disabled:opacity-70 text-white px-4 py-2 text-sm font-semibold transition-colors"
            >
              {isSubmittingBlog ? "Saving..." : "Create Blog"}
            </button>
          </form>

          <form onSubmit={handleCardSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-800">Add Section Card</h2>

            <label className="block text-sm text-slate-600">Category</label>
            <select
              name="category_id"
              value={cardForm.category_id}
              onChange={handleCardChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
              required
              disabled={isLoadingCategories || categoryOptions.length === 0}
            >
              {categoryOptions.length === 0 ? (
                <option value="">No categories available</option>
              ) : (
                categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))
              )}
            </select>

            <input
              name="title"
              value={cardForm.title}
              onChange={handleCardChange}
              placeholder="Card title"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
              required
            />
            <input
              name="file_name"
              value={cardForm.file_name}
              onChange={handleCardChange}
              placeholder="File name (example: split-hero-cta.liquid)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
              required
            />
            <input
              name="image_url"
              value={cardForm.image_url}
              onChange={handleCardChange}
              placeholder="Image URL"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
            <textarea
              name="main_code"
              value={cardForm.main_code}
              onChange={handleCardChange}
              placeholder="Liquid code"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm min-h-36 font-mono"
              required
            />

            {cardStatus.message ? (
              <p className={`text-sm ${cardStatus.type === "error" ? "text-red-600" : "text-teal-700"}`}>{cardStatus.message}</p>
            ) : null}

            <button
              type="submit"
              disabled={isSubmittingCard || isLoadingCategories || categoryOptions.length === 0}
              className="rounded-lg bg-slate-800 hover:bg-black disabled:opacity-70 text-white px-4 py-2 text-sm font-semibold transition-colors"
            >
              {isSubmittingCard ? "Saving..." : "Create Section Card"}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}
