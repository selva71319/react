import React, { useEffect, useRef, useState, useCallback } from "react";

function createIcon(paths, viewBox = "0 0 24 24") {
  return function Icon({ size = 24, color = "currentColor", className = "", ...props }) {
    return (
      <svg
        viewBox={viewBox}
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        {...props}
      >
        {paths}
      </svg>
    );
  };
}

const Menu = createIcon([
  <line key="m1" x1="3" y1="6" x2="21" y2="6" />,
  <line key="m2" x1="3" y1="12" x2="21" y2="12" />,
  <line key="m3" x1="3" y1="18" x2="21" y2="18" />,
]);
const X = createIcon([
  <line key="x1" x1="18" y1="6" x2="6" y2="18" />,
  <line key="x2" x1="6" y1="6" x2="18" y2="18" />,
]);
const Zap = createIcon([
  <path key="z1" d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
]);
const Gauge = createIcon([
  <path key="g1" d="M12 3a9 9 0 1 0 9 9" />,
  <path key="g2" d="M12 7v5l3 2" />,
]);
const ShieldCheck = createIcon([
  <path key="s1" d="M12 3 5 6v6c0 5 3.4 7.7 7 9 3.6-1.3 7-4 7-9V6l-7-3Z" />,
  <path key="s2" d="m9 12 2 2 4-4" />,
]);
const Wrench = createIcon([
  <path key="w1" d="M14.7 6.3a4 4 0 0 1 0 5.7l-5.4 5.4a2 2 0 0 1-2.8 0l-2.2-2.2a2 2 0 0 1 0-2.8l5.4-5.4a4 4 0 0 1 5.7 0Z" />,
  <path key="w2" d="m4 20 4-4" />,
]);
const MapPin = createIcon([
  <path key="p1" d="M12 21s6-5.5 6-11a6 6 0 1 0-12 0c0 5.5 6 11 6 11Z" />,
  <circle key="p2" cx="12" cy="10" r="2.5" />,
]);
const Phone = createIcon([
  <path key="ph1" d="M22 16.9v2.2A2.2 2.2 0 0 1 19.8 21h-1.3A17.6 17.6 0 0 1 3 6.5V5.2A2.2 2.2 0 0 1 5.2 3h2.2l1 4.8-2.2 1.5a16 16 0 0 0 7.2 7.2l1.5-2.2L22 16.9Z" />,
]);
const ChevronRight = createIcon([
  <path key="c1" d="m9 18 6-6-6-6" />,
]);
const ArrowRight = createIcon([
  <path key="a1" d="M5 12h14" />,
  <path key="a2" d="m13 6 6 6-6 6" />,
]);
const Star = createIcon([
  <path key="st1" d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 18.1 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9L12 3Z" />,
]);

/* ---------------------------------------------------------
   RAAHI MOTORS — bike showroom landing page
   Design language: matte-asphalt garage + ignition orange +
   caution-yellow, condensed motorsport type, dashboard-style
   mono numerals. Signature moment: the RPM-gauge stat reveal
   and the animated line-art motorcycle in the hero.
--------------------------------------------------------- */

const COLORS = {
  bg: "#141518",
  surface: "#1D1F23",
  surfaceAlt: "#25272C",
  ignition: "#FF5A1F",
  yellow: "#FFC400",
  chrome: "#C9CDD3",
  paper: "#F3F1EC",
  muted: "#8A8D93",
};

/* ---------- Scroll-reveal hook ---------- */
function useReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ---------- Count-up hook ---------- */
function useCountUp(target, visible, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, target, duration]);
  return value;
}

/* ---------- Data ---------- */
const MODELS = [
  {
    name: "Raahi Nomad 250",
    tag: "ADVENTURE",
    power: "24.5 bhp",
    top: "132 km/h",
    weight: "158 kg",
    price: "₹1.86L",
    accent: COLORS.ignition,
  },
  {
    name: "Raahi Storm 650",
    tag: "STREET",
    power: "58 bhp",
    top: "196 km/h",
    weight: "197 kg",
    price: "₹5.42L",
    accent: COLORS.yellow,
  },
  {
    name: "Raahi Volt-E",
    tag: "ELECTRIC",
    power: "12 kW",
    top: "112 km/h",
    weight: "121 kg",
    price: "₹1.29L",
    accent: "#5CD1C0",
  },
  {
    name: "Raahi Drifter 350",
    tag: "CRUISER",
    power: "27 bhp",
    top: "141 km/h",
    weight: "184 kg",
    price: "₹2.14L",
    accent: COLORS.ignition,
  },
];

const FEATURES = [
  { icon: ShieldCheck, label: "3-Year Warranty", value: 100, unit: "%", note: "parts covered" },
  { icon: Wrench, label: "Free Service Visits", value: 5, unit: "×", note: "first 2 years" },
  { icon: Gauge, label: "Avg. Delivery Time", value: 7, unit: " days", note: "on in-stock models" },
  { icon: Zap, label: "EMI Approval Rate", value: 94, unit: "%", note: "same-day sanction" },
];

const TICKER_ITEMS = [
  "0–60 km/h IN 3.1S",
  "18 MODELS IN STOCK",
  "SAME-DAY TEST RIDES",
  "12-CENTRE SERVICE NETWORK",
  "ZERO-COST EMI ON SELECT MODELS",
  "TRADE-IN VALUATION IN 10 MIN",
];

/* ---------- Line-art motorcycle (signature hero visual) ---------- */
function MotoSVG() {
  return (
    <svg viewBox="0 0 640 300" className="moto-svg" aria-hidden="true">
      <g stroke={COLORS.chrome} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* frame */}
        <path d="M180 200 L260 130 L360 130 L420 200" />
        <path d="M260 130 L300 90 L370 90" />
        <path d="M420 200 L470 120" />
        <path d="M180 200 L150 150 L200 120" />
        {/* seat */}
        <path d="M300 90 L250 100 L200 120" strokeWidth="8" />
        {/* exhaust */}
        <path d="M420 200 L510 210" stroke={COLORS.ignition} strokeWidth="6" />
      </g>
      {/* wheels */}
      <g>
        <circle cx="180" cy="220" r="58" fill="none" stroke={COLORS.paper} strokeWidth="5" />
        <circle cx="180" cy="220" r="8" fill={COLORS.ignition} />
        <g className="spin-wheel" style={{ transformOrigin: "180px 220px" }}>
          {[...Array(8)].map((_, i) => (
            <line
              key={i}
              x1="180"
              y1="220"
              x2={180 + 52 * Math.cos((i * Math.PI) / 4)}
              y2={220 + 52 * Math.sin((i * Math.PI) / 4)}
              stroke={COLORS.chrome}
              strokeWidth="2"
            />
          ))}
        </g>
      </g>
      <g>
        <circle cx="470" cy="220" r="58" fill="none" stroke={COLORS.paper} strokeWidth="5" />
        <circle cx="470" cy="220" r="8" fill={COLORS.ignition} />
        <g className="spin-wheel" style={{ transformOrigin: "470px 220px" }}>
          {[...Array(8)].map((_, i) => (
            <line
              key={i}
              x1="470"
              y1="220"
              x2={470 + 52 * Math.cos((i * Math.PI) / 4)}
              y2={220 + 52 * Math.sin((i * Math.PI) / 4)}
              stroke={COLORS.chrome}
              strokeWidth="2"
            />
          ))}
        </g>
      </g>
      {/* headlight glow */}
      <circle cx="474" cy="118" r="7" fill={COLORS.yellow} />
    </svg>
  );
}

/* ---------- Gauge reveal ---------- */
function Gauge360({ Icon, label, value, unit, note }) {
  const [ref, visible] = useReveal(0.4);
  const count = useCountUp(value, visible);
  const pct = Math.min(1, value / 100);
  const circumference = 2 * Math.PI * 42;
  const offset = circumference * (1 - (value > 100 ? 1 : pct || count / (value || 1)));
  return (
    <div ref={ref} className={`gauge-card ${visible ? "in" : ""}`}>
      <div className="gauge-wrap">
        <svg viewBox="0 0 100 100" className="gauge-svg">
          <circle cx="50" cy="50" r="42" className="gauge-track" />
          <circle
            cx="50"
            cy="50"
            r="42"
            className="gauge-fill"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: visible ? offset : circumference,
            }}
          />
        </svg>
        <Icon size={22} color={COLORS.ignition} className="gauge-icon" />
      </div>
      <div className="gauge-value">
        {count}
        <span className="gauge-unit">{unit}</span>
      </div>
      <div className="gauge-label">{label}</div>
      <div className="gauge-note">{note}</div>
    </div>
  );
}

/* ---------- Reveal wrapper ---------- */
function Reveal({ children, className = "", delay = 0 }) {
  const [ref, visible] = useReveal(0.15);
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- Main component ---------- */
export default function BikeShowroom() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModel, setActiveModel] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="rm-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap');

        .rm-root {
          --bg: ${COLORS.bg};
          --surface: ${COLORS.surface};
          --surface-alt: ${COLORS.surfaceAlt};
          --ignition: ${COLORS.ignition};
          --yellow: ${COLORS.yellow};
          --chrome: ${COLORS.chrome};
          --paper: ${COLORS.paper};
          --muted: ${COLORS.muted};
          background: var(--bg);
          color: var(--paper);
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
          min-height: 100vh;
        }
        .rm-root * { box-sizing: border-box; }
        .disp { font-family: 'Oswald', sans-serif; text-transform: uppercase; letter-spacing: 0.02em; }
        .mono { font-family: 'JetBrains Mono', monospace; }

        /* ---------- Nav ---------- */
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          display: flex; align-items: center; justify-content: space-between;
          padding: 22px 6vw; transition: all 0.35s ease;
          background: transparent;
        }
        .navbar.scrolled {
          background: rgba(20,21,24,0.88);
          backdrop-filter: blur(10px);
          padding: 14px 6vw;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 22px; }
        .brand-mark { width: 12px; height: 22px; background: var(--ignition); transform: skewX(-12deg); }
        .nav-links { display: flex; gap: 34px; align-items: center; }
        .nav-link {
          background: none; border: none; color: var(--chrome); font-size: 14px; letter-spacing: 0.04em;
          cursor: pointer; text-transform: uppercase; font-family: 'Inter', sans-serif; font-weight: 600;
          position: relative; padding: 4px 0;
        }
        .nav-link::after {
          content: ''; position: absolute; left: 0; bottom: -2px; height: 2px; width: 0;
          background: var(--ignition); transition: width 0.25s ease;
        }
        .nav-link:hover { color: var(--paper); }
        .nav-link:hover::after { width: 100%; }
        .cta-btn {
          background: var(--ignition); color: #17130f; border: none; padding: 12px 22px;
          font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase; font-size: 13px;
          cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease; border-radius: 2px;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgba(255,90,31,0.35); }
        .cta-btn.ghost { background: transparent; border: 1.5px solid var(--chrome); color: var(--paper); }
        .cta-btn.ghost:hover { border-color: var(--ignition); }
        .menu-btn { display: none; background: none; border: none; color: var(--paper); cursor: pointer; }

        .mobile-menu {
          position: fixed; inset: 0; background: var(--bg); z-index: 60;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 28px;
          transform: translateX(100%); transition: transform 0.35s ease;
        }
        .mobile-menu.open { transform: translateX(0); }
        .mobile-menu button.nav-link { font-size: 22px; }
        .mobile-close { position: absolute; top: 24px; right: 6vw; background:none; border:none; color: var(--paper); cursor:pointer; }

        /* ---------- Hero ---------- */
        .hero {
          position: relative; min-height: 100vh; display: flex; align-items: center;
          padding: 0 6vw; overflow: hidden;
        }
        .hero-stripe {
          position: absolute; top: 0; right: -10%; width: 60%; height: 100%;
          background: linear-gradient(105deg, transparent 48%, rgba(255,90,31,0.10) 48.5%, rgba(255,90,31,0.10) 51%, transparent 51.5%);
          pointer-events: none;
        }
        .hero-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 40px; width: 100%; align-items: center; z-index: 2; }
        .eyebrow {
          display: inline-flex; align-items: center; gap: 8px; color: var(--yellow); font-weight: 600;
          font-size: 13px; letter-spacing: 0.12em; margin-bottom: 18px;
        }
        .eyebrow-dash { width: 26px; height: 2px; background: var(--yellow); }
        .hero-title {
          font-size: clamp(42px, 6vw, 84px); line-height: 0.96; font-weight: 700; margin: 0 0 20px;
        }
        .hero-title .accent { color: var(--ignition); }
        .hero-sub { color: var(--chrome); font-size: 17px; max-width: 460px; line-height: 1.6; margin-bottom: 32px; }
        .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
        .hero-visual { position: relative; }
        .moto-svg { width: 100%; height: auto; filter: drop-shadow(0 30px 40px rgba(0,0,0,0.5)); }
        .spin-wheel { animation: spin 3.2s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .road {
          position: absolute; bottom: -6px; left: -5%; width: 110%; height: 6px;
          background: repeating-linear-gradient(90deg, var(--chrome) 0 24px, transparent 24px 48px);
          opacity: 0.3; animation: roadmove 1.1s linear infinite;
        }
        @keyframes roadmove { from { background-position-x: 0; } to { background-position-x: -48px; } }
        .scroll-cue {
          position: absolute; bottom: 34px; left: 50%; transform: translateX(-50%);
          display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--muted);
          font-size: 11px; letter-spacing: 0.15em;
        }
        .scroll-line { width: 1px; height: 34px; background: var(--muted); position: relative; overflow: hidden; }
        .scroll-line::after {
          content: ''; position: absolute; top: -100%; left: 0; width: 100%; height: 100%;
          background: var(--ignition); animation: scrolldrop 1.6s ease-in-out infinite;
        }
        @keyframes scrolldrop { 50% { top: 0; } 100% { top: 100%; } }

        /* ---------- Marquee ---------- */
        .marquee {
          background: var(--ignition); overflow: hidden; white-space: nowrap; padding: 14px 0;
          transform: rotate(-1deg); margin: -10px 0 0;
        }
        .marquee-track { display: inline-block; animation: marquee 22s linear infinite; }
        .marquee span {
          display: inline-block; padding: 0 28px; font-family: 'Oswald', sans-serif; font-weight: 600;
          font-size: 15px; color: #1a1409; letter-spacing: 0.04em;
        }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        /* ---------- Section shell ---------- */
        .section { padding: 120px 6vw; }
        .section-head { max-width: 640px; margin-bottom: 56px; }
        .kicker { color: var(--ignition); font-weight: 700; letter-spacing: 0.12em; font-size: 13px; margin-bottom: 10px; }
        .section-title { font-size: clamp(30px, 4vw, 48px); font-weight: 700; margin: 0; }
        .section-desc { color: var(--chrome); margin-top: 14px; line-height: 1.6; font-size: 15px; }

        .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal.in { opacity: 1; transform: translateY(0); }

        /* ---------- Models ---------- */
        .models-scroll {
          display: flex; gap: 22px; overflow-x: auto; padding-bottom: 20px; scroll-snap-type: x mandatory;
        }
        .models-scroll::-webkit-scrollbar { height: 6px; }
        .models-scroll::-webkit-scrollbar-thumb { background: var(--surface-alt); border-radius: 4px; }
        .model-card {
          scroll-snap-align: start; min-width: 300px; background: var(--surface); border: 1px solid rgba(255,255,255,0.06);
          border-radius: 4px; padding: 28px; flex-shrink: 0; transition: transform 0.3s ease, border-color 0.3s ease;
          position: relative; overflow: hidden;
        }
        .model-card:hover { transform: translateY(-8px); border-color: var(--ignition); }
        .model-tag {
          display: inline-block; font-size: 11px; letter-spacing: 0.1em; font-weight: 700; padding: 5px 10px;
          border-radius: 2px; margin-bottom: 18px; color: #17130f;
        }
        .model-name { font-family: 'Oswald', sans-serif; font-size: 22px; font-weight: 600; margin-bottom: 18px; text-transform: uppercase; }
        .model-specs { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 8px; margin-bottom: 22px; }
        .spec-label { color: var(--muted); font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; }
        .spec-value { font-family: 'JetBrains Mono', monospace; font-size: 15px; margin-top: 2px; }
        .model-price { display: flex; align-items: center; justify-content: space-between; padding-top: 18px; border-top: 1px solid rgba(255,255,255,0.08); }
        .model-price .amt { font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 500; }
        .view-link { display: inline-flex; align-items: center; gap: 4px; color: var(--ignition); font-size: 13px; font-weight: 600; background: none; border: none; cursor: pointer; }

        /* ---------- Gauges / features ---------- */
        .gauges-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
        .gauge-card {
          background: var(--surface); border: 1px solid rgba(255,255,255,0.06); border-radius: 4px;
          padding: 30px 22px; text-align: center; opacity: 0; transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .gauge-card.in { opacity: 1; transform: translateY(0); }
        .gauge-wrap { position: relative; width: 88px; height: 88px; margin: 0 auto 18px; }
        .gauge-svg { width: 100%; height: 100%; transform: rotate(-90deg); }
        .gauge-track { fill: none; stroke: var(--surface-alt); stroke-width: 6; }
        .gauge-fill { fill: none; stroke: var(--ignition); stroke-width: 6; stroke-linecap: round; transition: stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1); }
        .gauge-icon { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); }
        .gauge-value { font-family: 'JetBrains Mono', monospace; font-size: 26px; font-weight: 500; }
        .gauge-unit { font-size: 15px; color: var(--muted); margin-left: 2px; }
        .gauge-label { font-weight: 600; margin-top: 8px; font-size: 14px; }
        .gauge-note { color: var(--muted); font-size: 12px; margin-top: 4px; }

        /* ---------- Stats banner ---------- */
        .stats-banner {
          background: var(--surface-alt); border-radius: 6px; padding: 56px 6vw; display: grid;
          grid-template-columns: repeat(4, 1fr); gap: 24px; text-align: center;
        }
        .stat-num { font-family: 'JetBrains Mono', monospace; font-size: clamp(32px, 4vw, 48px); color: var(--yellow); font-weight: 500; }
        .stat-label { color: var(--chrome); font-size: 13px; margin-top: 8px; letter-spacing: 0.03em; }

        /* ---------- Testimonial / CTA ---------- */
        .cta-section {
          display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 50px; align-items: center;
          background: linear-gradient(120deg, var(--surface), var(--surface-alt)); border-radius: 8px; padding: 64px 6vw;
          position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: ''; position: absolute; top: -40%; right: -10%; width: 320px; height: 320px;
          background: radial-gradient(circle, rgba(255,90,31,0.25), transparent 70%);
        }
        .stars { display: flex; gap: 4px; margin-bottom: 14px; }
        .quote { font-family: 'Oswald', sans-serif; font-size: clamp(20px, 2.4vw, 28px); line-height: 1.35; }
        .quote-by { color: var(--muted); margin-top: 16px; font-size: 14px; }
        .cta-box { background: var(--bg); border-radius: 6px; padding: 34px; }
        .cta-box h3 { font-family: 'Oswald', sans-serif; text-transform: uppercase; font-size: 22px; margin: 0 0 10px; }
        .cta-box p { color: var(--chrome); font-size: 14px; margin-bottom: 22px; line-height: 1.6; }

        /* ---------- Footer ---------- */
        .footer { padding: 60px 6vw 40px; border-top: 1px solid rgba(255,255,255,0.07); }
        .footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 40px; margin-bottom: 40px; }
        .footer-col-title { font-weight: 700; margin-bottom: 16px; font-size: 14px; letter-spacing: 0.04em; }
        .footer-row { display: flex; align-items: center; gap: 8px; color: var(--chrome); font-size: 14px; margin-bottom: 10px; }
        .footer-bottom { display: flex; justify-content: space-between; color: var(--muted); font-size: 12px; flex-wrap: wrap; gap: 10px; }

        @media (max-width: 900px) {
          .nav-links { display: none; }
          .menu-btn { display: block; }
          .hero-grid { grid-template-columns: 1fr; text-align: left; }
          .gauges-grid { grid-template-columns: repeat(2, 1fr); }
          .stats-banner { grid-template-columns: repeat(2, 1fr); }
          .cta-section { grid-template-columns: 1fr; }
          .footer-grid { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          .spin-wheel, .marquee-track, .road, .scroll-line::after { animation: none !important; }
          .reveal, .gauge-card { opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="brand disp">
          <span className="brand-mark" />
          RAAHI MOTORS
        </div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => scrollTo("models")}>Models</button>
          <button className="nav-link" onClick={() => scrollTo("why")}>Why Us</button>
          <button className="nav-link" onClick={() => scrollTo("reviews")}>Reviews</button>
          <button className="nav-link" onClick={() => scrollTo("visit")}>Visit</button>
          <button className="cta-btn" onClick={() => scrollTo("visit")}>Book Test Ride</button>
        </div>
        <button className="menu-btn" onClick={() => setMenuOpen(true)}><Menu size={26} /></button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}><X size={28} /></button>
        <button className="nav-link disp" onClick={() => scrollTo("models")}>Models</button>
        <button className="nav-link disp" onClick={() => scrollTo("why")}>Why Us</button>
        <button className="nav-link disp" onClick={() => scrollTo("reviews")}>Reviews</button>
        <button className="nav-link disp" onClick={() => scrollTo("visit")}>Visit</button>
        <button className="cta-btn" onClick={() => scrollTo("visit")}>Book Test Ride</button>
      </div>

      {/* HERO */}
      <header className="hero">
        <div className="hero-stripe" />
        <div className="hero-grid">
          <div>
            <div className="eyebrow"><span className="eyebrow-dash" />COIMBATORE'S MULTI-BRAND SHOWROOM</div>
            <h1 className="hero-title disp">
              Ride What <span className="accent">Moves You</span>
            </h1>
            <p className="hero-sub">
              18 models across street, cruiser, adventure and electric — with same-day
              test rides, transparent on-road pricing and a 12-centre service network
              that keeps you moving.
            </p>
            <div className="hero-actions">
              <button className="cta-btn" onClick={() => scrollTo("models")}>
                Explore Models <ArrowRight size={16} />
              </button>
              <button className="cta-btn ghost" onClick={() => scrollTo("visit")}>Find a Showroom</button>
            </div>
          </div>
          <div className="hero-visual">
            <MotoSVG />
            <div className="road" />
          </div>
        </div>
        <div className="scroll-cue">SCROLL<div className="scroll-line" /></div>
      </header>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
            <span key={i}>{t} ✦</span>
          ))}
        </div>
      </div>

      {/* MODELS */}
      <section className="section" id="models">
        <Reveal>
          <div className="section-head">
            <div className="kicker">THE LINE-UP</div>
            <h2 className="section-title disp">Four Ways to Ride</h2>
            <p className="section-desc">
              Every model here is in physical stock at our Coimbatore floor. Specs
              shown are manufacturer-rated; on-road price includes registration and
              first-year insurance.
            </p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="models-scroll">
            {MODELS.map((m, i) => (
              <div className="model-card" key={m.name} onMouseEnter={() => setActiveModel(i)}>
                <span className="model-tag" style={{ background: m.accent }}>{m.tag}</span>
                <div className="model-name">{m.name}</div>
                <div className="model-specs">
                  <div><div className="spec-label">Power</div><div className="spec-value">{m.power}</div></div>
                  <div><div className="spec-label">Top Speed</div><div className="spec-value">{m.top}</div></div>
                  <div><div className="spec-label">Weight</div><div className="spec-value">{m.weight}</div></div>
                  <div><div className="spec-label">On-road</div><div className="spec-value">{m.price}</div></div>
                </div>
                <div className="model-price">
                  <span className="amt">{m.price}</span>
                  <button className="view-link">View <ChevronRight size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* WHY US / GAUGES */}
      <section className="section" id="why" style={{ background: "rgba(255,255,255,0.015)" }}>
        <Reveal>
          <div className="section-head">
            <div className="kicker">WHY RAAHI</div>
            <h2 className="section-title disp">Numbers on the Dash</h2>
            <p className="section-desc">
              We measure ourselves the way a rider measures a bike — in numbers you
              can actually feel on the road.
            </p>
          </div>
        </Reveal>
        <div className="gauges-grid">
          {FEATURES.map((f) => (
            <Gauge360 key={f.label} Icon={f.icon} label={f.label} value={f.value} unit={f.unit} note={f.note} />
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <Reveal>
          <StatsBanner />
        </Reveal>
      </section>

      {/* REVIEWS / CTA */}
      <section className="section" id="reviews">
        <Reveal>
          <div className="cta-section">
            <div>
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={COLORS.yellow} color={COLORS.yellow} />)}
              </div>
              <p className="quote disp">
                "Walked in for a Storm 650, walked out having actually understood the
                numbers instead of just believing a brochure. Delivery in five days."
              </p>
              <div className="quote-by">— Arun K., Peelamedu, delivered March 2026</div>
            </div>
            <div className="cta-box">
              <h3>Book a Test Ride</h3>
              <p>Pick a model and a slot — we'll have it ready at the door when you arrive, no waiting on the floor.</p>
              <button className="cta-btn" style={{ width: "100%", justifyContent: "center" }} onClick={() => scrollTo("visit")}>
                Reserve a Slot <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="visit">
        <div className="footer-grid">
          <div>
            <div className="brand disp" style={{ marginBottom: 14 }}>
              <span className="brand-mark" />RAAHI MOTORS
            </div>
            <p style={{ color: COLORS.muted, fontSize: 14, lineHeight: 1.6, maxWidth: 320 }}>
              Multi-brand two-wheeler showroom and service centre. Built for the road ahead.
            </p>
          </div>
          <div>
            <div className="footer-col-title disp">VISIT</div>
            <div className="footer-row"><MapPin size={15} color={COLORS.ignition} /> Trichy Road, Coimbatore</div>
            <div className="footer-row"><Phone size={15} color={COLORS.ignition} /> +91 98765 43210</div>
          </div>
          <div>
            <div className="footer-col-title disp">HOURS</div>
            <div className="footer-row">Mon – Sat: 9:30 AM – 8:30 PM</div>
            <div className="footer-row">Sunday: 10:00 AM – 6:00 PM</div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Raahi Motors. All rights reserved.</span>
          <span>Prices are indicative on-road estimates for Coimbatore RTO.</span>
        </div>
      </footer>
    </div>
  );
}

function StatsBanner() {
  const [ref, visible] = useReveal(0.3);
  const years = useCountUp(11, visible);
  const sold = useCountUp(4200, visible);
  const centres = useCountUp(12, visible);
  const rating = useCountUp(48, visible);
  return (
    <div ref={ref} className="stats-banner">
      <div><div className="stat-num">{years}</div><div className="stat-label">Years in Coimbatore</div></div>
      <div><div className="stat-num">{sold.toLocaleString("en-IN")}+</div><div className="stat-label">Bikes Delivered</div></div>
      <div><div className="stat-num">{centres}</div><div className="stat-label">Service Centres</div></div>
      <div><div className="stat-num">{(rating / 10).toFixed(1)}</div><div className="stat-label">Avg. Customer Rating</div></div>
    </div>
  );
}
