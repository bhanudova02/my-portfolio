import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import BlogPostPage from "./BlogPostPage"
import RouteNotFoundView from "./RouteNotFoundView"
import { fetchBlogBySlug } from "../lib/api"

export default function BlogPostRoutePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadBlog = async () => {
      if (!slug) {
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      const data = await fetchBlogBySlug(slug)
      if (isMounted) {
        setPost(data)
        setIsLoading(false)
      }
    }

    loadBlog()

    return () => {
      isMounted = false
    }
  }, [slug])

  if (isLoading) {
    return (
      <main className="bg-gray-50">
        <div className="py-14 md:py-20 w-[90%] max-w-4xl mx-auto">
          <p className="text-sm text-zinc-500">Loading blog...</p>
        </div>
      </main>
    )
  }

  if (!post) {
    return (
      <RouteNotFoundView
        title="Blog not found"
        message="The requested article does not exist."
        buttonLabel="Go to Blog"
        onAction={() => navigate("/blog")}
      />
    )
  }

  return <BlogPostPage post={post} />
}
