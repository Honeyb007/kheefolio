import { motion } from "framer-motion";

const skills = [
  { cat: "Frontend", items: ["React", "Vite", "Framer Motion", "HTML/CSS", "JavaScript"] },
  { cat: "Backend", items: ["Node.js", "Express", "Python", "PHP"] },
  { cat: "Data & AI", items: ["Groq", "scikit-learn", "Streamlit", "gTTS"] },
  { cat: "Database", items: ["MongoDB", "MySQL", "SQLite"] },
  { cat: "Web3", items: ["Solidity", "Ethereum", "MetaMask", "Sepolia"] },
  { cat: "Tools", items: ["Git", "GitHub", "Vercel", "Render", "Figma"] },
];

export default function About() {
  return (
    <section id="about" style={{ padding: "8rem 2.5rem", background: "var(--brown)", position: "relative", overflow: "hidden" }}>
      <style>{`
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6rem; align-items: start; }
        .about-photo-text { display: flex; gap: 1.5rem; align-items: flex-start; }
        @media (max-width: 768px) {
          #about { padding: 5rem 1.25rem !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .about-photo-text { flex-direction: column; }
          .about-photo-text img { width: 120px !important; height: 150px !important; }
        }
      `}</style>

      <div style={{ position: "absolute", top: "-200px", right: "-200px", width: "500px", height: "500px", borderRadius: "50%", background: "rgba(196,98,45,0.08)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="about-grid">
          {/* Left */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--terracotta)", letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: "1rem" }}
            >
              About me
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: "var(--cream)", letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: "2rem" }}
            >
              I'm Khee, a creative<br />
              <em style={{ color: "var(--terracotta)" }}>developer who builds</em><br />
              things that stick.
            </motion.h2>

            <motion.div
              className="about-photo-text"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img src="/khee.jpeg" alt="Khee" style={{ flexShrink: 0, width: "130px", height: "160px", borderRadius: "1rem", objectFit: "cover" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p style={{ color: "rgba(247,243,238,0.7)", fontSize: "0.93rem", lineHeight: 1.8 }}>
                  I'm a final-year Computer Science student who somehow ended up building Web3 platforms, AI reading apps, RPG games, and fintech tools all at once. That's just how my brain works; restless, curious, always cooking something.
                </p>
                <p style={{ color: "rgba(247,243,238,0.7)", fontSize: "0.93rem", lineHeight: 1.8 }}>
                  I love art, drawing, and poetry. Lines that do something to you. That same sensibility bleeds into my code. I care about how things feel, not just whether they function. Pretty and functional aren't opposites. I refuse to choose.
                </p>
                <p style={{ color: "rgba(247,243,238,0.7)", fontSize: "0.93rem", lineHeight: 1.8 }}>
                  Currently active in the Solana/Web3 ecosystem as a Symbal Ambassador and SuperteamNG member. Based in Nigeria, building for everywhere.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right — skills */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
              style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--terracotta)", letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: "2rem" }}
            >
              What I work with
            </motion.span>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
              {skills.map((group, i) => (
                <motion.div key={group.cat} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}>
                  <span style={{ fontSize: "0.72rem", color: "rgba(247,243,238,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, display: "block", marginBottom: "0.6rem" }}>
                    {group.cat}
                  </span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {group.items.map(item => (
                      <span key={item} style={{ fontSize: "0.85rem", color: "var(--cream)", background: "rgba(247,243,238,0.07)", border: "1px solid rgba(247,243,238,0.1)", padding: "0.35rem 0.85rem", borderRadius: "2rem", fontWeight: 400, transition: "all 0.2s ease", cursor: "default" }}
                        onMouseEnter={e => { e.target.style.background = "rgba(196,98,45,0.2)"; e.target.style.borderColor = "rgba(196,98,45,0.4)"; e.target.style.color = "var(--terracotta-light)"; }}
                        onMouseLeave={e => { e.target.style.background = "rgba(247,243,238,0.07)"; e.target.style.borderColor = "rgba(247,243,238,0.1)"; e.target.style.color = "var(--cream)"; }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}