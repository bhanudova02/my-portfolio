export const SITE_URL = "https://bhanudova.in"
export const BRAND_KEYWORDS = [
  "Bhanu Dova",
  "bhanudova",
  "bhanudova.in",
  "Bhanu Dova",
  "bhanu dova",
  "dova bhanu",
  "Telugu Shopify Developer",
  "Bhanu Dova Shopify developer",
  "shopify developer",
  "telugu shopify developer",
  "shopify liquid developer",
  "shopify theme developer",
  "shopify expert",
  "hire shopify developer",
  "custom shopify sections",
  "Shopify Liquid Expert",
  "Bhanu Dova Portfolio",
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

  // Open Graph
  upsertMeta("property", "og:title", title)
  upsertMeta("property", "og:description", description)
  upsertMeta("property", "og:url", pageUrl)
  upsertMeta("property", "og:type", type)
  upsertMeta("property", "og:image", imageUrl)
  upsertMeta("property", "og:site_name", "Bhanu Dova")

  // Twitter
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

/**
 * Generates the main schema for the website and personal profile.
 * Use this on the home page or as a global fallback.
 */
export function getBaseSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        "name": "Bhanu Dova",
        "alternateName": ["BhanuDova", "Bhanudova", "bhanuDova", "Bhanu Dova", "bhanu dova", "dova bhanu"],
        "url": SITE_URL,
        "jobTitle": "Experienced Shopify Developer",
        "description": "Bhanu Dova (BhanuDova, Bhanudova, Bhanu Dova) is a Telugu Shopify developer specializing in Shopify Liquid, custom sections, and ecommerce storefront UI.",
        "sameAs": [
          "https://github.com/bhanudova",
          // Add other social profiles here
        ],
        "knowsAbout": [
          "Shopify",
          "Shopify Liquid",
          "Shopify Theme Development",
          "React",
          "JavaScript",
          "E-commerce Strategy",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "name": "Bhanu Dova | Shopify Development Expert",
        "url": SITE_URL,
        "publisher": { "@id": `${SITE_URL}/#person` },
        "inLanguage": "en",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${SITE_URL}/blog?q={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        "name": "Bhanu Dova Shopify Development Services",
        "url": SITE_URL,
        "image": DEFAULT_IMAGE_URL,
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "IN"
        },
        "priceRange": "$$",
        "serviceType": [
          "Shopify theme development",
          "Shopify Liquid development",
          "Custom Shopify sections",
          "Shopify storefront UI development"
        ],
        "areaServed": "Worldwide"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": SITE_URL
          }
        ]
      }
    ]
  }
}
