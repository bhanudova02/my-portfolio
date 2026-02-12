import { useNavigate, useParams } from "react-router-dom"
import BlogPostPage from "./BlogPostPage"
import RouteNotFoundView from "./RouteNotFoundView"
import { getBlogBySlug } from "../lib/blogs"

export default function BlogPostRoutePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const post = slug ? getBlogBySlug(slug) : null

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
