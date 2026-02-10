import CategorySection from "./components/CategorySection"
import FeaturedSection from "./components/FeaturedSection"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Hero from "./components/Hero"

function App() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-white">
        <Header />
      </header>
      <main>
        <Hero />
        <FeaturedSection />
        <CategorySection />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  )
}

export default App
