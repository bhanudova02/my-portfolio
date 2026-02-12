import { useEffect, useMemo, useState } from "react"
import { FaLayerGroup } from "react-icons/fa6"
import { MdLogout } from "react-icons/md"
import { createBlog, createCategoryCard, fetchCategories } from "../lib/api"
import { supabase } from "../lib/supabase"

export default function DashboardPage() {
  const [user, setUser] = useState(null)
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

    const loadAuthAndCategories = async () => {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser()
      if (isMounted) setUser(authUser || null)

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

    loadAuthAndCategories()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  const displayName =
    user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split("@")[0] || "User"
  const avatar = user?.user_metadata?.avatar_url || ""

  const categoryOptions = useMemo(
    () => categories.map((category) => ({ label: category.name, value: String(category.id) })),
    [categories],
  )

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = "/dashboard/login"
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
    <main className="bg-zinc-800 min-h-screen flex flex-col">
      <header className="bg-zinc-800 text-white px-4 py-2 flex items-center justify-between border-b border-zinc-700">
        <div className="flex items-center gap-2">
          <img src="/logo.png" width="100%" height="100%" className="w-6" alt="logo" />
          <h1 className="text-sm font-semibold">
            Dashboard<span className="text-yellow-400">App</span>
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-600 hover:bg-zinc-700 transition text-xs font-semibold"
          type="button"
        >
          <MdLogout className="text-base" />
          Logout
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden rounded-t-xl">
        <aside className="bg-[#ebebeb] hidden md:block w-56 lg:w-60 h-full overflow-y-auto px-3 pt-4 pb-2">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-white text-[#303030] text-[13px] font-semibold">
            <FaLayerGroup className="text-lg" />
            Content Management
          </div>
          <p className="text-[11px] text-zinc-500 mt-3 px-2">
            Create blogs and section cards for the storefront.
          </p>
        </aside>

        <section className="bg-gray-100 h-full flex flex-1 overflow-y-auto px-4 md:px-6 pt-4">
          <div className="w-full pb-6 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-3.5 px-4 flex items-center justify-between">
              <div>
                <p className="text-[12px] text-zinc-500">Signed in as</p>
                <h2 className="text-[15px] font-bold text-zinc-800">{displayName}</h2>
                {user?.email ? <p className="text-[12px] text-zinc-500">{user.email}</p> : null}
              </div>
              {avatar ? <img src={avatar} alt="avatar" className="w-10 h-10 rounded-full" /> : null}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              <form onSubmit={handleBlogSubmit} className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5 space-y-3.5">
                <h3 className="text-base font-semibold text-zinc-800">Create Blog</h3>

                <input
                  name="slug"
                  value={blogForm.slug}
                  onChange={handleBlogChange}
                  placeholder="Slug (example: shopify-speed-tips)"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                  required
                />
                <input
                  name="title"
                  value={blogForm.title}
                  onChange={handleBlogChange}
                  placeholder="Title"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                  required
                />
                <textarea
                  name="excerpt"
                  value={blogForm.excerpt}
                  onChange={handleBlogChange}
                  placeholder="Short excerpt"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm min-h-20"
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    name="tag"
                    value={blogForm.tag}
                    onChange={handleBlogChange}
                    placeholder="Tag"
                    className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                    required
                  />
                  <input
                    name="read_time"
                    value={blogForm.read_time}
                    onChange={handleBlogChange}
                    placeholder="Read time"
                    className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                    required
                  />
                  <input
                    type="date"
                    name="published_date"
                    value={blogForm.published_date}
                    onChange={handleBlogChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                    required
                  />
                </div>

                <input
                  name="image_url"
                  value={blogForm.image_url}
                  onChange={handleBlogChange}
                  placeholder="Image URL"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                />

                <textarea
                  name="content"
                  value={blogForm.content}
                  onChange={handleBlogChange}
                  placeholder="Paragraphs (one line = one paragraph)"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm min-h-24"
                  required
                />

                {blogStatus.message ? (
                  <p className={`text-sm ${blogStatus.type === "error" ? "text-red-600" : "text-teal-700"}`}>{blogStatus.message}</p>
                ) : null}

                <button
                  type="submit"
                  disabled={isSubmittingBlog}
                  className="rounded-md bg-zinc-800 hover:bg-black disabled:opacity-70 text-white px-4 py-2 text-sm font-semibold transition-colors"
                >
                  {isSubmittingBlog ? "Saving..." : "Create Blog"}
                </button>
              </form>

              <form onSubmit={handleCardSubmit} className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5 space-y-3.5">
                <h3 className="text-base font-semibold text-zinc-800">Create Section Card</h3>

                <select
                  name="category_id"
                  value={cardForm.category_id}
                  onChange={handleCardChange}
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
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
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                  required
                />
                <input
                  name="file_name"
                  value={cardForm.file_name}
                  onChange={handleCardChange}
                  placeholder="File name (example: split-hero-cta.liquid)"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                  required
                />
                <input
                  name="image_url"
                  value={cardForm.image_url}
                  onChange={handleCardChange}
                  placeholder="Image URL"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                />
                <textarea
                  name="main_code"
                  value={cardForm.main_code}
                  onChange={handleCardChange}
                  placeholder="Liquid code"
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm min-h-40 font-mono"
                  required
                />

                {cardStatus.message ? (
                  <p className={`text-sm ${cardStatus.type === "error" ? "text-red-600" : "text-teal-700"}`}>{cardStatus.message}</p>
                ) : null}

                <button
                  type="submit"
                  disabled={isSubmittingCard || isLoadingCategories || categoryOptions.length === 0}
                  className="rounded-md bg-zinc-800 hover:bg-black disabled:opacity-70 text-white px-4 py-2 text-sm font-semibold transition-colors"
                >
                  {isSubmittingCard ? "Saving..." : "Create Section Card"}
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
