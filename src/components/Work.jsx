import { motion } from "framer-motion";
import { featured, comingSoon, mentions } from "../data/projects";
import { ExternalLink, GitBranch, Clock } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } })
};

function ProjectCard({ project, index }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      style={{
        background: "var(--white)", borderRadius: "1.25rem",
        border: "1px solid var(--cream-dark)",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
      }}
      whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(44,26,14,0.1)" }}
    >
      <div style={{ width: "100%", aspectRatio: "16/9", overflow: "hidden", background: "var(--cream-dark)" }}>
        <img src={project.image} alt={project.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", transition: "transform 0.5s ease" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.04)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        />
      </div>
      <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.85rem", flexGrow: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span style={{ fontSize: "0.72rem", fontWeight: 500, color: "var(--terracotta)", letterSpacing: "0.08em", textTransform: "uppercase", background: "rgba(196,98,45,0.08)", padding: "0.3rem 0.75rem", borderRadius: "2rem" }}>
            {project.tag}
          </span>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" style={{ color: "var(--brown-light)", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--brown)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--brown-light)"}
              ><GitBranch size={17} /></a>
            )}
            {project.live && project.live !== "#" && (
              <a href={project.live} target="_blank" rel="noreferrer" style={{ color: "var(--brown-light)", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--terracotta)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--brown-light)"}
              ><ExternalLink size={17} /></a>
            )}
          </div>
        </div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.45rem", fontWeight: 700, color: "var(--brown)", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
          {project.name}
        </h3>
        <p style={{ color: "var(--brown-light)", fontSize: "0.88rem", lineHeight: 1.7, flexGrow: 1 }}>{project.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.25rem" }}>
          {project.tech.map(t => (
            <span key={t} style={{ fontSize: "0.7rem", color: "var(--brown-mid)", fontWeight: 500, background: "var(--cream-dark)", padding: "0.25rem 0.65rem", borderRadius: "2rem" }}>{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ComingSoonCard({ project, index }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      style={{ borderRadius: "1.25rem", padding: "2rem", border: "1.5px dashed var(--cream-dark)", display: "flex", flexDirection: "column", gap: "1rem" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
        <span style={{ fontSize: "0.72rem", fontWeight: 500, color: "var(--brown-light)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{project.tag}</span>
        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", background: "var(--cream-dark)", padding: "0.3rem 0.75rem", borderRadius: "2rem", flexShrink: 0 }}>
          <Clock size={12} color="var(--brown-light)" />
          <span style={{ fontSize: "0.68rem", color: "var(--brown-light)", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>Coming soon</span>
        </div>
      </div>
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--brown-mid)", letterSpacing: "-0.02em", lineHeight: 1.2 }}>{project.name}</h3>
      <p style={{ color: "var(--brown-light)", fontSize: "0.88rem", lineHeight: 1.7, opacity: 0.8 }}>{project.desc}</p>
    </motion.div>
  );
}

export default function Work() {
  return (
    <section id="work" style={{ padding: "8rem 2.5rem", maxWidth: "1200px", margin: "0 auto" }}>
      <style>{`
        .work-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; margin-bottom: 5rem; }
        .soon-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.25rem; margin-bottom: 5rem; }
        @media (max-width: 768px) {
          #work { padding: 5rem 1.25rem !important; }
          .work-grid { grid-template-columns: 1fr !important; }
          .soon-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ marginBottom: "4rem" }}>
        <span style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--terracotta)", letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: "0.75rem" }}>
          Selected Work
        </span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--brown)", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
          Things I've built that<br /><em style={{ color: "var(--terracotta)" }}>actually slap.</em>
        </h2>
      </motion.div>

      <div className="work-grid">
        {featured.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} style={{ marginBottom: "2rem" }}>
        <span style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--brown-light)", letterSpacing: "0.12em", textTransform: "uppercase" }}>In the lab</span>
      </motion.div>

      <div className="soon-grid">
        {comingSoon.map((p, i) => <ComingSoonCard key={p.id} project={p} index={i} />)}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} style={{ marginBottom: "2rem" }}>
        <span style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--brown-light)", letterSpacing: "0.12em", textTransform: "uppercase" }}>Honourable mentions — client gigs</span>
      </motion.div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
        {mentions.map((m, i) => (
          <motion.div key={m.name} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            style={{ background: "var(--white)", border: "1px solid var(--cream-dark)", borderRadius: "3rem", padding: "0.6rem 1.25rem", display: "flex", alignItems: "center", gap: "0.6rem" }}
          >
            <span style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--brown)" }}>{m.name}</span>
            <span style={{ fontSize: "0.72rem", color: "var(--brown-light)" }}>· {m.tag}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}