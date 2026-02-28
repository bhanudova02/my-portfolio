import { useNavigate, useParams } from "react-router-dom"
import { useEffect } from "react"
import CategoryPage from "./CategoryPage"
import RouteNotFoundView from "./RouteNotFoundView"
import { getCategoryBySlug } from "../lib/categories"
import { applySeo } from "../lib/seo"

export default function CategoryRoute() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const category = slug ? getCategoryBySlug(slug) : null

  useEffect(() => {
    if (!category) {
      applySeo({
        title: "bhanudova.in",
        description: "The requested Shopify section category does not exist.",
        path: `/categories/${slug || ""}`,
        robots: "noindex, follow",
      })
      return
    }

    applySeo({
      title: "bhanudova.in",
      description: `${category.description} Explore ${category.name.toLowerCase()} Shopify section ideas and reusable Shopify Liquid UI patterns by Bhanu Dova.`,
      path: `/categories/${category.slug}`,
      keywords: [
        `${category.name} shopify sections`,
        `${category.name} shopify liquid`,
        "shopify section customization",
      ],
    })
  }, [category, slug])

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
