import CategorySection from "./CategorySection"
import FeaturedSection from "./FeaturedSection"
import Hero from "./Hero"
import TutorialVideoSection from "./TutorialVideoSection"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedSection />
      <TutorialVideoSection />
      <CategorySection />
    </main>
  )
}
