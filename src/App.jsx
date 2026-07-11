import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import PracticeAreas from './components/PracticeAreas.jsx'

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#F5F5F5]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <PracticeAreas />
      </main>
    </div>
  )
}
