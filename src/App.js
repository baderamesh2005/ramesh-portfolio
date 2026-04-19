import React, { useEffect, useMemo, useState } from "react";
import profileImg from "./assets/ramesh.jpg";

function App() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [activeNode, setActiveNode] = useState(0);

  const profileImage = profileImg;

  const projects = useMemo(
    () => [
      {
        title: "PrakritiNetraAI",
        tag: "ML VISION NODE",
        problem: "Manual environmental or pattern analysis is slow, inconsistent, and difficult to scale.",
        solution:
          "Built an AI-driven solution that converts raw inputs into meaningful insights for faster and smarter decision-making.",
        tech: "Python • Machine Learning • Data Analysis",
      },
      {
        title: "Auction PDF Generator",
        tag: "FULL-STACK NODE",
        problem: "Auction workflows require clean PDF reports, but manual creation wastes time and causes inconsistency.",
        solution:
          "Developed a full-stack system that automates auction data handling and generates structured PDF outputs instantly.",
        tech: "React • Node.js • Express • PDF Logic",
      },
      {
        title: "AI Invoice Management",
        tag: "AUTOMATION NODE",
        problem: "Invoice processing is repetitive, error-prone, and difficult to manage efficiently at scale.",
        solution:
          "Designed an intelligent workflow that improves invoice handling using automation and AI-based logic.",
        tech: "Python • Automation • ML",
      },
      {
        title: "Machine Learning Projects",
        tag: "DATA LAB NODE",
        problem: "Understanding machine learning deeply needs real experimentation beyond only theory.",
        solution:
          "Built multiple experiments and practical models to learn pipelines, feature handling, and model behavior on real data.",
        tech: "Python • Pandas • NumPy • ML",
      },
    ],
    []
  );

  const bootLines = [
    "> Booting Neural Portfolio Interface...",
    "> Authenticating Intelligence Core...",
    "> Mapping Problem → Solution Project Nodes...",
    "> System Ready: Ramesh Laxman Bade",
  ];

  useEffect(() => {
    const move = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % projects.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [projects.length]);

  return (
    <div style={styles.app}>
      <style>{animations}</style>

      <div
        style={{
          ...styles.cursor,
          transform: `translate(${mouse.x - 6}px, ${mouse.y - 6}px) scale(${hovered ? 1.8 : 1})`,
        }}
      />
      <div
        style={{
          ...styles.cursorRing,
          transform: `translate(${mouse.x - 22}px, ${mouse.y - 22}px) scale(${hovered ? 1.2 : 1})`,
        }}
      />

      <div style={styles.bgOrb1} />
      <div style={styles.bgOrb2} />
      <div style={styles.bgOrb3} />
      <div style={styles.grid} />
      <div style={styles.noise} />

      <nav style={styles.navbar}>
        <div style={styles.navInner}>
          <div>
            <div style={styles.logo}>RAMESH LAXMAN BADE</div>
            <div style={styles.logoSub}>NEURAL DEVELOPER PORTFOLIO</div>
          </div>
          <div style={styles.links}>
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Projects", "#projects"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                style={styles.link}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section id="home" style={styles.hero}>
        <div style={styles.heroLeft}>
          <div style={styles.terminalCard}>
            {bootLines.map((line, i) => (
              <div key={i} style={{ ...styles.terminalLine, animationDelay: `${i * 0.25}s` }}>
                {line}
              </div>
            ))}
          </div>

          <div style={styles.miniBadge}>2026 PORTFOLIO EXPERIENCE</div>
          <h1 style={styles.title}>Ramesh Laxman Bade</h1>
          <h2 style={styles.subtitle}>AI ENGINEER • FULL-STACK DEVELOPER • ML ENTHUSIAST</h2>
          <p style={styles.edu}>Pursuing B.Tech in AI & DS • ADCET</p>
          <p style={styles.desc}>
            I build real-world systems in machine learning, data science, and modern web development using practical thinking, intelligent workflows, and clean interfaces.
          </p>

          <div style={styles.buttonWrap}>
            <a
              href="#projects"
              style={styles.primaryBtn}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              Explore Project Nodes
            </a>
            <a
              href="#contact"
              style={styles.secondaryBtn}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              Connect Now
            </a>
          </div>
        </div>

        <div style={styles.heroRight}>
          <div style={styles.photoShell}>
            <div style={styles.ring1} />
            <div style={styles.ring2} />
            <div style={styles.ring3} />
            <div style={styles.scanLine} />
            <img src={profileImage} alt="Ramesh" style={styles.image} />
            <div style={styles.photoTag}>INTELLIGENCE CORE</div>
          </div>
        </div>
      </section>

      <section id="about" style={styles.section}>
        <div style={styles.sectionTop}>PROFILE OVERVIEW</div>
        <h2 style={styles.heading}>About Me</h2>
        <div style={styles.aboutCard}>
          <div style={styles.aboutTextWrap}>
            <p style={styles.aboutText}>
              I am an aspiring AI Engineer and developer with strong interest in Machine Learning, Data Science, and full-stack web development.
            </p>
            <p style={styles.aboutText}>
              I enjoy building real-world projects using Python, React, Node.js, and data-driven technologies to solve practical problems.
            </p>
            <p style={styles.aboutText}>
              My focus is on combining intelligent systems with modern user experiences that feel useful, memorable, and polished.
            </p>
          </div>
          <div style={styles.aboutStats}>
            <div style={styles.statCard}><span style={styles.statNo}>AI</span><span style={styles.statLabel}>Core Focus</span></div>
            <div style={styles.statCard}><span style={styles.statNo}>ML</span><span style={styles.statLabel}>Projects</span></div>
            <div style={styles.statCard}><span style={styles.statNo}>FS</span><span style={styles.statLabel}>Development</span></div>
          </div>
        </div>
      </section>

      <section style={styles.streamWrap}>
        <div style={styles.streamLabel}>DATA STREAM TRANSFER</div>
        <div style={styles.streamBox}>
          {Array.from({ length: 22 }).map((_, i) => (
            <span key={i} style={{ ...styles.streamBeam, top: `${i * 7}px`, animationDelay: `${i * 0.08}s` }} />
          ))}
        </div>
        <div style={styles.streamBottom}>ABOUT SIGNAL → MACHINE LEARNING PROJECT GRID</div>
      </section>

      <section id="projects" style={styles.section}>
        <div style={styles.sectionTop}>COMMAND CENTER</div>
        <h2 style={styles.heading}>Interactive Project Nodes</h2>

        <div style={styles.nodeGrid}>
          {projects.map((p, i) => (
            <div
              key={i}
              style={{
                ...styles.nodeCard,
                ...(activeNode === i ? styles.nodeCardActive : {}),
              }}
              onMouseEnter={() => {
                setHovered(true);
                setActiveNode(i);
              }}
              onMouseLeave={() => setHovered(false)}
            >
              <div style={styles.nodeGlow} />
              <div style={styles.nodeTag}>{p.tag}</div>
              <h3 style={styles.nodeTitle}>{p.title}</h3>
              <div style={styles.nodeSectionTitle}>Problem</div>
              <p style={styles.nodeText}>{p.problem}</p>
              <div style={styles.nodeArrow}>→</div>
              <div style={styles.nodeSectionTitle}>Solution</div>
              <p style={styles.nodeText}>{p.solution}</p>
              <div style={styles.nodeTech}>{p.tech}</div>
              <div style={styles.nodeButtonWrap}>
                <a
                  href="https://github.com/baderamesh2005"
                  target="_blank"
                  rel="noreferrer"
                  style={styles.nodeBtn}
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                >
                  Open GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" style={styles.section}>
        <div style={styles.sectionTop}>TERMINAL ACCESS</div>
        <h2 style={styles.heading}>Contact</h2>
        <div style={styles.contactCard}>
          <div style={styles.contactDotsWrap}>
            <span style={{ ...styles.dot, background: "#fb7185" }} />
            <span style={{ ...styles.dot, background: "#facc15" }} />
            <span style={{ ...styles.dot, background: "#4ade80" }} />
          </div>
          <div style={styles.contactLine}>&gt; user: Ramesh Laxman Bade</div>
          <div style={styles.contactLine}>&gt; role: AI Engineer | Full-Stack Developer | ML Enthusiast</div>
          <div style={styles.contactLine}>&gt; email: rameshbade300@gmail.com</div>
          <div style={styles.contactLine}>&gt; phone: 9529403798</div>
          <div style={styles.contactLine}>
            &gt; github:
            <a
              href="https://github.com/baderamesh2005"
              target="_blank"
              rel="noreferrer"
              style={styles.contactLink}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              github.com/baderamesh2005
            </a>
          </div>
          <div style={styles.contactLine}>&gt; linkedin: https://linkedin.com/in/ramesh-bade</div>
          <div style={styles.contactLine}>&gt; status: open to work at IT companies</div>
        </div>
      </section>

      <footer style={styles.footer}>© 2026 Ramesh Laxman Bade • Neural Portfolio Interface</footer>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #050816 0%, #070d1d 45%, #04070f 100%)",
    color: "#fff",
    fontFamily: "Inter, Arial, sans-serif",
    position: "relative",
    overflowX: "hidden",
    cursor: "none",
  },
  bgOrb1: {
    position: "fixed",
    width: 420,
    height: 420,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(0,255,255,0.14), transparent 70%)",
    top: -120,
    left: -100,
    filter: "blur(18px)",
    pointerEvents: "none",
  },
  bgOrb2: {
    position: "fixed",
    width: 500,
    height: 500,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(168,85,247,0.12), transparent 70%)",
    bottom: -180,
    right: -120,
    filter: "blur(24px)",
    pointerEvents: "none",
  },
  bgOrb3: {
    position: "fixed",
    width: 300,
    height: 300,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(34,211,238,0.12), transparent 70%)",
    top: "36%",
    right: "18%",
    filter: "blur(28px)",
    pointerEvents: "none",
  },
  grid: {
    position: "fixed",
    inset: 0,
    backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
    backgroundSize: "34px 34px",
    maskImage: "linear-gradient(to bottom, rgba(255,255,255,0.45), rgba(255,255,255,0.1))",
    pointerEvents: "none",
  },
  noise: {
    position: "fixed",
    inset: 0,
    opacity: 0.05,
    backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 0.6px, transparent 0.6px)",
    backgroundSize: "7px 7px",
    pointerEvents: "none",
  },
  cursor: {
    position: "fixed",
    width: 12,
    height: 12,
    borderRadius: "50%",
    background: "#67e8f9",
    boxShadow: "0 0 20px #22d3ee, 0 0 44px rgba(34,211,238,0.45)",
    pointerEvents: "none",
    zIndex: 9999,
    transition: "transform 0.18s ease",
  },
  cursorRing: {
    position: "fixed",
    width: 44,
    height: 44,
    border: "1px solid rgba(103,232,249,0.45)",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 9998,
    transition: "transform 0.22s ease",
  },
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    backdropFilter: "blur(18px)",
    background: "rgba(5,8,22,0.55)",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },
  navInner: {
    maxWidth: 1240,
    margin: "0 auto",
    padding: "18px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 16,
  },
  logo: {
    fontSize: 18,
    fontWeight: 800,
    letterSpacing: "0.24em",
  },
  logoSub: {
    color: "#67e8f9",
    fontSize: 10,
    letterSpacing: "0.26em",
    marginTop: 6,
  },
  links: {
    display: "flex",
    gap: 18,
    flexWrap: "wrap",
  },
  link: {
    color: "#cbd5e1",
    textDecoration: "none",
    textTransform: "uppercase",
    fontSize: 12,
    letterSpacing: "0.18em",
  },
  hero: {
    maxWidth: 1240,
    margin: "0 auto",
    minHeight: "calc(100vh - 80px)",
    padding: "72px 24px 30px",
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: 28,
    alignItems: "center",
  },
  heroLeft: {
    minWidth: 0,
  },
  terminalCard: {
    background: "linear-gradient(145deg, rgba(10,16,28,0.98), rgba(14,20,34,0.92))",
    border: "1px solid rgba(103,232,249,0.18)",
    borderRadius: 24,
    padding: 18,
    marginBottom: 22,
    boxShadow: "16px 16px 34px rgba(0,0,0,0.38), inset 1px 1px 0 rgba(255,255,255,0.02)",
    fontFamily: "Consolas, monospace",
  },
  terminalLine: {
    color: "#67e8f9",
    marginBottom: 7,
    opacity: 0,
    animation: "fadeBoot 0.7s ease forwards",
  },
  miniBadge: {
    display: "inline-block",
    padding: "8px 14px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.03)",
    color: "#c4b5fd",
    fontSize: 11,
    letterSpacing: "0.22em",
    marginBottom: 18,
  },
  title: {
    margin: 0,
    fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
    lineHeight: 0.96,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  subtitle: {
    marginTop: 16,
    color: "#67e8f9",
    fontSize: "clamp(1rem, 2vw, 1.22rem)",
    letterSpacing: "0.18em",
    lineHeight: 1.8,
  },
  edu: {
    color: "#94a3b8",
    marginTop: 10,
    fontSize: 15,
    letterSpacing: "0.12em",
  },
  desc: {
    color: "#cbd5e1",
    maxWidth: 700,
    fontSize: 18,
    lineHeight: 1.9,
    marginTop: 20,
  },
  buttonWrap: {
    display: "flex",
    gap: 14,
    marginTop: 26,
    flexWrap: "wrap",
  },
  primaryBtn: {
    textDecoration: "none",
    background: "linear-gradient(135deg, #67e8f9, #22d3ee)",
    color: "#04111d",
    padding: "14px 22px",
    borderRadius: 16,
    fontWeight: 800,
    boxShadow: "0 10px 30px rgba(34,211,238,0.28)",
  },
  secondaryBtn: {
    textDecoration: "none",
    background: "rgba(255,255,255,0.03)",
    color: "#fff",
    padding: "14px 22px",
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.12)",
  },
  heroRight: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  photoShell: {
    position: "relative",
    width: 430,
    height: 430,
    maxWidth: "100%",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle, rgba(12,18,32,0.98), rgba(6,10,18,0.98))",
    border: "1px solid rgba(103,232,249,0.18)",
    boxShadow: "22px 22px 60px rgba(0,0,0,0.4), inset 1px 1px 0 rgba(255,255,255,0.03)",
    overflow: "hidden",
  },
  ring1: {
    position: "absolute",
    inset: 12,
    borderRadius: "50%",
    border: "1px dashed rgba(103,232,249,0.35)",
    animation: "spin 18s linear infinite",
  },
  ring2: {
    position: "absolute",
    inset: 34,
    borderRadius: "50%",
    border: "1px solid rgba(196,181,253,0.2)",
    animation: "spinReverse 12s linear infinite",
  },
  ring3: {
    position: "absolute",
    inset: 58,
    borderRadius: "50%",
    border: "1px dashed rgba(255,255,255,0.12)",
    animation: "spin 24s linear infinite",
  },
  scanLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 4,
    background: "linear-gradient(90deg, transparent, rgba(103,232,249,0.8), transparent)",
    boxShadow: "0 0 20px rgba(34,211,238,0.4)",
    animation: "scanMove 4s linear infinite",
    zIndex: 2,
  },
  image: {
    width: 260,
    height: 260,
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid rgba(103,232,249,0.7)",
    boxShadow: "0 0 34px rgba(34,211,238,0.22)",
    zIndex: 3,
  },
  photoTag: {
    position: "absolute",
    bottom: 24,
    background: "rgba(5,8,22,0.85)",
    border: "1px solid rgba(103,232,249,0.16)",
    color: "#67e8f9",
    padding: "8px 14px",
    borderRadius: 999,
    fontSize: 11,
    letterSpacing: "0.18em",
    zIndex: 4,
  },
  section: {
    maxWidth: 1240,
    margin: "0 auto",
    padding: "28px 24px 72px",
  },
  sectionTop: {
    color: "#a5b4fc",
    fontSize: 11,
    letterSpacing: "0.24em",
    marginBottom: 10,
  },
  heading: {
    margin: 0,
    fontSize: "clamp(2rem, 4vw, 3.5rem)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  aboutCard: {
    marginTop: 22,
    display: "grid",
    gridTemplateColumns: "1.2fr 0.8fr",
    gap: 22,
    padding: 28,
    borderRadius: 26,
    background: "linear-gradient(145deg, rgba(10,16,28,0.98), rgba(14,20,34,0.94))",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "18px 18px 42px rgba(0,0,0,0.36)",
  },
  aboutTextWrap: {
    minWidth: 0,
  },
  aboutText: {
    color: "#cbd5e1",
    fontSize: 18,
    lineHeight: 1.9,
    marginTop: 0,
    marginBottom: 14,
  },
  aboutStats: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: 16,
  },
  statCard: {
    borderRadius: 20,
    padding: 20,
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(103,232,249,0.12)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    minHeight: 110,
  },
  statNo: {
    fontSize: 34,
    color: "#67e8f9",
    fontWeight: 800,
    letterSpacing: "0.08em",
  },
  statLabel: {
    color: "#cbd5e1",
    marginTop: 8,
    letterSpacing: "0.12em",
    fontSize: 13,
  },
  streamWrap: {
    maxWidth: 1240,
    margin: "0 auto",
    padding: "0 24px 40px",
  },
  streamLabel: {
    color: "#67e8f9",
    fontSize: 12,
    letterSpacing: "0.24em",
    marginBottom: 12,
  },
  streamBox: {
    height: 170,
    borderRadius: 26,
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(145deg, rgba(8,12,22,0.98), rgba(12,18,32,0.95))",
    border: "1px solid rgba(103,232,249,0.14)",
    boxShadow: "18px 18px 42px rgba(0,0,0,0.34)",
  },
  streamBeam: {
    position: "absolute",
    left: -200,
    width: "140%",
    height: 2,
    background: "linear-gradient(90deg, transparent, #67e8f9, #a78bfa, transparent)",
    boxShadow: "0 0 14px rgba(34,211,238,0.35)",
    transform: "rotate(-11deg)",
    animation: "beamFlow 3.2s linear infinite",
  },
  streamBottom: {
    color: "#c4b5fd",
    fontSize: 12,
    letterSpacing: "0.22em",
    marginTop: 14,
    textAlign: "right",
  },
  nodeGrid: {
    marginTop: 24,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 22,
  },
  nodeCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 28,
    padding: 24,
    background: "linear-gradient(145deg, rgba(10,16,28,0.98), rgba(14,20,34,0.94))",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "16px 16px 40px rgba(0,0,0,0.36)",
    transition: "transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
  },
  nodeCardActive: {
    transform: "translateY(-8px)",
    border: "1px solid rgba(103,232,249,0.28)",
    boxShadow: "0 18px 40px rgba(34,211,238,0.12)",
  },
  nodeGlow: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: "50%",
    top: -40,
    right: -40,
    background: "radial-gradient(circle, rgba(34,211,238,0.2), transparent 70%)",
  },
  nodeTag: {
    display: "inline-block",
    padding: "7px 12px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(167,139,250,0.2)",
    color: "#c4b5fd",
    fontSize: 11,
    letterSpacing: "0.16em",
    marginBottom: 16,
  },
  nodeTitle: {
    fontSize: 28,
    marginTop: 0,
    marginBottom: 16,
  },
  nodeSectionTitle: {
    color: "#67e8f9",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: "0.2em",
    marginBottom: 8,
  },
  nodeText: {
    color: "#cbd5e1",
    lineHeight: 1.8,
    marginTop: 0,
    marginBottom: 10,
  },
  nodeArrow: {
    color: "#a78bfa",
    fontSize: 28,
    margin: "12px 0",
  },
  nodeTech: {
    color: "#94a3b8",
    marginTop: 12,
    letterSpacing: "0.06em",
    fontSize: 13,
  },
  nodeButtonWrap: {
    marginTop: 18,
  },
  nodeBtn: {
    display: "inline-block",
    textDecoration: "none",
    background: "linear-gradient(135deg, #67e8f9, #22d3ee)",
    color: "#04111d",
    padding: "12px 16px",
    borderRadius: 14,
    fontWeight: 800,
  },
  contactCard: {
    marginTop: 22,
    padding: 24,
    borderRadius: 24,
    background: "linear-gradient(145deg, rgba(8,12,22,0.98), rgba(12,18,32,0.95))",
    border: "1px solid rgba(103,232,249,0.14)",
    boxShadow: "18px 18px 42px rgba(0,0,0,0.34)",
    fontFamily: "Consolas, monospace",
  },
  contactDotsWrap: {
    display: "flex",
    gap: 8,
    marginBottom: 18,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: "50%",
    display: "inline-block",
  },
  contactLine: {
    color: "#d1fae5",
    marginBottom: 12,
    lineHeight: 1.8,
    fontSize: 16,
    wordBreak: "break-word",
  },
  contactLink: {
    color: "#67e8f9",
    textDecoration: "none",
    marginLeft: 8,
  },
  footer: {
    textAlign: "center",
    padding: "4px 24px 32px",
    color: "#94a3b8",
    letterSpacing: "0.08em",
    fontSize: 13,
  },
};

const animations = `
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; background: #050816; }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @keyframes spinReverse {
    from { transform: rotate(360deg); }
    to { transform: rotate(0deg); }
  }

  @keyframes scanMove {
    0% { top: 8%; opacity: 0; }
    12% { opacity: 1; }
    88% { opacity: 1; }
    100% { top: 90%; opacity: 0; }
  }

  @keyframes beamFlow {
    0% { transform: translateY(90px) rotate(-11deg); }
    100% { transform: translateY(-90px) rotate(-11deg); }
  }

  @keyframes fadeBoot {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 980px) {
    .dummy {} 
  }

  @media (max-width: 980px) {
    section, nav, div { }
  }

  @media (max-width: 980px) {
    #root > div > section:first-of-type {
      grid-template-columns: 1fr !important;
      text-align: center;
    }
    #root > div > section:nth-of-type(2) > div:last-child {
      grid-template-columns: 1fr !important;
    }
  }
`;

export default App;
