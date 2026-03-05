import PortfolioAboutSection from "./portfolio/PortfolioAboutSection"
import PortfolioContactSection from "./portfolio/PortfolioContactSection"
import PortfolioExperienceSection from "./portfolio/PortfolioExperienceSection"
import PortfolioHeroSection from "./portfolio/PortfolioHeroSection"
import PortfolioProjectsSection from "./portfolio/PortfolioProjectsSection"

export default function HomePage() {
  return (
    <main>
      <PortfolioHeroSection />
      <PortfolioAboutSection />
      <PortfolioExperienceSection />
      <PortfolioProjectsSection />
      <PortfolioContactSection />
    </main>
  )
}
