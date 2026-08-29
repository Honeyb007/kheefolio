import { motion } from "framer-motion";
import { GitBranch, Link, User } from "lucide-react";

const socials = [
  { icon: GitBranch, label: "GitHub", handle: "@Honeyb007", href: "https://github.com/Honeyb007" },
  { icon: Link, label: "X (Twitter)", handle: "@Khee", href: "https://x.com/KudiratObo30415" },
  { icon: User, label: "LinkedIn", handle: "Kudirat Ovayami", href: "https://www.linkedin.com/in/dev-khee" },
  { icon: Link, label: "WhatsApp", handle: "__khee", href: "https://wa.me/2348141736141" },
];

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "8rem 2.5rem", maxWidth: "1200px", margin: "0 auto" }}>
      <style>{`
        .contact-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 6rem; align-items: center; }
        @media (max-width: 768px) {
          #contact { padding: 5rem 1.25rem !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>

      <div className="contact-grid">
        <div>
          <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--terracotta)", letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: "1rem" }}
          >
            Let's talk
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, color: "var(--brown)", letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: "1.5rem" }}
          >
            Got an idea?<br /><em style={{ color: "var(--terracotta)" }}>Let's build it.</em>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "var(--brown-light)", fontSize: "1rem", lineHeight: 1.8, maxWidth: "380px" }}
          >
            Whether it's a freelance gig, a collaboration, or just something you want to talk through, I'm here. Find me on any of these.
          </motion.p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {socials.map(({ icon: Icon, label, handle, href }, i) => (
            <motion.a key={label} href={href} target="_blank" rel="noreferrer"
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              whileHover={{ x: 6 }}
              style={{
                display: "flex", alignItems: "center", gap: "1.25rem",
                padding: "1.25rem 1.5rem", borderRadius: "1rem",
                border: "1px solid var(--cream-dark)", background: "var(--white)",
                textDecoration: "none", transition: "border-color 0.25s, box-shadow 0.25s",
                cursor: href === "#" ? "not-allowed" : "pointer",
                opacity: href === "#" ? 0.5 : 1
              }}
              onMouseEnter={e => { if (href !== "#") { e.currentTarget.style.borderColor = "var(--terracotta)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(196,98,45,0.1)"; }}}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--cream-dark)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "0.75rem", background: "var(--cream-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={20} color="var(--brown)" />
              </div>
              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--brown-light)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.2rem" }}>{label}</div>
                <div style={{ fontSize: "1rem", fontWeight: 500, color: "var(--brown)" }}>{handle}</div>
              </div>
              {href === "#" && (
                <span style={{ marginLeft: "auto", fontSize: "0.68rem", color: "var(--brown-light)", background: "var(--cream-dark)", padding: "0.2rem 0.6rem", borderRadius: "2rem", letterSpacing: "0.06em" }}>Soon</span>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}