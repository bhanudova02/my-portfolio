import HeroImage from "../assets/hero.png";
import HeroAltImage from "../assets/hero-1.jpg";
import PromoImage from "../assets/section_img/PromotionalGridSection.png";

export const blogPosts = [
  {
    slug: "custom-shopify-sections-faster",
    title: "How To Add Custom Shopify Sections Faster",
    excerpt: "A simple workflow to build and reuse custom Liquid sections in less time.",
    tag: "Guides",
    readTime: "5 min read",
    date: "Feb 11, 2026",
    image: HeroImage,
    content: [
      "Start with one reusable section layout and keep your schema clean and focused.",
      "Use clear naming for settings and blocks so future updates are easier.",
      "Test quickly in the theme editor, then duplicate the section pattern for similar use cases.",
    ],
  },
  {
    slug: "clean-liquid-section-structure",
    title: "Best Practices For Clean Liquid Section Structure",
    excerpt: "Organize your schema, settings, and markup so your sections stay maintainable.",
    tag: "Development",
    readTime: "7 min read",
    date: "Feb 10, 2026",
    image: HeroAltImage,
    content: [
      "Keep schema labels short and descriptive for merchants.",
      "Split complex markup into small, readable blocks.",
      "Group related settings and avoid duplicated control fields when possible.",
    ],
  },
  {
    slug: "prebuilt-sections-theme-ux",
    title: "How To Use Prebuilt Sections Without Breaking Theme UX",
    excerpt: "Integrate prebuilt blocks safely while preserving your store’s existing styles.",
    tag: "Tutorial",
    readTime: "6 min read",
    date: "Feb 09, 2026",
    image: PromoImage,
    content: [
      "Align spacing, typography, and button styles with your existing theme tokens.",
      "Avoid hardcoded colors when possible and map to your current style system.",
      "Preview on mobile and desktop before publishing the section to all pages.",
    ],
  },
  {
    slug: "shopify-section-performance-tips",
    title: "Section Performance Tips For Shopify Storefronts",
    excerpt: "Practical ideas to reduce render cost and improve real-world page speed.",
    tag: "Performance",
    readTime: "4 min read",
    date: "Feb 08, 2026",
    image: HeroImage,
    content: [
      "Use optimized media and avoid loading large assets above the fold.",
      "Keep section logic simple and remove unnecessary loops.",
      "Measure before and after with Lighthouse to validate improvements.",
    ],
  },
];

export function getBlogBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
