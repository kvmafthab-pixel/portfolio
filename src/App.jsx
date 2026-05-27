import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════
   DESIGN TOKENS
   ═══════════════════════════════════════════ */
const T = {
  bg: "#0A0A0B",
  fg: "#EDEDEE",
  surface1: "#1A1A1C",
  surface2: "#2A2A2D",
  copper: "#E87B35",
  copperGlow: "#F09A5C",
  steel: "#4A9ECC",
  muted: "#8E8A85",
  dim: "#3D3A37",
  border: "#2A2A2D",
};

/* ═══════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════ */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll(".rv"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

function useScrolled(threshold = 60) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const h = () => setS(window.scrollY > threshold);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, [threshold]);
  return s;
}

/* ═══════════════════════════════════════════
   ICONS
   ═══════════════════════════════════════════ */
const Icon = ({ d, size = 28, stroke = T.copper, sw = 1.5, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={stroke}
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={{ flexShrink: 0 }}
  >
    <path d={d} />
  </svg>
);

const icons = {
  cpu: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",
  monitor:
    "M20 4H4C2.9 4 2 4.9 2 6V15C2 16.1 2.9 17 4 17H20C21.1 17 22 16.1 22 15V6C22 4.9 21.1 4 20 4ZM12 17V21M8 21H16",
  droplets: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z",
  gauge: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3 3",
  stethoscope:
    "M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4M22 10v0a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0",
  messages: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z",
  arrowRight: "M5 12h14M12 5l7 7-7 7",
  phone:
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
  mapPin:
    "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  linkedin:
    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  wrench:
    "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
  chevronUp: "M18 15l-6-6-6 6",
};

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */
const services = [
  {
    icon: "cpu",
    title: "Custom Gaming PCs",
    body: "Bespoke high-performance rigs optimized for competitive gaming, streaming, and content creation. Every component hand-selected.",
    tag: "From concept to first boot",
  },
  {
    icon: "monitor",
    title: "Workstation Builds",
    body: "Multi-GPU, HEDT, and Threadripper PRO configurations for AI/ML, 3D rendering, video production, and CAD.",
    tag: "Engineered for sustained load",
  },
  {
    icon: "droplets",
    title: "Custom Water Cooling",
    body: "Hardline and soft-tube custom loops. Full thermal design, leak testing, and aesthetic integration.",
    tag: "Zero leaks, maximum flow",
  },
  {
    icon: "gauge",
    title: "Overclocking & Tuning",
    body: "CPU and GPU overclocking with stability validation. BIOS/UEFI optimization for peak sustained performance.",
    tag: "Every MHz earned, not guessed",
  },
  {
    icon: "stethoscope",
    title: "Hardware Diagnostics",
    body: "Component-level troubleshooting, thermal analysis, bottleneck identification, and repair.",
    tag: "Find it, fix it, prove it",
  },
  {
    icon: "messages",
    title: "Client Consultation",
    body: "End-to-end guidance: component selection, future-proofing strategy, budget optimization, and post-build support.",
    tag: "Your build, your budget, your call",
  },
];

const stats = [
  { n: "10+", l: "Years Experience" },
  { n: "500+", l: "Custom Builds" },
  { n: "4", l: "Countries Served" },
  { n: "0", l: "Corners Cut" },
];

const timeline = [
  {
    role: "Custom Gaming PC Specialist",
    co: "HyperPC Middle East, Dubai",
    when: "Dec 2023 – Present",
    body: "Lead specialist designing and delivering premium gaming PCs and workstations. Full-cycle builds from consultation through stress testing and post-build support.",
    current: true,
  },
  {
    role: "Gaming PC Assembler",
    co: "Microless, Dubai",
    when: "Sep 2022 – Dec 2023",
    body: "Assembled and shipped 62+ custom PCs for the Pixoul Gaming fleet. Overclocking, benchmarking, diagnostics, and OS deployment at scale.",
  },
  {
    role: "Gaming PC Assembler",
    co: "Al Mansoora Games, Abu Dhabi",
    when: "Feb 2020 – Aug 2022",
    body: "Custom builds, hardware diagnostics, and performance tuning for gaming clients across Abu Dhabi.",
  },
  {
    role: "Computer Assembler",
    co: "Alfa Communication, Kerala, India",
    when: "Sep 2015 – Feb 2018",
    body: "Component integration, system diagnostics, OS deployment, and structured cable management.",
  },
  {
    role: "Earlier Roles",
    co: "KTS Communication & Ortus Telcom, India",
    when: "2011 – 2015",
    body: "Hardware repair, component-level diagnostics, network infrastructure setup.",
  },
];

/*
 * ──────────────────────────────────────────
 * BUILD IMAGES
 * Replace the `src` values below with paths to your real photos.
 * Drop your images into  public/builds/  and reference them like:
 *   src: "/builds/crimson-loop.jpg"
 * ──────────────────────────────────────────
 */
const builds = [
  {
    src: null,
    title: "Crimson Hardline Loop",
    spec: "Custom Water Cooling · RTX / ROG Strix",
    span: true,
  },
  {
    src: null,
    title: "Prism Display Tower",
    spec: "HYTE Y70 Touch · ARGB Build",
  },
  {
    src: null,
    title: "Multi-GPU AI Workstation",
    spec: "5× GPU · Custom Loop · Threadripper-class",
  },
  {
    src: null,
    title: "Panorama RGB Showcase",
    spec: "Dual-chamber · ASUS · 360 AIO",
    wide: true,
  },
  {
    src: null,
    title: "RTX 5080 Stealth Build",
    spec: "PNY RTX 5080 · TUF Gaming",
  },
  {
    src: null,
    title: "Murdered-Out Performer",
    spec: "Blacked-out mesh tower · ASUS RTX",
  },
];

const skillsPrimary = [
  "Custom PC & Workstation Assembly",
  "Custom Water Cooling",
  "CPU & GPU Overclocking",
  "Hardware Diagnostics",
  "Performance Benchmarking",
  "Multi-GPU Configurations",
];
const skillsSecondary = [
  "Component Selection",
  "BIOS/UEFI Configuration",
  "Windows & Linux OS",
  "Network Setup & LAN",
  "Client Consultation",
  "Thermal Design",
  "Cable Management",
  "Stress Testing",
];

/* ═══════════════════════════════════════════
   GLOBAL STYLES (injected once)
   ═══════════════════════════════════════════ */
const globalCSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    background: ${T.bg};
    color: ${T.fg};
    font-family: "DM Sans", system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0);
    background-size: 28px 28px;
    background-attachment: fixed;
    overflow-x: hidden;
  }
  h1, h2, h3, h4 { font-family: "Syne", system-ui, sans-serif; letter-spacing: -0.02em; }
  ::selection { background: ${T.copper}; color: ${T.bg}; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: ${T.bg}; }
  ::-webkit-scrollbar-thumb { background: ${T.dim}55; border-radius: 3px; }

  @keyframes fade-up {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .rv { opacity: 0; }
  .rv.rv-in { animation: fade-up 0.9s cubic-bezier(.2,.7,.2,1) forwards; }

  @keyframes mesh-drift {
    0%, 100% { transform: translate(0,0) scale(1); }
    50% { transform: translate(-3%, 2%) scale(1.05); }
  }

  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 6px ${T.copper}55; }
    50% { box-shadow: 0 0 18px ${T.copper}88; }
  }

  a { text-decoration: none; color: inherit; }
  input, textarea { font-family: inherit; }

  /* Responsive overrides */
  @media (max-width: 1024px) {
    .grid-12 { grid-template-columns: 1fr !important; }
    .grid-12 > .col-portrait { order: 2 !important; max-width: 400px; }
    .grid-12 > .col-text { order: 1 !important; }
    .grid-4-builds { grid-template-columns: repeat(2, 1fr) !important; }
    .grid-4-builds > * { grid-column: span 1 !important; grid-row: span 1 !important; }
    .grid-3-services { grid-template-columns: repeat(2, 1fr) !important; }
    .grid-4-stats { grid-template-columns: repeat(2, 1fr) !important; }
    .grid-contact { grid-template-columns: 1fr !important; }
  }
  @media (max-width: 640px) {
    .grid-4-builds { grid-template-columns: 1fr !important; }
    .grid-3-services { grid-template-columns: 1fr !important; }
    .grid-4-stats { grid-template-columns: repeat(2, 1fr) !important; }
    .nav-links { display: none !important; }
  }
`;

/* ═══════════════════════════════════════════
   SCROLL TO TOP
   ═══════════════════════════════════════════ */
function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        zIndex: 50,
        width: 42,
        height: 42,
        borderRadius: "50%",
        border: `1.5px solid ${T.copper}`,
        background: "rgba(10,10,11,0.85)",
        color: T.copper,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: show ? 1 : 0,
        pointerEvents: show ? "auto" : "none",
        transform: show ? "translateY(0)" : "translateY(14px)",
        transition: "opacity 0.4s, transform 0.4s",
        backdropFilter: "blur(10px)",
      }}
    >
      <Icon d={icons.chevronUp} size={18} stroke={T.copper} sw={2.2} />
    </button>
  );
}

/* ═══════════════════════════════════════════
   BUILD CARD (handles image or placeholder)
   ═══════════════════════════════════════════ */
function BuildCard({ b }) {
  return (
    <div
      className="rv"
      style={{
        gridColumn: b.span ? "span 2" : b.wide ? "span 2" : "span 1",
        gridRow: b.span ? "span 2" : "span 1",
        position: "relative",
        overflow: "hidden",
        background: T.surface1,
        border: `1px solid ${T.border}`,
        cursor: "default",
        transition:
          "transform 0.4s cubic-bezier(.2,.7,.2,1), box-shadow 0.4s, border-color 0.4s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.borderColor = T.copper;
        e.currentTarget.style.boxShadow = `0 20px 50px -20px ${T.copper}55`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = T.border;
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {b.src ? (
        <img
          src={b.src}
          alt={b.title}
          loading="lazy"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            padding: 24,
            transition: "transform 0.7s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(135deg, ${T.surface1}, ${T.surface2} 60%, ${T.surface1})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon d={icons.cpu} size={40} stroke={`${T.dim}66`} sw={1} />
        </div>
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(to top, ${T.bg} 0%, ${T.bg}33 40%, transparent)`,
          opacity: 0.85,
        }}
      />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 24 }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: T.copper,
          }}
        >
          {b.spec}
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: "'Syne', sans-serif",
            fontSize: b.span ? 24 : 20,
            fontWeight: 600,
          }}
        >
          {b.title}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════ */
export default function App() {
  const rootRef = useReveal();
  const scrolled = useScrolled();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <>
      <style>{globalCSS}</style>

      <div ref={rootRef}>
        {/* ─── NAV ─── */}
        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 40,
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 clamp(24px, 5vw, 60px)",
            background: scrolled ? "rgba(10,10,11,0.88)" : "transparent",
            backdropFilter: scrolled ? "blur(14px)" : "none",
            borderBottom: scrolled
              ? `1px solid ${T.border}44`
              : "1px solid transparent",
            transition: "all 0.4s",
          }}
        >
          <a
            href="#hero"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: 2,
              color: T.copper,
            }}
          >
            MA
          </a>
          <div className="nav-links" style={{ display: "flex", gap: 28 }}>
            {[
              ["Work", "#work"],
              ["Services", "#services"],
              ["Experience", "#experience"],
              ["Contact", "#contact"],
            ].map(([l, h]) => (
              <a
                key={h}
                href={h}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  color: T.muted,
                  transition: "color 0.25s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = T.copper)}
                onMouseLeave={(e) => (e.currentTarget.style.color = T.muted)}
              >
                {l}
              </a>
            ))}
          </div>
        </nav>

        {/* ─── HERO ─── */}
        <section
          id="hero"
          style={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* Grain */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: 0.06,
              mixBlendMode: "overlay",
              backgroundImage: `url("data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`,
            }}
          />
          {/* Mesh BG */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `
                radial-gradient(ellipse at 20% 30%, rgba(232,123,53,0.18), transparent 50%),
                radial-gradient(ellipse at 80% 70%, rgba(74,158,204,0.12), transparent 55%),
                radial-gradient(ellipse at 50% 100%, rgba(232,123,53,0.1), transparent 60%)
              `,
              animation: "mesh-drift 18s ease-in-out infinite",
            }}
          />
          {/* Fade to bg */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(to bottom, transparent, transparent 60%, ${T.bg})`,
            }}
          />

          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 1280,
              margin: "0 auto",
              padding: "128px clamp(24px, 5vw, 60px) 80px",
            }}
          >
            <p
              className="rv"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                letterSpacing: "0.35em",
                color: T.copper,
                textTransform: "uppercase",
                marginBottom: 32,
              }}
            >
              Muhammed&nbsp;&nbsp;Afthab
            </p>

            <h1
              className="rv"
              style={{
                fontWeight: 700,
                fontSize: "clamp(42px, 8vw, 96px)",
                lineHeight: 0.95,
                maxWidth: 900,
              }}
            >
              I Build Machines
              <br />
              That{" "}
              <span
                style={{
                  background: `linear-gradient(135deg, #F5C17B, ${T.copper})`,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Perform.
              </span>
            </h1>

            <p
              className="rv"
              style={{
                marginTop: 32,
                maxWidth: 580,
                fontSize: "clamp(16px, 2vw, 20px)",
                lineHeight: 1.6,
                color: T.muted,
              }}
            >
              Custom Gaming PCs &amp; Workstations — Designed, Built, and Tuned
              in Dubai.
            </p>

            <div
              className="rv"
              style={{
                marginTop: 48,
                display: "flex",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <a
                href="#work"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: T.copper,
                  color: T.bg,
                  padding: "16px 28px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = T.copperGlow)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = T.copper)
                }
              >
                View My Work
                <Icon d={icons.arrowRight} size={16} stroke={T.bg} sw={2} />
              </a>
              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  border: `1px solid ${T.border}`,
                  padding: "16px 28px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  transition: "border-color 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = T.copper)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = T.border)
                }
              >
                Get In Touch
              </a>
            </div>

            <div
              style={{
                position: "absolute",
                bottom: 40,
                left: "clamp(24px, 5vw, 60px)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: T.muted,
                letterSpacing: 3,
              }}
            >
              DXB · EST. 2011
            </div>
          </div>
        </section>

        {/* ─── ABOUT + PORTRAIT ─── */}
        <section style={{ borderTop: `1px solid ${T.border}`, padding: "128px clamp(24px, 5vw, 60px)" }}>
          <div
            className="grid-12"
            style={{
              maxWidth: 1280,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "5fr 7fr",
              gap: "clamp(24px, 4vw, 64px)",
              alignItems: "start",
            }}
          >
            {/* Portrait */}
            <div className="rv col-portrait" style={{ order: 1 }}>
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  border: `1px solid ${T.border}`,
                  background: T.surface1,
                  aspectRatio: "3/4",
                }}
              >
                {/* REPLACE: <img src="/portrait.jpg" alt="..." style={{width:'100%',height:'100%',objectFit:'cover'}} /> */}
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    background: `linear-gradient(135deg, ${T.surface1}, ${T.surface2})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: 64,
                      fontWeight: 800,
                      color: `${T.copper}22`,
                    }}
                  >
                    MA
                  </span>
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(to top, ${T.bg}aa, transparent)`,
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 16,
                    left: 20,
                    right: 20,
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10,
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    color: T.muted,
                  }}
                >
                  <span>Muhammed Afthab</span>
                  <span style={{ color: T.copper }}>DXB / 2026</span>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="rv col-text" style={{ order: 2 }}>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  letterSpacing: "0.3em",
                  color: T.copper,
                  textTransform: "uppercase",
                }}
              >
                /01 — Intro
              </p>
              <h2
                style={{
                  marginTop: 24,
                  fontSize: "clamp(32px, 4.5vw, 52px)",
                  fontWeight: 700,
                }}
              >
                The Craft.
              </h2>
              <p
                style={{
                  marginTop: 32,
                  fontSize: "clamp(18px, 2.2vw, 24px)",
                  lineHeight: 1.55,
                  color: `${T.fg}e6`,
                }}
              >
                I've spent over a decade building custom PCs — from gaming rigs
                that push 4K/240Hz to multi-GPU workstations running AI and 3D
                rendering pipelines. Every build I deliver is stress-tested,
                benchmarked, and built to last.
              </p>
              <p
                style={{
                  marginTop: 24,
                  fontSize: "clamp(15px, 1.6vw, 18px)",
                  lineHeight: 1.65,
                  color: T.muted,
                }}
              >
                Based in Dubai, I've worked with clients across the UAE and
                India who demand performance without compromise.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div
            className="grid-4-stats"
            style={{
              maxWidth: 1280,
              margin: "96px auto 0",
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 1,
              background: T.border,
            }}
          >
            {stats.map((s) => (
              <div
                key={s.l}
                className="rv"
                style={{ background: T.bg, padding: "clamp(24px, 3vw, 40px)" }}
              >
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(36px, 5vw, 60px)",
                    background: `linear-gradient(135deg, #F5C17B, ${T.copper})`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {s.n}
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: T.muted,
                  }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── SELECTED BUILDS ─── */}
        <section
          id="work"
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "128px clamp(24px, 5vw, 60px)",
          }}
        >
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 24,
                marginBottom: 64,
              }}
            >
              <div className="rv">
                <p
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12,
                    letterSpacing: "0.3em",
                    color: T.copper,
                    textTransform: "uppercase",
                  }}
                >
                  /02 — Portfolio
                </p>
                <h2
                  style={{
                    marginTop: 24,
                    fontSize: "clamp(32px, 4.5vw, 52px)",
                    fontWeight: 700,
                  }}
                >
                  Selected Builds.
                </h2>
              </div>
              <p
                className="rv"
                style={{
                  maxWidth: 420,
                  color: T.muted,
                  lineHeight: 1.6,
                  alignSelf: "flex-end",
                }}
              >
                A snapshot of recent rigs — hardline loops, multi-GPU
                workstations, and stealth performers shipped from the bench.
              </p>
            </div>

            <div
              className="grid-4-builds"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gridAutoRows: 300,
                gap: 16,
              }}
            >
              {builds.map((b) => (
                <BuildCard key={b.title} b={b} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── SERVICES ─── */}
        <section
          id="services"
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "128px clamp(24px, 5vw, 60px)",
          }}
        >
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 24,
                marginBottom: 64,
              }}
            >
              <div className="rv">
                <p
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12,
                    letterSpacing: "0.3em",
                    color: T.copper,
                    textTransform: "uppercase",
                  }}
                >
                  /03 — Services
                </p>
                <h2
                  style={{
                    marginTop: 24,
                    fontSize: "clamp(32px, 4.5vw, 52px)",
                    fontWeight: 700,
                  }}
                >
                  What I Do.
                </h2>
              </div>
              <p
                className="rv"
                style={{
                  maxWidth: 420,
                  color: T.muted,
                  lineHeight: 1.6,
                  alignSelf: "flex-end",
                }}
              >
                Six disciplines. One standard — uncompromising precision from
                spec sheet to shipping crate.
              </p>
            </div>

            <div
              className="grid-3-services"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 1,
                background: T.border,
              }}
            >
              {services.map((s) => (
                <div
                  key={s.title}
                  className="rv"
                  style={{
                    background: T.surface1,
                    padding: "clamp(28px, 3vw, 40px)",
                    minHeight: 280,
                    display: "flex",
                    flexDirection: "column",
                    transition:
                      "transform 0.4s cubic-bezier(.2,.7,.2,1), box-shadow 0.4s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = `0 20px 50px -20px ${T.copper}55`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <Icon d={icons[s.icon]} />
                  <h3 style={{ marginTop: 32, fontSize: 22, fontWeight: 600 }}>
                    {s.title}
                  </h3>
                  <p
                    style={{
                      marginTop: 16,
                      fontSize: 14,
                      color: T.muted,
                      lineHeight: 1.65,
                      flex: 1,
                    }}
                  >
                    {s.body}
                  </p>
                  <p
                    style={{
                      marginTop: 24,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10,
                      letterSpacing: 3,
                      textTransform: "uppercase",
                      color: T.muted,
                    }}
                  >
                    — {s.tag}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── EXPERIENCE ─── */}
        <section
          id="experience"
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "128px clamp(24px, 5vw, 60px)",
          }}
        >
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div className="rv" style={{ marginBottom: 80 }}>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  letterSpacing: "0.3em",
                  color: T.copper,
                  textTransform: "uppercase",
                }}
              >
                /04 — Track Record
              </p>
              <h2
                style={{
                  marginTop: 24,
                  fontSize: "clamp(32px, 4.5vw, 52px)",
                  fontWeight: 700,
                }}
              >
                Experience.
              </h2>
            </div>

            <div style={{ position: "relative", paddingLeft: 48 }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 8,
                  bottom: 8,
                  width: 1.5,
                  background: `linear-gradient(to bottom, ${T.copper}, ${T.border}, transparent)`,
                }}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 56,
                }}
              >
                {timeline.map((t) => (
                  <div
                    key={t.role + t.when}
                    className="rv"
                    style={{ position: "relative" }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: -48,
                        top: 8,
                        width: 12,
                        height: 12,
                        background: T.copper,
                        transform: "rotate(45deg) translateX(-1px)",
                        animation: t.current
                          ? "pulse-glow 2.5s ease-in-out infinite"
                          : "none",
                      }}
                    />
                    <p
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 12,
                        letterSpacing: 2,
                        color: T.copper,
                        textTransform: "uppercase",
                      }}
                    >
                      {t.when}
                    </p>
                    <h3
                      style={{
                        marginTop: 12,
                        fontSize: "clamp(22px, 3vw, 30px)",
                        fontWeight: 600,
                      }}
                    >
                      {t.role}
                    </h3>
                    <p
                      style={{
                        marginTop: 4,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 13,
                        color: T.muted,
                      }}
                    >
                      {t.co}
                    </p>
                    <p
                      style={{
                        marginTop: 16,
                        maxWidth: 700,
                        color: T.muted,
                        lineHeight: 1.65,
                      }}
                    >
                      {t.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── SKILLS ─── */}
        <section
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "128px clamp(24px, 5vw, 60px)",
          }}
        >
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div className="rv" style={{ marginBottom: 64 }}>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  letterSpacing: "0.3em",
                  color: T.copper,
                  textTransform: "uppercase",
                }}
              >
                /05 — Toolkit
              </p>
              <h2
                style={{
                  marginTop: 24,
                  fontSize: "clamp(32px, 4.5vw, 52px)",
                  fontWeight: 700,
                }}
              >
                Core Competencies.
              </h2>
            </div>

            <div
              className="rv"
              style={{ display: "flex", flexWrap: "wrap", gap: 10 }}
            >
              {skillsPrimary.map((s) => (
                <span
                  key={s}
                  style={{
                    padding: "12px 20px",
                    border: `1px solid ${T.copper}66`,
                    background: `${T.copper}18`,
                    color: T.fg,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13,
                    transition: "background 0.3s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = `${T.copper}30`)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = `${T.copper}18`)
                  }
                >
                  {s}
                </span>
              ))}
              {skillsSecondary.map((s) => (
                <span
                  key={s}
                  style={{
                    padding: "12px 20px",
                    border: `1px solid ${T.border}`,
                    background: T.surface1,
                    color: T.muted,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13,
                    transition: "border-color 0.3s, color 0.3s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = T.steel;
                    e.currentTarget.style.color = T.fg;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = T.border;
                    e.currentTarget.style.color = T.muted;
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CONTACT ─── */}
        <section
          id="contact"
          style={{
            position: "relative",
            overflow: "hidden",
            borderTop: `1px solid ${T.border}`,
            padding: "128px clamp(24px, 5vw, 60px)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.5,
              background: `
                radial-gradient(ellipse at 20% 30%, rgba(232,123,53,0.18), transparent 50%),
                radial-gradient(ellipse at 80% 70%, rgba(74,158,204,0.12), transparent 55%),
                radial-gradient(ellipse at 50% 100%, rgba(232,123,53,0.1), transparent 60%)
              `,
              animation: "mesh-drift 18s ease-in-out infinite",
            }}
          />

          <div
            className="grid-contact"
            style={{
              position: "relative",
              maxWidth: 1280,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "5fr 7fr",
              gap: 64,
            }}
          >
            <div>
              <p
                className="rv"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  letterSpacing: "0.3em",
                  color: T.copper,
                  textTransform: "uppercase",
                }}
              >
                /06 — Contact
              </p>
              <h2
                className="rv"
                style={{
                  marginTop: 24,
                  fontSize: "clamp(40px, 6vw, 72px)",
                  fontWeight: 700,
                  lineHeight: 0.95,
                }}
              >
                Let's Build
                <br />
                Something.
              </h2>
              <div
                className="rv"
                style={{
                  marginTop: 48,
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14,
                }}
              >
                {[
                  {
                    icon: "phone",
                    text: "+971 52 238 9955",
                    href: "tel:+971522389955",
                  },
                  {
                    icon: "mail",
                    text: "Kvmafthab@gmail.com",
                    href: "mailto:Kvmafthab@gmail.com",
                  },
                  { icon: "mapPin", text: "Dubai, UAE" },
                  {
                    icon: "linkedin",
                    text: "linkedin.com/in/muhammed-afthab",
                    href: "https://linkedin.com/in/muhammed-afthab-custom-gaming-pc",
                  },
                ].map((c) => {
                  const inner = (
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                        transition: "color 0.25s",
                      }}
                      onMouseEnter={
                        c.href
                          ? (e) => (e.currentTarget.style.color = T.copper)
                          : undefined
                      }
                      onMouseLeave={
                        c.href
                          ? (e) => (e.currentTarget.style.color = T.fg)
                          : undefined
                      }
                    >
                      <Icon d={icons[c.icon]} size={16} sw={1.8} />
                      {c.text}
                    </span>
                  );
                  return c.href ? (
                    <a
                      key={c.text}
                      href={c.href}
                      target={
                        c.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={c.text}>{inner}</div>
                  );
                })}
              </div>
            </div>

            <form
              className="rv"
              name="contact"
              method="POST"
              data-netlify="true"
              style={{
                background: `${T.surface1}99`,
                backdropFilter: "blur(12px)",
                border: `1px solid ${T.border}`,
                padding: "clamp(28px, 4vw, 48px)",
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <input type="hidden" name="form-name" value="contact" />
              {["Name", "Email"].map((field) => (
                <div key={field}>
                  <label
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10,
                      letterSpacing: 2.5,
                      textTransform: "uppercase",
                      color: T.muted,
                    }}
                  >
                    {field}
                  </label>
                  <input
                    type={field === "Email" ? "email" : "text"}
                    required
                    name={field.toLowerCase()}
                    value={form[field.toLowerCase()]}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        [field.toLowerCase()]: e.target.value,
                      }))
                    }
                    style={{
                      marginTop: 8,
                      width: "100%",
                      background: "transparent",
                      border: "none",
                      borderBottom: `1px solid ${T.border}`,
                      padding: "12px 0",
                      fontSize: 17,
                      color: T.fg,
                      outline: "none",
                      transition: "border-color 0.3s",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderBottomColor = T.copper)
                    }
                    onBlur={(e) =>
                      (e.target.style.borderBottomColor = T.border)
                    }
                  />
                </div>
              ))}
              <div>
                <label
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10,
                    letterSpacing: 2.5,
                    textTransform: "uppercase",
                    color: T.muted,
                  }}
                >
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  name="message"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  style={{
                    marginTop: 8,
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    borderBottom: `1px solid ${T.border}`,
                    padding: "12px 0",
                    fontSize: 15,
                    color: T.fg,
                    resize: "none",
                    outline: "none",
                    transition: "border-color 0.3s",
                    fontFamily: "inherit",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderBottomColor = T.copper)
                  }
                  onBlur={(e) =>
                    (e.target.style.borderBottomColor = T.border)
                  }
                />
              </div>
              <button
                type="submit"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  alignSelf: "flex-start",
                  background: T.copper,
                  color: T.bg,
                  border: "none",
                  padding: "16px 32px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = T.copperGlow)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = T.copper)
                }
              >
                Send Message
                <Icon d={icons.arrowRight} size={16} stroke={T.bg} sw={2} />
              </button>
            </form>
          </div>
        </section>

        {/* ─── FOOTER ─── */}
        <footer
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "40px clamp(24px, 5vw, 60px)",
          }}
        >
          <div
            style={{
              maxWidth: 1280,
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              color: T.muted,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Icon d={icons.wrench} size={14} stroke={T.copper} sw={1.8} />
              <span>Muhammed Afthab · © 2026</span>
            </div>
            <div style={{ letterSpacing: 2, textTransform: "uppercase" }}>
              Available for freelance & contract work across the UAE
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ letterSpacing: 2, textTransform: "uppercase" }}>
                Crafted with precision.
              </span>
              <a
                href="https://linkedin.com/in/muhammed-afthab-custom-gaming-pc"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: T.muted, transition: "color 0.25s" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = T.copper)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = T.muted)
                }
              >
                <Icon
                  d={icons.linkedin}
                  size={18}
                  stroke="currentColor"
                  sw={1.5}
                />
              </a>
            </div>
          </div>
        </footer>
      </div>

      <ScrollTop />
    </>
  );
}
