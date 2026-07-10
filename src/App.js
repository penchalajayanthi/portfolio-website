import { useState, useEffect, useRef } from "react";
import { data } from "./data";

const NAV = ["About", "Skills", "Projects", "Experience", "Certifications", "Contact"];
const COLORS = ["#B8860B", "#C8952A", "#A0522D", "#8B6914", "#CD853F", "#DAA520", "#D2691E"];

const T = {
  bg:        "#FAF6EF",
  bgCard:    "#FFF8EE",
  bgDeep:    "#F5EDD8",
  border:    "#E8D9B8",
  borderAcc: "#C8A84B",
  gold:      "#B8860B",
  goldLight: "#DAA520",
  goldDark:  "#7A5C00",
  text:      "#2C1F0E",
  textMid:   "#5C4A2A",
  textMuted: "#8C7A5A",
  textFaint: "#B8A882",
  accent:    "#C8952A",
  accentSoft:"#F5E6C0",
  shadow:    "rgba(100,70,10,0.10)",
};

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold }
    );

    if (ref.current) obs.observe(ref.current);

    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function Tag({ label, color }) {
  return (
    <span style={{
      background: color + "22",
      color: color,
      border: `1px solid ${color}55`,
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 700,
      padding: "3px 10px",
      letterSpacing: "0.03em",
      whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

function Section({ id, children }) {
  const [ref, inView] = useInView();
  return (
    <section id={id} ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(36px)",
      transition: "opacity 0.75s ease, transform 0.75s ease",
      marginBottom: "5.5rem",
    }}>
      {children}
    </section>
  );
}

function GitHubIcon({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
function LinkedInIcon({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}
function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0,
      background: "rgba(44,31,14,0.55)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, padding: 24,
      backdropFilter: "blur(6px)",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: T.bgCard,
        border: `1.5px solid ${T.borderAcc}`,
        borderRadius: 22,
        maxWidth: 580,
        width: "100%",
        padding: "2rem",
        position: "relative",
        boxShadow: `0 8px 48px rgba(100,70,10,0.18)`,
        maxHeight: "90vh",
        overflowY: "auto",
      }}>
        {/* Back button */}
        <button onClick={onClose} style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: T.accentSoft,
          border: `1px solid ${T.borderAcc}`,
          borderRadius: 8, padding: "6px 14px",
          color: T.goldDark, fontSize: 13, fontWeight: 700,
          cursor: "pointer", marginBottom: 20, fontFamily: "inherit",
        }}>
          ← Back to Portfolio
        </button>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 11, color: project.color, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>{project.type}</span>
          <span style={{ fontSize: 11, color: T.textFaint }}>{project.year}</span>
        </div>

        <h2 style={{ color: T.text, fontSize: "1.25rem", fontWeight: 800, marginBottom: 14, lineHeight: 1.3 }}>
          {project.title}
        </h2>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
          {project.tags.map((t) => <Tag key={t} label={t} color={project.color} />)}
        </div>

        <p style={{ color: T.textMid, fontSize: 14, marginBottom: 20, lineHeight: 1.75 }}>{project.description}</p>

        <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
          {project.bullets.map((b, i) => (
            <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ color: project.color, marginTop: 4, fontSize: 10, flexShrink: 0 }}>▸</span>
              <span style={{ color: T.textMid, fontSize: 13.5, lineHeight: 1.65 }}>{b}</span>
            </li>
          ))}
        </ul>

        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            marginTop: 24, padding: "9px 18px",
            background: T.accentSoft,
            border: `1px solid ${T.borderAcc}`,
            borderRadius: 10, color: T.goldDark,
            textDecoration: "none", fontSize: 13, fontWeight: 700,
          }}>
            <GitHubIcon size={15} color={T.goldDark} /> View on GitHub
          </a>
        )}
      </div>
    </div>
  );
}

function AddProjectForm({ onAdd, onCancel }) {
  const [form, setForm] = useState({
    title: "", type: "Personal Project", year: new Date().getFullYear().toString(),
    tags: "", description: "", color: "#B8860B",
    bullets: ["", "", ""], github: "",
  });

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    onAdd({
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      bullets: form.bullets.filter(Boolean),
    });
  };

  const inp = (extra = {}) => ({
    background: T.bg,
    border: `1px solid ${T.border}`,
    borderRadius: 9, padding: "9px 12px",
    color: T.text, fontSize: 14,
    width: "100%", boxSizing: "border-box",
    outline: "none", fontFamily: "inherit", ...extra,
  });

  const lbl = { fontSize: 11, color: T.textMuted, letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: 6 };

  return (
    <div style={{ background: T.bgCard, border: `1.5px solid ${T.borderAcc}`, borderRadius: 18, padding: "1.75rem", marginBottom: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <h3 style={{ color: T.text, fontSize: 16, fontWeight: 800, margin: 0 }}>Add New Project</h3>
        <button onClick={onCancel} style={{ background: "none", border: "none", color: T.textMuted, fontSize: 20, cursor: "pointer" }}>✕</button>
      </div>
      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div><label style={lbl}>Title *</label><input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="My Project" style={inp()} /></div>
          <div><label style={lbl}>Year</label><input value={form.year} onChange={e => setForm(f => ({ ...f, year: e.target.value }))} placeholder="2024" style={inp()} /></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <label style={lbl}>Type</label>
            <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} style={inp()}>
              {["Personal Project","Mini Project","Major Project","Open Source","Internship Project"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div><label style={lbl}>Tags (comma-separated)</label><input value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} placeholder="React, Python" style={inp()} /></div>
        </div>
        <div><label style={lbl}>GitHub URL</label><input value={form.github} onChange={e => setForm(f => ({ ...f, github: e.target.value }))} placeholder="https://github.com/..." style={inp()} /></div>
        <div><label style={lbl}>Description</label><textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} placeholder="What does this project do?" style={inp({ resize: "vertical" })} /></div>
        {[0,1,2].map(i => (
          <div key={i}><label style={lbl}>Bullet Point {i+1}</label>
            <input value={form.bullets[i]} onChange={e => setForm(f => ({ ...f, bullets: f.bullets.map((b,j) => j===i ? e.target.value : b) }))} placeholder={`Key feature ${i+1}`} style={inp()} />
          </div>
        ))}
        <div>
          <label style={lbl}>Accent Color</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {COLORS.map(c => (
              <button key={c} onClick={() => setForm(f => ({ ...f, color: c }))}
                style={{ width: 30, height: 30, borderRadius: "50%", background: c, border: form.color === c ? `3px solid ${T.text}` : `2px solid transparent`, cursor: "pointer" }} />
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={handleSubmit} style={{ padding: "10px 24px", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer", background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`, color: "#fff", border: "none", fontFamily: "inherit" }}>
            Add to Portfolio
          </button>
          <button onClick={onCancel} style={{ padding: "10px 20px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", background: "transparent", color: T.textMuted, border: `1px solid ${T.border}`, fontFamily: "inherit" }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("About");
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState(data.projects);
  const [showForm, setShowForm] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const sections = NAV.map(n => document.getElementById(n));
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { threshold: 0.35 }
    );
    sections.forEach(s => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleAddProject = (proj) => {
    setProjects(p => [...p, proj]);
    setShowForm(false);
    setTimeout(() => document.getElementById("Projects")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const S = {
    root: { fontFamily: "'Sora','DM Sans',sans-serif", background: T.bg, color: T.text, minHeight: "100vh" },
    nav: {
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(250,246,239,0.92)", backdropFilter: "blur(14px)",
      borderBottom: `1px solid ${T.border}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 2rem", height: 62,
    },
    navLink: (active) => ({
      background: active ? T.accentSoft : "none",
      border: active ? `1px solid ${T.borderAcc}` : "1px solid transparent",
      color: active ? T.goldDark : T.textMuted,
      borderRadius: 8, padding: "5px 13px", fontSize: 13,
      cursor: "pointer", fontWeight: active ? 700 : 400,
      transition: "all 0.18s", fontFamily: "inherit",
    }),
    sectionLabel: { fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", color: T.gold, textTransform: "uppercase", marginBottom: "0.4rem" },
    sectionTitle: { fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontWeight: 800, letterSpacing: "-0.5px", color: T.text, marginBottom: "2rem" },
    card: { background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 16, padding: "1.5rem" },
    grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 },
    projCard: (color, isHovered) => ({
      background: isHovered ? T.accentSoft : T.bgCard,
      border: `1px solid ${isHovered ? T.borderAcc : T.border}`,
      borderRadius: 18, padding: "1.5rem", cursor: "pointer",
      transition: "transform 0.22s, box-shadow 0.22s, border-color 0.22s, background 0.22s",
      transform: isHovered ? "translateY(-5px)" : "none",
      boxShadow: isHovered ? `0 10px 32px ${T.shadow}` : "none",
    }),
    btn: (primary) => ({
      padding: "10px 24px", borderRadius: 10, fontSize: 14, fontWeight: 700,
      cursor: "pointer", transition: "all 0.18s", fontFamily: "inherit",
      background: primary ? `linear-gradient(135deg, ${T.gold}, ${T.goldLight})` : "transparent",
      color: primary ? "#fff" : T.goldDark,
      border: primary ? "none" : `1px solid ${T.borderAcc}`,
    }),
  };

  return (
    <div style={S.root}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={S.nav}>
        <span style={{ fontWeight: 800, color: T.gold, fontSize: 16, letterSpacing: "-0.5px" }}>PJ.</span>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {NAV.map(n => (
            <button key={n} onClick={() => scrollTo(n)} style={S.navLink(activeSection === n)}>{n}</button>
          ))}
        </div>
        <a href={data.github} target="_blank" rel="noreferrer"
          style={{ display: "flex", alignItems: "center", gap: 6, color: T.textMuted, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
          <GitHubIcon size={16} color={T.textMuted} /> GitHub
        </a>
      </nav>

      <main style={{ maxWidth: 940, margin: "0 auto", padding: "0 1.5rem" }}>

        {/* HERO */}
        <section id="About" style={{
          minHeight: "100vh", display: "flex", flexDirection: "column",
          justifyContent: "center", alignItems: "center", textAlign: "center",
          padding: "6rem 1rem 3rem", position: "relative", overflow: "hidden",
        }}>
          {/* warm radial glow */}
          <div style={{
            position: "absolute", width: 700, height: 700, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,149,42,0.10) 0%, transparent 70%)",
            top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none",
          }} />
          {/* avatar */}
          <div style={{
            width: 96, height: 96, borderRadius: "50%",
            background: `linear-gradient(135deg, ${T.gold} 0%, ${T.goldLight} 100%)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 30, fontWeight: 800, color: "#fff",
            marginBottom: "1.5rem", letterSpacing: "-1px",
            boxShadow: `0 0 0 5px rgba(184,134,11,0.18), 0 0 0 10px rgba(184,134,11,0.07)`,
          }}>PJ</div>

          <h1 style={{
            fontSize: "clamp(2.2rem, 7vw, 4rem)", fontWeight: 800, letterSpacing: "-2px",
            lineHeight: 1.08, marginBottom: "0.75rem",
            background: `linear-gradient(135deg, ${T.goldDark} 20%, ${T.accent} 100%)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            {data.name}
          </h1>
          <p style={{ fontSize: "1rem", color: T.textMuted, marginBottom: "2rem", letterSpacing: "0.05em" }}>
            {data.tagline}
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: "2.5rem" }}>
            <button style={S.btn(true)} onClick={() => scrollTo("Projects")}>View Projects</button>
            <a href={data.github} target="_blank" rel="noreferrer"
              style={{ ...S.btn(false), display: "inline-flex", alignItems: "center", gap: 7, textDecoration: "none" }}>
              <GitHubIcon size={15} color={T.goldDark} /> GitHub
            </a>
            <a href={data.LinkedIn} target="_blank" rel="noreferrer"
              style={{ ...S.btn(false), display: "inline-flex", alignItems: "center", gap: 7, textDecoration: "none" }}>
              <LinkedInIcon size={15} color={T.goldDark} /> LinkedIn
            </a>
            <button style={S.btn(false)} onClick={() => scrollTo("Contact")}>Contact Me</button>
          </div>

          <p style={{ maxWidth: 580, color: T.textMid, fontSize: 15, lineHeight: 1.85 }}>
            {data.summary}
          </p>

          <div style={{ display: "flex", gap: 36, marginTop: "3rem", flexWrap: "wrap", justifyContent: "center" }}>
            {data.education.map(e => (
              <div key={e.degree} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 26, fontWeight: 800, color: T.gold, letterSpacing: "-1px" }}>{e.cgpa}</div>
                <div style={{ fontSize: 10, color: T.textFaint, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 2 }}>CGPA · {e.year}</div>
              </div>
            ))}
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: T.accent, letterSpacing: "-1px" }}>4</div>
              <div style={{ fontSize: 10, color: T.textFaint, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 2 }}>Projects</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#A0522D", letterSpacing: "-1px" }}>5+</div>
              <div style={{ fontSize: 10, color: T.textFaint, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 2 }}>Certifications</div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <Section id="Skills">
          <p style={S.sectionLabel}>What I know</p>
          <h2 style={S.sectionTitle}>Technical Skills</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {Object.entries(data.skills).map(([cat, items]) => (
              <div key={cat} style={{ ...S.card, display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ minWidth: 130, fontSize: 11, fontWeight: 700, color: T.gold, letterSpacing: "0.08em", textTransform: "uppercase", paddingTop: 4 }}>{cat}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, flex: 1 }}>
                  {items.map(s => (
                    <span key={s} style={{ background: T.accentSoft, color: T.textMid, borderRadius: 8, padding: "5px 12px", fontSize: 13 }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="Projects">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: "0.5rem" }}>
            <div>
              <p style={S.sectionLabel}>What I've built</p>
              <h2 style={{ ...S.sectionTitle, marginBottom: 0 }}>Projects</h2>
            </div>
            <button onClick={() => setShowForm(s => !s)} style={S.btn(false)}>
              {showForm ? "✕ Cancel" : "+ Add Project"}
            </button>
          </div>
          <p style={{ color: T.textMuted, fontSize: 13, marginBottom: 28 }}>Click any card to see full details and GitHub link.</p>

          {showForm && <AddProjectForm onAdd={handleAddProject} onCancel={() => setShowForm(false)} />}

          <div style={S.grid2}>
            {projects.map((p, i) => (
              <div key={i}
                style={S.projCard(p.color, hovered === i)}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setSelectedProject(p)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 6 }}>
                  <span style={{ fontSize: 10, color: p.color, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>{p.type}</span>
                  <span style={{ fontSize: 10, color: T.textFaint }}>{p.year}</span>
                </div>
                <h3 style={{ fontSize: 15.5, fontWeight: 800, color: T.text, marginBottom: 12, lineHeight: 1.4 }}>{p.title}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
                  {p.tags.slice(0, 4).map(t => <Tag key={t} label={t} color={p.color} />)}
                </div>
                <p style={{ fontSize: 13, color: T.textMuted, lineHeight: 1.65, marginBottom: 16 }}>
                  {p.description?.slice(0, 110)}…
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: p.color, fontWeight: 700 }}>Details →</span>
                  {p.github && <GitHubIcon size={14} color={T.textFaint} />}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="Experience">
          <p style={S.sectionLabel}>Work history</p>
          <h2 style={S.sectionTitle}>Experience</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {data.experience.map((e, i) => {
            const isVirtual = !!e.badge;
            const borderColor = isVirtual ? "#C8952A" : T.gold;
            return (
            <div key={i} style={{ ...S.card, borderLeft: `3px solid ${borderColor}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                    <h3 style={{ fontSize: 17, fontWeight: 800, color: T.text, margin: 0 }}>{e.role}</h3>
                    {e.badge && (
                      <span style={{
                        fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
                        background: "#FFF3CD", color: "#7A5C00",
                        border: "1px solid #C8952A", borderRadius: 20,
                        padding: "2px 10px", textTransform: "uppercase",
                      }}>{e.badge}</span>
                    )}
                  </div>
                  <span style={{ color: T.accent, fontSize: 13.5, fontWeight: 700 }}>{e.company}</span>
                </div>
                <span style={{ fontSize: 11, color: T.textMuted, background: T.accentSoft, borderRadius: 8, padding: "5px 12px", alignSelf: "flex-start", fontWeight: 600 }}>{e.period}</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 9 }}>
                {e.bullets.map((b, j) => (
                  <li key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: borderColor, marginTop: 5, fontSize: 9, flexShrink: 0 }}>▸</span>
                    <span style={{ color: T.textMid, fontSize: 14, lineHeight: 1.65 }}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            );
          })}
          </div>
        </Section>

        {/* CERTIFICATIONS */}
        <Section id="Certifications">
          <p style={S.sectionLabel}>Credentials & recognition</p>
          <h2 style={S.sectionTitle}>Certifications & Awards</h2>
          <div style={S.grid2}>
            <div style={S.card}>
              <h3 style={{ fontSize: 12, fontWeight: 700, color: T.gold, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 18 }}>Certifications</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {data.certifications.map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: T.gold, fontSize: 15, flexShrink: 0 }}>✓</span>
                    <span style={{ fontSize: 13.5, color: T.textMid, lineHeight: 1.55 }}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={S.card}>
              <h3 style={{ fontSize: 12, fontWeight: 700, color: T.accent, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 18 }}>Awards & Recognition</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {data.awards.map((a, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: T.accent, fontSize: 15, flexShrink: 0 }}>★</span>
                    <span style={{ fontSize: 13.5, color: T.textMid, lineHeight: 1.55 }}>{a}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 22, paddingTop: 18, borderTop: `1px solid ${T.border}` }}>
                <div style={{ fontSize: 11, color: T.textFaint, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>Languages</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {data.languages.map(l => (
                    <span key={l} style={{ background: T.accentSoft, borderRadius: 8, padding: "5px 12px", fontSize: 12, color: T.textMid }}>{l}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="Contact">
          <p style={S.sectionLabel}>Get in touch</p>
          <h2 style={S.sectionTitle}>Contact</h2>
          <div style={{ ...S.card, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 5 }}>
            {[
              { label: "Email", value: data.contact.email, href: `mailto:${data.contact.email}` },
              { label: "GitHub", value: "penchalajayanthi", href: data.github },
               { label: "Location", value: data.contact.location, href: null },
            ].map(c => (
              <div key={c.label}>
                <div style={{ fontSize: 10, color: T.textFaint, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 7 }}>{c.label}</div>
                {c.href ? (
                  <a href={c.href} target={c.label === "GitHub" ? "_blank" : undefined} rel="noreferrer"
                    style={{ color: T.gold, fontSize: 14, textDecoration: "none", fontWeight: 600, wordBreak: "break-all" }}>
                    {c.value}
                  </a>
                ) : (
                  <span style={{ color: T.textMid, fontSize: 14 }}>{c.value}</span>
                )}
              </div>
            ))}
          </div>
        </Section>

        <footer style={{ textAlign: "center", padding: "1.5rem 0 3rem", color: T.textFaint, fontSize: 12 }}>
          Built with React · {data.name} © {new Date().getFullYear()}
        </footer>
      </main>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  );
}