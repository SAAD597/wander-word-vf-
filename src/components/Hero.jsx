import "./Hero.css"

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">WanderWorld</h1>
        <p className="hero-subtitle">Discover cinematic destinations that glow with mystery and wonder.</p>
        <button className="hero-button">Explore Now</button>
      </div>
      <div className="hero-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>
    </section>
  )
}
