import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Destinations from "./components/Destinations"
import Explore from "./components/Explore"
import Contact from "./components/Contact"
import "./styles/globals.css"

export default function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Destinations />
      <Explore />
      <Contact />
    </div>
  )
}
