import { useNavigate, useParams } from "react-router-dom"
import CategoryPage from "./CategoryPage"
import RouteNotFoundView from "./RouteNotFoundView"
import { getCategoryBySlug } from "../lib/categories"

export default function CategoryRoutePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const category = slug ? getCategoryBySlug(slug) : null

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
