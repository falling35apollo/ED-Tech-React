import { useState, useEffect } from "react";
import "./header.css";
import nextgenjcLogo from "./assets/nextgenjclogo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "scrolled" : ""}`}>
      <nav className="flex justify-between items-center mx-auto max-w-screen-xl px-4 py-2">
        
        {/* LOGO */}
        <a href="#" className="flex items-center gap-3 text-gray-900">
          <img src={nextgenjcLogo} className="h-8 sm:h-9" alt="NextGen JC Logo" />
          <span className="hidden md:inline text-xl font-semibold whitespace-nowrap">
            NextGen JC
          </span>
        </a>

        {/* DESKTOP NAV */}
        <ul className="hidden lg:flex items-center space-x-8 font-medium text-gray-900">
          {["Who We Help","Strategy","Solutions","Why Us","Insights","Book Call"].map(item => (
            <li key={item}>
              <a href="#" className="hover:text-blue-500 transition-colors duration-300">{item}</a>
            </li>
          ))}
        </ul>

        {/* RIGHT SIDE */}
        <div className="flex items-center">
          {/* GET STARTED BUTTON */}
          <a href="#"
             className="hidden sm:inline-flex text-gray-900 hover:bg-gray-100 font-medium rounded-md text-sm px-3 py-1.5 mr-2 transition-all">
            Get Started
          </a>

          {/* HAMBURGER */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="hamburger lg:hidden sm:inline-flex flex-col justify-center items-center space-y-1.5 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span className={`bar ${menuOpen ? "rotate-45" : ""}`}></span>
            <span className={`bar ${menuOpen ? "opacity-0" : ""}`}></span>
            <span className={`bar ${menuOpen ? "-rotate-45" : ""}`}></span>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96" : "max-h-0"}`}>
        <ul className="flex flex-col px-4 pb-4 space-y-3 font-medium text-gray-900 bg-white">
          {["Who We Help","Strategy","Solutions","Why Us","Insights","Book Call"].map(item => (
            <li key={item}>
              <a href="#" className="block py-2">{item}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Header;
