import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import CategoryPage from "./CategoryPage"
import RouteNotFoundView from "./RouteNotFoundView"
import { fetchCategoryBySlug } from "../lib/api"

export default function CategoryRoutePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [category, setCategory] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadCategory = async () => {
      if (!slug) {
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      const data = await fetchCategoryBySlug(slug)
      if (isMounted) {
        setCategory(data)
        setIsLoading(false)
      }
    }

    loadCategory()

    return () => {
      isMounted = false
    }
  }, [slug])

  if (isLoading) {
    return (
      <main className="bg-gray-50">
        <div className="py-14 md:py-20 w-[90%] max-w-4xl mx-auto">
          <p className="text-sm text-zinc-500">Loading category...</p>
        </div>
      </main>
    )
  }

  if (!category) {
    return (
      <RouteNotFoundView
        title="Category not found"
        message="The selected category does not exist."
        buttonLabel="Go to Home"
        onAction={() => navigate("/")}
      />
    )
  }

  return <CategoryPage category={category} />
}
