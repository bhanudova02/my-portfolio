import { supabase } from "./supabase"

export async function fetchCategories() {
  const { data, error } = await supabase.from("categories").select("*").order("name", { ascending: true })
  if (error) throw error
  return data || []
}

export async function fetchCategoryBySlug(slug) {
  const { data, error } = await supabase.from("categories").select("*").eq("slug", slug).single()
  if (error) return null
  return data
}

export async function fetchCardsByCategoryId(categoryId) {
  const { data, error } = await supabase
    .from("category_cards")
    .select("*")
    .eq("category_id", categoryId)
    .order("id", { ascending: true })

  if (error) throw error
  return data || []
}

export async function fetchBlogs() {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .order("published_date", { ascending: false })

  if (error) throw error
  return data || []
}

export async function fetchBlogBySlug(slug) {
  const { data, error } = await supabase.from("blogs").select("*").eq("slug", slug).single()
  if (error) return null
  return data
}

export async function createBlog(payload) {
  const { data, error } = await supabase.from("blogs").insert(payload).select().single()
  if (error) throw error
  return data
}

export async function createCategoryCard(payload) {
  const { data, error } = await supabase.from("category_cards").insert(payload).select().single()
  if (error) throw error
  return data
}
