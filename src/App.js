import './App.css';
import { useState, useEffect, useRef } from "react";

const SKILLS = [
  { name: "React.js", icon: "⚛️", level: 88, color: "#61dafb", cat: "Frontend" },
  { name: "JavaScript", icon: "🟨", level: 85, color: "#f7df1e", cat: "Frontend" },
  { name: "HTML & CSS", icon: "🎨", level: 92, color: "#e34c26", cat: "Frontend" },
  { name: "Node.js", icon: "🟢", level: 80, color: "#68a063", cat: "Backend" },
  { name: "Express.js", icon: "🚂", level: 78, color: "#ffffff", cat: "Backend" },
  { name: "MongoDB", icon: "🍃", level: 75, color: "#4db33d", cat: "Backend" },
  { name: "SQL", icon: "🗄️", level: 65, color: "#f29111", cat: "Backend" },
  { name: "Python", icon: "🐍", level: 60, color: "#3572A5", cat: "Language" },
  { name: "Git & GitHub", icon: "🐙", level: 82, color: "#f05032", cat: "Tools" },
  { name: "RESTful APIs", icon: "🔌", level: 83, color: "#06d6a0", cat: "Other" },
  { name: "C / Java", icon: "💻", level: 55, color: "#a8b2d8", cat: "Language" },
  { name: "UI/UX", icon: "🖌️", level: 70, color: "#ff4d6d", cat: "Other" },
];

const PROJECTS = [
  {
    title: "Weather Widget App",
    emoji: "🌤️",
    color: "#0a1a3d",
    accent: "#4bc8ef",
    tags: ["React.js", "RESTful API", "State Mgmt"],
    tagColors: ["b", "g", "p"],
    desc: "Responsive weather app with real-time data using third-party API. Shows temperature, AQI, weather conditions with dynamic UI updates and smooth error handling.",
    github: "https://github.com/luckysharma95",
    live: "#",
  },
  {
    title: "Wanderlust Travel Website",
    emoji: "✈️",
    color: "#0a2010",
    accent: "#06d6a0",
    tags: ["Node.js", "Express.js", "MongoDB", "HTML/CSS"],
    tagColors: ["g", "g", "y", "r"],
    desc: "Full-stack Airbnb-inspired travel listing app with user authentication, CRUD operations, RESTful APIs and MVC architecture.",
    github: "https://github.com/luckysharma95",
    live: "#",
  },
  {
    title: "Music Streaming App",
    emoji: "🎵",
    color: "#1a0a2e",
    accent: "#c77dff",
    tags: ["JavaScript", "HTML", "CSS", "UI/UX"],
    tagColors: ["y", "r", "b", "p"],
    desc: "Spotify-inspired music streaming app with play/pause, next/previous track controls and fully responsive UI optimized for all devices.",
    github: "https://github.com/luckysharma95",
    live: "#",
  },
];

const CERTS = [
  { name: "Full Stack Web Development", org: "Apna College – Sigma 6.0", icon: "🏆", color: "#ffd60a" },
  { name: "Job Application Essentials", org: "IBM", icon: "📜", color: "#4bc8ef" },
  { name: "YUVA AI", org: "TCS", icon: "🤖", color: "#06d6a0" },
  { name: "AI Fundamentals", org: "IBM", icon: "🧠", color: "#c77dff" },
  { name: "Project Management Fundamentals", org: "IBM", icon: "📊", color: "#ff4d6d" },
];

/* ─── HOOK: scroll reveal ─── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─── COMPONENTS ─── */

function Blob({ style }) {
  return <div style={{ position: "absolute", borderRadius: "50%", filter: "blur(90px)", opacity: 0.18, pointerEvents: "none", ...style }} />;
}

function NavBar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["About", "Skills", "Projects", "Certificates", "Contact"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "1rem 6%",
      background: scrolled ? "rgba(10,10,15,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      transition: "all 0.3s",
    }}>
      <div style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.4rem",
        background: "linear-gradient(90deg,#ff4d6d,#ffd60a)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
      }}>LS.dev</div>
      <div style={{ display: "flex", gap: "2rem" }}>
        {links.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{
            color: active === l.toLowerCase() ? "#ffd60a" : "#aaa",
            textDecoration: "none", fontSize: "0.88rem", letterSpacing: "0.04em",
            transition: "color 0.2s", fontFamily: "'DM Sans', sans-serif"
          }}>{l}</a>
        ))}
      </div>
    </nav>
  );
}

function HeroSection() {
  const [typed, setTyped] = useState("");
  const roles = ["MERN Stack Developer", "React.js Enthusiast", "Full Stack Builder", "CS Student @ IIMT"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
// eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const current = roles[roleIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTyped(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) setTimeout(() => setDeleting(true), 1400);
        else setCharIdx(c => c + 1);
      } else {
        setTyped(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) { setDeleting(false); setRoleIdx(r => (r + 1) % roles.length); setCharIdx(0); }
        else setCharIdx(c => c - 1);
      }
    }, deleting ? 45 : 80);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <section id="about" style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "120px 6% 60px", position: "relative", overflow: "hidden",
    }}>
      <Blob style={{ width: 560, height: 560, background: "#ff4d6d", top: -120, right: -100 }} />
      <Blob style={{ width: 420, height: 420, background: "#118ab2", bottom: 0, left: -80 }} />
      <Blob style={{ width: 300, height: 300, background: "#06d6a0", top: "45%", left: "38%" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 800 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 100, padding: "0.35rem 1rem", fontSize: "0.8rem",
          color: "#06d6a0", marginBottom: "1.6rem", letterSpacing: "0.07em",
          fontFamily: "'DM Sans', sans-serif"
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#06d6a0", display: "inline-block", animation: "pulse 2s infinite" }} />
          Available for Internship / Entry-Level Roles
        </div>

        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontSize: "clamp(3rem,7.5vw,5.8rem)",
          fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.02em", marginBottom: "1.2rem"
        }}>
          Hey, I'm<br />
          <span style={{ background: "linear-gradient(135deg,#ff4d6d,#ffd60a 50%,#06d6a0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Lucky Sharma
          </span>
        </h1>

        <div style={{
          fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.2rem,3vw,1.9rem)",
          fontWeight: 700, color: "#ffd60a", marginBottom: "1.4rem", minHeight: "2.4rem"
        }}>
          {typed}<span style={{ animation: "blink 1s infinite", color: "#ffd60a" }}>|</span>
        </div>

        <p style={{ color: "#aaa", fontSize: "1.05rem", maxWidth: 520, marginBottom: "2.4rem", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.75 }}>
          B.Tech CSE student at IIMT Meerut. I build full-stack web applications using the MERN stack — clean code, great UI, and solid performance.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a href="#projects" style={{
            padding: "0.85rem 2rem", borderRadius: 100, border: "none", cursor: "pointer",
            background: "linear-gradient(135deg,#ff4d6d,#7b2d8b)", color: "#fff",
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", fontWeight: 500,
            textDecoration: "none", boxShadow: "0 4px 24px rgba(255,77,109,0.3)",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 32px rgba(255,77,109,0.45)"; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 24px rgba(255,77,109,0.3)"; }}
          >View My Work →</a>
          <a href="mailto:lucky8449672576@gmail.com" style={{
            padding: "0.85rem 2rem", borderRadius: 100, cursor: "pointer",
            border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "#f0f0f0",
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", fontWeight: 500, textDecoration: "none",
            transition: "background 0.2s, border-color 0.2s"
          }}
            onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.07)"; e.target.style.borderColor = "rgba(255,255,255,0.4)"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(255,255,255,0.2)"; }}
          >Get In Touch</a>
        </div>

        {/* quick stats */}
        <div style={{ display: "flex", gap: "2.5rem", marginTop: "3rem", flexWrap: "wrap" }}>
          {[["3+", "Projects"], ["5+", "Certificates"], ["7.0", "SGPA"], ["2026", "Graduating"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "2rem", fontWeight: 800, color: "#ffd60a" }}>{n}</div>
              <div style={{ fontSize: "0.78rem", color: "#888", letterSpacing: "0.06em" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: "2.5rem", left: "6%", zIndex: 1, display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.78rem", color: "#666", letterSpacing: "0.1em", fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ width: 24, height: 40, border: "1px solid rgba(255,255,255,0.18)", borderRadius: 100, display: "flex", justifyContent: "center", paddingTop: 6 }}>
          <div style={{ width: 4, height: 8, background: "#ffd60a", borderRadius: 2, animation: "scrollAnim 1.6s ease infinite" }} />
        </div>
        SCROLL
      </div>
    </section>
  );
}

function SkillsSection() {
  const [ref, visible] = useReveal();
  const [filter, setFilter] = useState("All");
  const cats = ["All", "Frontend", "Backend", "Language", "Tools", "Other"];
  const filtered = filter === "All" ? SKILLS : SKILLS.filter(s => s.cat === filter);

  return (
    <section id="skills" ref={ref} style={{ padding: "100px 6%", background: "#111114" }}>
      <div style={{ fontSize: "0.75rem", letterSpacing: "0.16em", color: "#ff4d6d", textTransform: "uppercase", fontWeight: 500, marginBottom: "0.8rem", fontFamily: "'DM Sans', sans-serif" }}>My Toolkit</div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "0.6rem" }}>Technologies I Know</h2>
      <p style={{ color: "#888", marginBottom: "2rem", fontFamily: "'DM Sans', sans-serif" }}>From MERN stack to DevTools — everything I work with.</p>

      <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{
            padding: "0.4rem 1.1rem", borderRadius: 100, border: `1px solid ${filter === c ? "#ffd60a" : "rgba(255,255,255,0.12)"}`,
            background: filter === c ? "rgba(255,214,10,0.12)" : "transparent",
            color: filter === c ? "#ffd60a" : "#888", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", transition: "all 0.2s"
          }}>{c}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "1.1rem" }}>
        {filtered.map((sk, i) => (
          <div key={sk.name} style={{
            background: "#161618", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 16, padding: "1.4rem 1.3rem",
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: `opacity 0.5s ${i * 0.06}s, transform 0.5s ${i * 0.06}s`,
            position: "relative", overflow: "hidden",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
          >
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: sk.color, borderRadius: "0 0 16px 16px" }} />
            <div style={{ fontSize: "1.8rem", marginBottom: "0.6rem" }}>{sk.icon}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.2rem" }}>{sk.name}</div>
            <div style={{ fontSize: "0.75rem", color: "#666", marginBottom: "0.8rem" }}>{sk.cat}</div>
            <div style={{ height: 5, background: "rgba(255,255,255,0.07)", borderRadius: 100, overflow: "hidden" }}>
              <div style={{ height: "100%", width: visible ? `${sk.level}%` : "0%", background: sk.color, borderRadius: 100, transition: `width 1s ${i * 0.07}s ease` }} />
            </div>
            <div style={{ fontSize: "0.75rem", color: "#666", marginTop: "0.4rem", textAlign: "right" }}>{sk.level}%</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [ref, visible] = useReveal();
  return (
    <section id="projects" ref={ref} style={{ padding: "100px 6%", background: "#0d0d10" }}>
      <div style={{ fontSize: "0.75rem", letterSpacing: "0.16em", color: "#ff4d6d", textTransform: "uppercase", fontWeight: 500, marginBottom: "0.8rem", fontFamily: "'DM Sans', sans-serif" }}>My Work</div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "0.6rem" }}>Featured Projects</h2>
      <p style={{ color: "#888", marginBottom: "3rem", fontFamily: "'DM Sans', sans-serif" }}>A selection of projects that showcase my real-world skills.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.4rem" }}>
        {PROJECTS.map((p, i) => (
          <div key={p.title} style={{
            background: "#161618", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 20, overflow: "hidden",
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: `opacity 0.6s ${i * 0.15}s, transform 0.6s ${i * 0.15}s`,
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
          >
            {/* card header */}
            <div style={{
              height: 180, background: p.color, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "3.5rem", position: "relative", overflow: "hidden"
            }}>
              <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 60% 40%, ${p.accent}22, transparent 70%)` }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: p.accent }} />
              <span style={{ position: "relative", zIndex: 1 }}>{p.emoji}</span>
            </div>

            <div style={{ padding: "1.4rem" }}>
              <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", marginBottom: "0.9rem" }}>
                {p.tags.map(t => (
                  <span key={t} style={{
                    fontSize: "0.7rem", padding: "0.22rem 0.7rem", borderRadius: 100,
                    background: `${p.accent}18`, color: p.accent,
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 500, letterSpacing: "0.03em"
                  }}>{t}</span>
                ))}
              </div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.15rem", marginBottom: "0.5rem" }}>{p.title}</div>
              <p style={{ fontSize: "0.87rem", color: "#888", marginBottom: "1.2rem", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.65 }}>{p.desc}</p>
              <div style={{ display: "flex", gap: "1.2rem" }}>
                {[["🔗 Live Demo", p.live], ["📁 GitHub", p.github]].map(([label, href]) => (
                  <a key={label} href={href} style={{
                    fontSize: "0.83rem", color: "#888", textDecoration: "none",
                    fontFamily: "'DM Sans', sans-serif", transition: "color 0.2s"
                  }}
                    onMouseEnter={e => e.target.style.color = p.accent}
                    onMouseLeave={e => e.target.style.color = "#888"}
                  >{label}</a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CertificatesSection() {
  const [ref, visible] = useReveal();
  return (
    <section id="certificates" ref={ref} style={{ padding: "100px 6%", background: "#111114" }}>
      <div style={{ fontSize: "0.75rem", letterSpacing: "0.16em", color: "#ff4d6d", textTransform: "uppercase", fontWeight: 500, marginBottom: "0.8rem", fontFamily: "'DM Sans', sans-serif" }}>Credentials</div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "0.6rem" }}>Certificates & Achievements</h2>
      <p style={{ color: "#888", marginBottom: "3rem", fontFamily: "'DM Sans', sans-serif" }}>Verified certifications from IBM, TCS, and Apna College.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.1rem", marginBottom: "3rem" }}>
        {CERTS.map((c, i) => (
          <div key={c.name} style={{
            background: "#161618", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 16, padding: "1.4rem",
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: `opacity 0.5s ${i * 0.1}s, transform 0.5s ${i * 0.1}s`,
            borderLeft: `3px solid ${c.color}`,
          }}>
            <div style={{ fontSize: "1.8rem", marginBottom: "0.8rem" }}>{c.icon}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.3rem" }}>{c.name}</div>
            <div style={{ fontSize: "0.8rem", color: c.color }}>{c.org}</div>
          </div>
        ))}
      </div>

      {/* achievements */}
      <div style={{ background: "#161618", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "1.8rem" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.1rem", marginBottom: "1.2rem", color: "#ffd60a" }}>🏅 Achievements</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          {[
            ["🥈", "2nd Position", "AKTU Zonal Fest – Sports (Running)"],
            ["🥉", "3rd Position", "Quiz Competition – I.T.S College GZB"],
          ].map(([em, pos, ev]) => (
            <div key={ev} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <span style={{ fontSize: "1.4rem" }}>{em}</span>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9rem", color: "#ffd60a" }}>{pos}</div>
                <div style={{ fontSize: "0.8rem", color: "#888", fontFamily: "'DM Sans', sans-serif" }}>{ev}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [ref, visible] = useReveal();
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" ref={ref} style={{ padding: "100px 6%", background: "#0d0d10" }}>
      <div style={{ fontSize: "0.75rem", letterSpacing: "0.16em", color: "#ff4d6d", textTransform: "uppercase", fontWeight: 500, marginBottom: "0.8rem", fontFamily: "'DM Sans', sans-serif" }}>Get In Touch</div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "3rem" }}>Let's Work Together! 👋</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "5rem", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all 0.6s" }}>
        <div>
          <p style={{ color: "#888", marginBottom: "2rem", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.75 }}>
            Have a project in mind? An internship offer? Or just want to connect? Send me a message — I respond quickly!
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { icon: "📧", label: "Email", val: "lucky8449672576@gmail.com", color: "#06d6a0", href: "mailto:lucky8449672576@gmail.com" },
              { icon: "📱", label: "Phone", val: "+91 8449672576", color: "#4bc8ef", href: "tel:+918449672576" },
              { icon: "💼", label: "LinkedIn", val: "Lucky Sharma", color: "#0077b5", href: "https://www.linkedin.com/in/lucky-sharma-849071298/" },
              { icon: "🐙", label: "GitHub", val: "luckysharma95", color: "#ff4d6d", href: "https://github.com/luckysharma95" },
            ].map(link => (
              <a key={link.label} href={link.href} style={{
                display: "flex", alignItems: "center", gap: "1rem",
                padding: "1rem 1.3rem", borderRadius: 14,
                background: "#161618", border: "1px solid rgba(255,255,255,0.06)",
                textDecoration: "none", color: "#f0f0f0",
                transition: "transform 0.2s, border-color 0.2s",
                fontFamily: "'DM Sans', sans-serif"
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateX(4px)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
              >
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${link.color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>{link.icon}</div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "#666" }}>{link.label}</div>
                  <div style={{ fontSize: "0.9rem", color: link.color }}>{link.val}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
          {sent ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: "1rem" }}>
              <div style={{ fontSize: "3.5rem" }}>🎉</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.4rem", fontWeight: 700, color: "#06d6a0" }}>Message Sent!</div>
              <div style={{ color: "#888", fontFamily: "'DM Sans', sans-serif" }}>I'll get back to you soon.</div>
              <button onClick={() => setSent(false)} style={{ padding: "0.6rem 1.5rem", borderRadius: 100, border: "1px solid rgba(255,255,255,0.15)", background: "transparent", color: "#aaa", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>Send Another</button>
            </div>
          ) : (
            <>
              {[["Name", "text", "Your full name", "name"], ["Email", "email", "your@email.com", "email"]].map(([label, type, ph, key]) => (
                <div key={key}>
                  <label style={{ fontSize: "0.83rem", color: "#888", display: "block", marginBottom: "0.4rem", fontFamily: "'DM Sans', sans-serif" }}>{label}</label>
                  <input type={type} placeholder={ph} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                    style={{ width: "100%", background: "#161618", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "0.85rem 1.1rem", color: "#f0f0f0", fontFamily: "'DM Sans', sans-serif", fontSize: "0.93rem", outline: "none" }}
                    onFocus={e => e.target.style.borderColor = "#ff4d6d"}
                    onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                  />
                </div>
              ))}
              <div>
                <label style={{ fontSize: "0.83rem", color: "#888", display: "block", marginBottom: "0.4rem", fontFamily: "'DM Sans', sans-serif" }}>Message</label>
                <textarea placeholder="What's on your mind?" rows={5} value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })}
                  style={{ width: "100%", background: "#161618", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "0.85rem 1.1rem", color: "#f0f0f0", fontFamily: "'DM Sans', sans-serif", fontSize: "0.93rem", outline: "none", resize: "vertical" }}
                  onFocus={e => e.target.style.borderColor = "#ff4d6d"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                />
              </div>
              <button onClick={() => setSent(true)} style={{
                padding: "0.9rem 2rem", borderRadius: 100, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg,#ff4d6d,#7b2d8b)", color: "#fff",
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", fontWeight: 500,
                alignSelf: "flex-start", transition: "transform 0.2s, box-shadow 0.2s",
                boxShadow: "0 4px 20px rgba(255,77,109,0.3)"
              }}
                onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 30px rgba(255,77,109,0.45)"; }}
                onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 20px rgba(255,77,109,0.3)"; }}
              >Send Message 🚀</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── APP ─── */
export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0d0d10; color: #f0f0f0; overflow-x: hidden; }
        html { scroll-behavior: smooth; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.4)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes scrollAnim { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(10px);opacity:0} }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0d0d10; }
        ::-webkit-scrollbar-thumb { background: #ff4d6d; border-radius: 2px; }
      `}</style>
      <NavBar />
      <HeroSection />
      <div style={{ height: 1, background: "rgba(255,255,255,0.05)", margin: "0 6%" }} />
      <SkillsSection />
      <div style={{ height: 1, background: "rgba(255,255,255,0.05)", margin: "0 6%" }} />
      <ProjectsSection />
      <div style={{ height: 1, background: "rgba(255,255,255,0.05)", margin: "0 6%" }} />
      <CertificatesSection />
      <div style={{ height: 1, background: "rgba(255,255,255,0.05)", margin: "0 6%" }} />
      <ContactSection />
      <footer style={{ textAlign: "center", padding: "2rem 6%", borderTop: "1px solid rgba(255,255,255,0.04)", fontSize: "0.83rem", color: "#555", fontFamily: "'DM Sans', sans-serif" }}>
        Made with ❤️ by <span style={{ color: "#ff4d6d" }}>Lucky Sharma</span> · MERN Stack Developer
      </footer>
    </>
  );
}

