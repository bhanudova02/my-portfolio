import CategorySection from "./CategorySection"
import FeaturedSection from "./FeaturedSection"
import Hero from "./Hero"
import TutorialVideoSection from "./TutorialVideoSection"

function HomeSeoContent() {
  return (
    <section className="bg-white border-y border-gray-200">
      <div className="w-[90%] max-w-6xl mx-auto py-8 md:py-10">
        <h2 className="text-xl md:text-2xl font-bold text-zinc-800">
          Bhanu Dova Shopify Developer Services
        </h2>
        <p className="mt-3 text-sm md:text-base text-zinc-700 leading-relaxed">
          Looking for BhanuDova, Bhanudova, bhanuDova, Bhanu Dova, or bhanu dova? This is the official website
          of Bhanu Dova, a Telugu Shopify developer focused on custom Shopify theme development, Shopify Liquid
          coding, and reusable section architecture for fast ecommerce storefronts.
        </p>
        <p className="mt-3 text-sm md:text-base text-zinc-700 leading-relaxed">
          This site publishes Shopify-related tutorials, section examples, and practical frontend implementation
          patterns for merchants and developers who want better Shopify UX, conversion-focused layouts, and clean
          Liquid code.
        </p>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HomeSeoContent />
      <FeaturedSection />
      <TutorialVideoSection />
      <CategorySection />
    </main>
  )
}
