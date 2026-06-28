import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{ borderTop: "1px solid var(--cream-dark)" }}
    >
      <style>{`
        .footer-inner { max-width: 1200px; margin: 0 auto; padding: 2rem 2.5rem; display: flex; justify-content: space-between; align-items: center; }
        @media (max-width: 768px) {
          .footer-inner { flex-direction: column; gap: 1rem; text-align: center; padding: 2rem 1.25rem; }
        }
      `}</style>
      <div className="footer-inner">
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--brown)" }}>khee.</span>
        <span style={{ fontSize: "0.8rem", color: "var(--brown-light)" }}>Designed & built by Khee · {new Date().getFullYear()}</span>
        <a href="#" style={{ fontSize: "0.8rem", color: "var(--brown-light)", textDecoration: "none", transition: "color 0.2s" }}
          onMouseEnter={e => e.target.style.color = "var(--terracotta)"}
          onMouseLeave={e => e.target.style.color = "var(--brown-light)"}
        >
          Back to top ↑
        </a>
      </div>
    </motion.footer>
  );
}