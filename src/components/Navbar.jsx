import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Work", "About", "Contact"];

  return (
    <>
      <style>{`
        .nav-links { display: flex; gap: 2.5rem; align-items: center; }
        .hamburger { display: none; background: none; border: none; cursor: pointer; padding: 0.5rem; }
        .mobile-menu { display: none; }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .hamburger { display: flex !important; }
          .mobile-menu.open {
            display: flex; flex-direction: column; gap: 1.5rem;
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: var(--cream); z-index: 99;
            align-items: center; justify-content: center;
          }
        }
      `}</style>

      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: "1.25rem 2.5rem",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: scrolled ? "rgba(247,243,238,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(196,98,45,0.12)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <a href="#" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--brown)", textDecoration: "none", letterSpacing: "-0.02em" }}>
          khee.
        </a>

        {/* Desktop links */}
        <div className="nav-links">
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              style={{ color: "var(--brown-mid)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "var(--terracotta)"}
              onMouseLeave={e => e.target.style.color = "var(--brown-mid)"}
            >
              {link}
            </a>
          ))}
          <a href="https://github.com/Honeyb007" target="_blank" rel="noreferrer"
            style={{ background: "var(--brown)", color: "var(--cream)", padding: "0.5rem 1.25rem", borderRadius: "2rem", fontSize: "0.8rem", fontWeight: 500, textDecoration: "none", letterSpacing: "0.04em", textTransform: "uppercase", transition: "background 0.2s" }}
            onMouseEnter={e => e.target.style.background = "var(--terracotta)"}
            onMouseLeave={e => e.target.style.background = "var(--brown)"}
          >
            GitHub
          </a>
        </div>

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} color="var(--brown)" /> : <Menu size={24} color="var(--brown)" />}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {links.map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "var(--brown)", textDecoration: "none" }}
          >
            {link}
          </a>
        ))}
        <a href="https://github.com/Honeyb007" target="_blank" rel="noreferrer"
          style={{ background: "var(--brown)", color: "var(--cream)", padding: "0.75rem 2rem", borderRadius: "3rem", fontSize: "0.9rem", fontWeight: 500, textDecoration: "none", marginTop: "1rem" }}
        >
          GitHub
        </a>
      </div>
    </>
  );
}