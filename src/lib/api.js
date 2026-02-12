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

export async function fetchAdmins() {
  const { data, error } = await supabase
    .from("dashboard_admins")
    .select("id, username, permissions, created_at")
    .order("created_at", { ascending: true })
  if (error) throw error
  return data || []
}

export async function fetchAdminById(id) {
  const { data, error } = await supabase
    .from("dashboard_admins")
    .select("id, username, permissions, created_at")
    .eq("id", id)
    .single()
  if (error) return null
  return data
}

export async function fetchAdminWithPasswordByUsername(username) {
  const { data, error } = await supabase
    .from("dashboard_admins")
    .select("id, username, password_hash, permissions, created_at")
    .eq("username", username)
    .single()
  if (error) return null
  return data
}

export async function createAdmin(payload) {
  const { data, error } = await supabase
    .from("dashboard_admins")
    .insert(payload)
    .select("id, username, permissions, created_at")
    .single()
  if (error) throw error
  return data
}

export async function updateAdmin(id, payload) {
  const { data, error } = await supabase
    .from("dashboard_admins")
    .update(payload)
    .eq("id", id)
    .select("id, username, permissions, created_at")
    .single()
  if (error) throw error
  return data
}

export async function deleteAdmin(id) {
  const { error } = await supabase.from("dashboard_admins").delete().eq("id", id)
  if (error) throw error
}
