export const SITE_URL = "https://bhanudova.in"
export const BRAND_KEYWORDS = [
  "Bhanu Dova",
  "BhanuDova",
  "Bhanudova",
  "bhanuDova",
  "bhanu dova",
  "Bhanu Dova Shopify developer",
  "shopify developer",
  "telugu shopify developer",
  "shopify liquid developer",
  "shopify theme developer",
  "shopify expert",
  "hire shopify developer",
]

const DEFAULT_IMAGE_URL = `${SITE_URL}/logo.png`

function normalizePath(path = "/") {
  if (!path || path === "/") return "/"
  return path.startsWith("/") ? path : `/${path}`
}

function buildAbsoluteUrl(path = "/") {
  return `${SITE_URL}${normalizePath(path)}`
}

function upsertMeta(attr, key, content) {
  if (!content) return
  let node = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!node) {
    node = document.createElement("meta")
    node.setAttribute(attr, key)
    document.head.appendChild(node)
  }
  node.setAttribute("content", content)
}

function setCanonical(url) {
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement("link")
    canonical.setAttribute("rel", "canonical")
    document.head.appendChild(canonical)
  }
  canonical.setAttribute("href", url)
}

function mergeKeywords(list = []) {
  const merged = [...BRAND_KEYWORDS, ...list]
  const seen = new Set()
  return merged.filter((item) => {
    const normalized = String(item || "").trim().toLowerCase()
    if (!normalized || seen.has(normalized)) return false
    seen.add(normalized)
    return true
  })
}

export function applySeo({
  title,
  description,
  path = "/",
  keywords = [],
  imageUrl = DEFAULT_IMAGE_URL,
  type = "website",
  robots = "index, follow",
}) {
  const pageUrl = buildAbsoluteUrl(path)
  const keywordList = mergeKeywords(keywords)

  document.title = title
  setCanonical(pageUrl)

  upsertMeta("name", "description", description)
  upsertMeta("name", "keywords", keywordList.join(", "))
  upsertMeta("name", "robots", robots)
  upsertMeta("name", "author", "Bhanu Dova")

  upsertMeta("property", "og:title", title)
  upsertMeta("property", "og:description", description)
  upsertMeta("property", "og:url", pageUrl)
  upsertMeta("property", "og:type", type)
  upsertMeta("property", "og:image", imageUrl)
  upsertMeta("property", "og:site_name", "Bhanu Dova")

  upsertMeta("name", "twitter:card", "summary_large_image")
  upsertMeta("name", "twitter:title", title)
  upsertMeta("name", "twitter:description", description)
  upsertMeta("name", "twitter:image", imageUrl)
}

export function setJsonLd(scriptId, data) {
  const existing = document.getElementById(scriptId)
  if (existing) {
    existing.remove()
  }

  if (!data) return

  const script = document.createElement("script")
  script.id = scriptId
  script.type = "application/ld+json"
  script.text = JSON.stringify(data)
  document.head.appendChild(script)
}
