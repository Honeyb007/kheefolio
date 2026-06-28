import { motion } from "framer-motion";

const word = (text, delay) => (
  <motion.span
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    style={{ display: "inline-block", marginRight: "0.22em" }}
  >
    {text}
  </motion.span>
);

export default function Hero() {
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "5rem 2.5rem 3rem",
      maxWidth: "1300px", margin: "0 auto", position: "relative"
    }}>
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        .hero-grid { display: grid; grid-template-columns: 1fr 320px; gap: 4rem; align-items: center; width: 100%; }
        .hero-photo-col { display: flex; flex-direction: column; align-items: center; gap: 1rem; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .hero-photo-col { order: -1; max-width: 260px; margin: 0 auto; }
        }
      `}</style>

      <div className="hero-grid">
        {/* Left — text */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "2rem" }}
          >
            <span style={{
              width: "8px", height: "8px", borderRadius: "50%",
              background: "var(--terracotta)", display: "inline-block",
              animation: "pulse 2s infinite"
            }} />
            <span style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--brown-light)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Available for work
            </span>
          </motion.div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4.5vw, 4rem)",
            fontWeight: 700, lineHeight: 1.1,
            letterSpacing: "-0.03em", color: "var(--brown)",
            marginBottom: "1.75rem"
          }}>
            {word("I", 0.3)}{word("build", 0.38)}{word("things", 0.46)}
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "inline-block", fontStyle: "italic", color: "var(--terracotta)", margin: "0 0.22em" }}
            >
              pretty enough
            </motion.span>
            {word("to", 0.62)}{word("stare", 0.68)}{word("at", 0.74)}
            {word("and", 0.8)}{word("strong", 0.86)}{word("enough", 0.92)}
            {word("to", 0.98)}{word("actually", 1.04)}{word("work.", 1.10)}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            style={{ fontSize: "1rem", color: "var(--brown-light)", maxWidth: "460px", lineHeight: 1.75, marginBottom: "2.5rem" }}
          >
            Creative developer. I bring ideas to life at the intersection of art and code. I don't do boring.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <a href="#work" style={{
              background: "var(--brown)", color: "var(--cream)",
              padding: "0.8rem 1.8rem", borderRadius: "3rem",
              textDecoration: "none", fontSize: "0.875rem", fontWeight: 500,
              letterSpacing: "0.02em", transition: "all 0.25s ease", display: "inline-block"
            }}
              onMouseEnter={e => { e.target.style.background = "var(--terracotta)"; e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.target.style.background = "var(--brown)"; e.target.style.transform = "translateY(0)"; }}
            >
              See my work
            </a>
            <a href="#contact" style={{
              border: "1.5px solid var(--brown-light)", color: "var(--brown)",
              padding: "0.8rem 1.8rem", borderRadius: "3rem",
              textDecoration: "none", fontSize: "0.875rem", fontWeight: 500,
              letterSpacing: "0.02em", transition: "all 0.25s ease", display: "inline-block"
            }}
              onMouseEnter={e => { e.target.style.borderColor = "var(--terracotta)"; e.target.style.color = "var(--terracotta)"; e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.target.style.borderColor = "var(--brown-light)"; e.target.style.color = "var(--brown)"; e.target.style.transform = "translateY(0)"; }}
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* Right — photo */}
        <motion.div
          className="hero-photo-col"
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ width: "100%", aspectRatio: "3/4", borderRadius: "1.5rem", overflow: "hidden" }}>
            <img src="/khee.jpeg" alt="Khee" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{
            background: "var(--white)", border: "1px solid var(--cream-dark)",
            borderRadius: "3rem", padding: "0.5rem 1.25rem",
            display: "flex", alignItems: "center", gap: "0.5rem"
          }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 700, color: "var(--brown)" }}>Khee</span>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--terracotta)", display: "inline-block" }} />
            <span style={{ fontSize: "0.78rem", color: "var(--brown-light)" }}>Creative Developer</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        style={{ position: "absolute", bottom: "2.5rem", left: "2.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}
      >
        <motion.div
          animate={{ x: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          style={{ width: "40px", height: "1px", background: "var(--terracotta)" }}
        />
        <span style={{ fontSize: "0.7rem", color: "var(--brown-light)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Scroll</span>
      </motion.div>
    </section>
  );
}