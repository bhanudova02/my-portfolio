export const categories = [
  {
    slug: "hero-sections",
    name: "Hero Sections",
    description: "Bold landing hero layouts for storefront homepages.",
  },
  {
    slug: "carousels",
    name: "Carousels",
    description: "Scrollable product and promo sliders for engagement.",
  },
  {
    slug: "headers",
    name: "Headers",
    description: "Navigation and announcement header section designs.",
  },
  {
    slug: "grids",
    name: "Grids",
    description: "Clean product and feature grid presentation blocks.",
  },
  {
    slug: "gallery",
    name: "Gallery",
    description: "Image-rich gallery sections for storytelling and brand.",
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((item) => item.slug === slug);
}
