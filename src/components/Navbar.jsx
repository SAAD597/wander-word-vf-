"use client"

import { useState } from "react"
import "./Navbar.css"

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("home")

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setActiveLink(sectionId)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => scrollToSection("home")}>
          WanderWorld
        </div>
        <ul className="nav-menu">
          <li>
            <a onClick={() => scrollToSection("home")} className={activeLink === "home" ? "active" : ""}>
              Home
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection("about")} className={activeLink === "about" ? "active" : ""}>
              About
            </a>
          </li>
          <li>
            <a
              onClick={() => scrollToSection("destinations")}
              className={activeLink === "destinations" ? "active" : ""}
            >
              Destinations
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection("explore")} className={activeLink === "explore" ? "active" : ""}>
              Explore
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection("contact")} className={activeLink === "contact" ? "active" : ""}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
