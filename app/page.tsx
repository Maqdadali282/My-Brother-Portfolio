"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Mail, Phone, ExternalLink, MapPin, TrendingUp, Shield, BarChart2,
  Clock, Award, ChevronDown, Menu, X, Star, Briefcase, GraduationCap,
  Globe, ArrowUpRight, DollarSign, Activity, Target, Zap
} from "lucide-react";

/* ─── DATA ─────────────────────────────────────────────── */
const NAV_LINKS = ["About","Trading","Experience","Skills","Gallery","Contact"];

const SKILLS = [
  "Financial Analysis","Risk Management","Cash Management","ATM/CDM/SCDM Operations",
  "Blockchain Technology","Customer Relationship Management","Compliance & Regulatory",
  "Team Leadership","Dispute Resolution","Forex Trading","Technical Analysis",
  "Adaptability","Communication","Strategic Forecasting"
];

const EXPERIENCE = [
  {
    role: "Customer Service Officer",
    company: "Transguard Group LLC",
    location: "Dubai, UAE",
    period: "Nov 2024 – Present",
    color: "#c9a227",
    achievements: [
      "Manage and resolve customer queries related to ATM, CDM, SCDM, and CIT operations across all UAE",
      "Handle dispute and discrepancy cases, ensuring timely resolution and accurate reconciliation",
      "Oversee secure cash processing, reconciliation, and deposit handling for major banking clients",
      "Adhere to strict security measures for cash handling and transport with full confidentiality"
    ]
  },
  {
    role: "Supervisor — Command Center / Call Center",
    company: "Transguard Group LLC",
    location: "Dubai, UAE",
    period: "Aug 2023 – Nov 2024",
    color: "#7c3aed",
    achievements: [
      "Oversaw cash operations and customer interactions for major UAE banking clients",
      "Monitored and maintained ATM, CDM & SCDM machines for peak operational efficiency",
      "Led teams and resolved internal/external issues through innovative strategic approaches",
      "Analyzed cash flow trends and adjusted forecasts to drive business decisions"
    ]
  },
  {
    role: "Monitoring Assistant — Cash Command Center",
    company: "Transguard Group LLC",
    location: "Dubai, UAE",
    period: "Sep 2021 – Aug 2023",
    color: "#1e40af",
    achievements: [
      "Oversaw SCDM, CDM and ATM systems ensuring seamless operations across the UAE",
      "Liaised with banks and customers to address concerns and provide first-class support",
      "Implemented proactive measures to maintain reliability and system performance"
    ]
  },
  {
    role: "Cash Management Center",
    company: "Transguard Group LLC",
    location: "Dubai, UAE",
    period: "Jun 2019 – Sep 2021",
    color: "#0e7490",
    achievements: [
      "Managed cash transactions, cash flow, and ensured accuracy in all financial records",
      "Collaborated to maintain efficient cash handling and resolve discrepancies",
      "Upheld strict security protocols to safeguard assets and mitigate risk"
    ]
  },
  {
    role: "Call Center Agent",
    company: "Telco Communication",
    location: "Peshawar, Pakistan",
    period: "May 2015 – Aug 2016",
    color: "#6b7280",
    achievements: [
      "Conducted outbound calls to promote and sell security alarm systems",
      "Consistently met and exceeded sales targets and performance metrics",
      "Maintained accurate records of customer interactions and sales transactions"
    ]
  }
];

const TRADING_CARDS = [
  { icon: TrendingUp, title: "Technical Analysis", desc: "Mastery of chart patterns, indicators, and price action to identify high-probability trade setups across major currency pairs." },
  { icon: Shield, title: "Risk Management", desc: "Disciplined position sizing, stop-loss strategies, and risk/reward ratios to preserve capital through volatile market conditions." },
  { icon: BarChart2, title: "Market Intelligence", desc: "Deep understanding of macroeconomic drivers, central bank policies, and geopolitical factors impacting forex markets." },
  { icon: Target, title: "Strategic Entry & Exit", desc: "Precision timing using multi-timeframe analysis to maximize entry accuracy and optimize profit-taking strategies." },
  { icon: Activity, title: "Live Trading Experience", desc: "Years of live market trading experience across London, New York, and Asian sessions with consistent performance metrics." },
  { icon: Zap, title: "Adaptability", desc: "Ability to pivot strategies in real-time based on shifting market conditions, news events, and liquidity dynamics." }
];

const GALLERY_IMAGES = [
  { src: "/images/gallery1.jpeg", caption: "Forex Expo Dubai 2025 — Networking" },
  { src: "/images/gallery2.jpeg", caption: "Forex Expo — Emirates Group Representative" },
  { src: "/images/gallery3.jpeg", caption: "TheForexEXP Dubai — Industry Meetings" },
  { src: "/images/gallery4.jpeg", caption: "Forex Expo — Sponsor Wall" },
  { src: "/images/gallery5.jpeg", caption: "Mirror Selfie — Dubai Lifestyle" },
  { src: "/images/gallery6.jpeg", caption: "Forex Expo — Platinum Sponsors" },
  { src: "/images/gallery7.jpeg", caption: "Ain Dubai — Sunset on the Water" },
  { src: "/images/gallery8.jpeg", caption: "Dubai Marina — Yacht Life" },
];

/* ─── HOOK: scroll reveal ────────────────────────────────── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ─── COMPONENTS ─────────────────────────────────────────── */

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "all 0.4s ease",
      background: scrolled ? "rgba(10,15,30,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(201,162,39,0.15)" : "none",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
          <span className="font-display gradient-gold" style={{ fontSize: "1.4rem", fontWeight: 700 }}>
            Azeem Ali
          </span>

          {/* Desktop */}
          <div style={{ display: "flex", gap: 36 }} className="hidden-mobile">
            {NAV_LINKS.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="nav-link"
                style={{ color: "rgba(240,230,211,0.8)", fontSize: "0.9rem", fontWeight: 500,
                  textDecoration: "none", transition: "color 0.3s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#c9a227")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(240,230,211,0.8)")}>
                {link}
              </a>
            ))}
          </div>

          <a href="#contact"
            style={{ background: "linear-gradient(135deg, #c9a227, #a07d15)", color: "#0a0f1e",
              padding: "8px 20px", borderRadius: 8, fontWeight: 600, fontSize: "0.85rem",
              textDecoration: "none", transition: "opacity 0.3s" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
            Hire Me
          </a>

          <button onClick={() => setOpen(!open)} style={{ display: "none", background: "none",
            border: "none", color: "#c9a227", cursor: "pointer" }} className="show-mobile">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={{ background: "rgba(10,15,30,0.98)", borderTop: "1px solid rgba(201,162,39,0.2)",
            padding: "16px 0" }}>
            {NAV_LINKS.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}
                style={{ display: "block", padding: "12px 24px", color: "rgba(240,230,211,0.8)",
                  textDecoration: "none", fontSize: "0.95rem" }}>
                {link}
              </a>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  return (
    <section id="about" style={{ minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", padding: "100px 24px 60px",
      position: "relative", overflow: "hidden" }}>

      {/* Background orbs */}
      <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400,
        background: "radial-gradient(circle, rgba(30,58,138,0.15), transparent)", borderRadius: "50%",
        filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "40%", right: "5%", width: 300, height: 300,
        background: "radial-gradient(circle, rgba(124,58,237,0.12), transparent)", borderRadius: "50%",
        filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "40%", width: 350, height: 350,
        background: "radial-gradient(circle, rgba(201,162,39,0.08), transparent)", borderRadius: "50%",
        filter: "blur(80px)", pointerEvents: "none" }} />

      {/* Profile picture */}
      <div style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.8s cubic-bezier(0.4,0,0.2,1)", marginBottom: 32 }}>
        <div className="profile-ring float-anim" style={{ width: 180, height: 180 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden",
            background: "#0a0f1e" }}>
            <Image src="/images/profile.png" alt="Azeem Ali" width={174} height={174}
              style={{ objectFit: "cover", objectPosition: "top", borderRadius: "50%" }} />
          </div>
        </div>
      </div>

      {/* Name & tagline */}
      <div style={{ textAlign: "center", opacity: loaded ? 1 : 0,
        transform: loaded ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.8s cubic-bezier(0.4,0,0.2,1) 0.2s" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
          gap: 10, marginBottom: 8 }}>
          <div className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%",
            background: "#22c55e" }} />
          <span style={{ color: "#22c55e", fontSize: "0.8rem", fontWeight: 600,
            letterSpacing: "0.15em", textTransform: "uppercase" }}>Available for opportunities</span>
        </div>

        <h1 className="font-display" style={{ fontSize: "clamp(3rem,8vw,6rem)", fontWeight: 900,
          lineHeight: 1.05, marginBottom: 12 }}>
          <span className="gradient-gold">Azeem</span>{" "}
          <span style={{ color: "#f0e6d3" }}>Ali</span>
        </h1>

        <p className="gradient-blue-purple" style={{ fontSize: "clamp(1rem,2.5vw,1.35rem)",
          fontWeight: 500, marginBottom: 16, letterSpacing: "0.02em" }}>
          Professional Forex Trader & Senior Banking Operations Expert
        </p>

        <p style={{ color: "rgba(240,230,211,0.65)", maxWidth: 560, margin: "0 auto 32px",
          fontSize: "1rem", lineHeight: 1.75, fontWeight: 300 }}>
          6+ years navigating UAE's financial landscape with Transguard Group. 
          Combining deep cash operations expertise with disciplined forex trading strategies.
        </p>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap",
          marginBottom: 40 }}>
          {[["6+","Years in UAE"],["5","Roles at Transguard"],["UAE-Wide","Operations Coverage"]].map(([num,label])=>(
            <div key={label} style={{ textAlign: "center" }}>
              <div className="font-display gradient-gold" style={{ fontSize: "2rem", fontWeight: 700 }}>
                {num}
              </div>
              <div style={{ color: "rgba(240,230,211,0.5)", fontSize: "0.8rem", fontWeight: 400 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#experience" style={{ background: "linear-gradient(135deg, #c9a227, #a07d15)",
            color: "#0a0f1e", padding: "14px 32px", borderRadius: 10, fontWeight: 700,
            fontSize: "0.95rem", textDecoration: "none", display: "flex", alignItems: "center",
            gap: 8, transition: "transform 0.3s, box-shadow 0.3s" }}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 16px 40px rgba(201,162,39,0.4)"}}
            onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}>
            View My Journey <ArrowUpRight size={16} />
          </a>
          <a href="#contact" style={{ background: "transparent", color: "#c9a227",
            padding: "14px 32px", borderRadius: 10, fontWeight: 600, fontSize: "0.95rem",
            textDecoration: "none", border: "1px solid rgba(201,162,39,0.4)",
            transition: "all 0.3s" }}
            onMouseEnter={e=>{e.currentTarget.style.background="rgba(201,162,39,0.1)";e.currentTarget.style.borderColor="#c9a227"}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.borderColor="rgba(201,162,39,0.4)"}}>
            Get In Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.5 }}>
        <span style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "#c9a227",
          textTransform: "uppercase" }}>Scroll</span>
        <ChevronDown size={18} color="#c9a227" style={{ animation: "float 1.5s ease-in-out infinite" }} />
      </div>
    </section>
  );
}

function About() {
  const { ref, visible } = useReveal();
  return (
    <section style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <div className="divider-gold" style={{ marginBottom: 80 }} />
      <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "all 0.8s cubic-bezier(0.4,0,0.2,1)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 60,
          alignItems: "center" }}>
          <div>
            <p style={{ color: "#c9a227", fontSize: "0.8rem", letterSpacing: "0.2em",
              textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>Who I Am</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700,
              lineHeight: 1.2, marginBottom: 24 }}>
              Diligent. Resourceful.{" "}
              <span className="gradient-gold">Results-Driven.</span>
            </h2>
            <p style={{ color: "rgba(240,230,211,0.7)", lineHeight: 1.85, marginBottom: 20,
              fontSize: "1rem" }}>
              I am a banking professional with over 6 years of hands-on experience in UAE's 
              cash management and financial services sector. Starting from the ground up at 
              Transguard Group, I've progressively advanced through every level of cash operations 
              — building an unmatched understanding of how UAE's financial infrastructure works.
            </p>
            <p style={{ color: "rgba(240,230,211,0.7)", lineHeight: 1.85, fontSize: "1rem" }}>
              Beyond my professional career, I am a disciplined Forex Trader, applying the 
              same analytical mindset and risk management principles from banking to the global 
              currency markets. Holding a Bachelor of Business Administration in Finance from 
              Peshawar University, I bring a strong academic foundation to every decision I make.
            </p>
            <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 16 }}>
              {[["📍","Dubai, UAE"],["🎓","BBA Finance"],["🌍","Pakistani"],["🗣️","Urdu, Pashto, English"]].map(([icon,val])=>(
                <div key={val} style={{ display: "flex", alignItems: "center", gap: 8,
                  color: "rgba(240,230,211,0.7)", fontSize: "0.9rem" }}>
                  <span>{icon}</span><span>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { icon: Briefcase, label: "Current Role", value: "Customer Service Officer", sub: "Transguard Group" },
              { icon: DollarSign, label: "Also Active In", value: "Forex Trading", sub: "Global Markets" },
              { icon: Globe, label: "Location", value: "Dubai, UAE", sub: "Since 2019" },
              { icon: Award, label: "Education", value: "BBA Finance", sub: "Peshawar University" }
            ].map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="glass-card" style={{ padding: 24, transition: "transform 0.3s" }}
                onMouseEnter={e=>(e.currentTarget.style.transform="translateY(-4px)")}
                onMouseLeave={e=>(e.currentTarget.style.transform="translateY(0)")}>
                <Icon size={20} color="#c9a227" style={{ marginBottom: 12 }} />
                <div style={{ color: "rgba(240,230,211,0.5)", fontSize: "0.7rem",
                  textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 4 }}>{label}</div>
                <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: 2 }}>{value}</div>
                <div style={{ color: "rgba(240,230,211,0.45)", fontSize: "0.8rem" }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Trading() {
  const { ref, visible } = useReveal();
  return (
    <section id="trading" style={{ padding: "100px 24px", background: "rgba(13,21,48,0.4)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s ease" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ color: "#c9a227", fontSize: "0.8rem", letterSpacing: "0.2em",
              textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>Markets & Analysis</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700,
              marginBottom: 16 }}>
              Forex <span className="gradient-gold">Trading</span>
            </h2>
            <p style={{ color: "rgba(240,230,211,0.6)", maxWidth: 560, margin: "0 auto",
              lineHeight: 1.75 }}>
              Combining the analytical discipline of banking with market expertise — trading 
              major and minor currency pairs with a focus on consistent, measured returns.
            </p>
          </div>

          {/* Hero trading banner */}
          <div style={{ background: "linear-gradient(135deg, rgba(13,21,48,0.9) 0%, rgba(30,58,138,0.3) 50%, rgba(124,58,237,0.15) 100%)",
            border: "1px solid rgba(201,162,39,0.3)", borderRadius: 20, padding: "48px 40px",
            marginBottom: 40, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -50, right: -50, width: 300, height: 300,
              background: "radial-gradient(circle, rgba(201,162,39,0.08), transparent)",
              borderRadius: "50%", filter: "blur(40px)" }} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
              gap: 40, position: "relative" }}>
              {[
                { label: "Focus Markets", value: "Major & Minor Pairs", icon: "💱" },
                { label: "Trading Style", value: "Swing & Day Trading", icon: "📊" },
                { label: "Core Edge", value: "Risk-First Mindset", icon: "🛡️" },
                { label: "Sessions", value: "London & New York", icon: "🌍" }
              ].map(({ label, value, icon }) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "2rem", marginBottom: 8 }}>{icon}</div>
                  <div className="gradient-gold font-display" style={{ fontSize: "1.1rem",
                    fontWeight: 700, marginBottom: 4 }}>{value}</div>
                  <div style={{ color: "rgba(240,230,211,0.5)", fontSize: "0.8rem",
                    textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Cards grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
            {TRADING_CARDS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="trading-card" style={{ padding: 28 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12,
                  background: "rgba(201,162,39,0.12)", display: "flex", alignItems: "center",
                  justifyContent: "center", marginBottom: 16 }}>
                  <Icon size={22} color="#c9a227" />
                </div>
                <h3 style={{ fontWeight: 600, fontSize: "1rem", marginBottom: 10 }}>{title}</h3>
                <p style={{ color: "rgba(240,230,211,0.6)", fontSize: "0.88rem", lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const { ref, visible } = useReveal();
  return (
    <section id="experience" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <div className="divider-gold" style={{ marginBottom: 80 }} />
      <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "all 0.8s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ color: "#c9a227", fontSize: "0.8rem", letterSpacing: "0.2em",
            textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>Career Progression</p>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>
            My <span className="gradient-gold">Journey</span>
          </h2>
        </div>

        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{ position: "absolute", left: 24, top: 0, bottom: 0, width: 2,
            background: "linear-gradient(180deg, #c9a227, rgba(201,162,39,0.1))" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 40, paddingLeft: 64 }}>
            {EXPERIENCE.map((exp, i) => (
              <div key={i} style={{ position: "relative" }}>
                {/* Dot */}
                <div style={{ position: "absolute", left: -52, top: 24, width: 16, height: 16,
                  borderRadius: "50%", background: exp.color, border: "3px solid #0a0f1e",
                  boxShadow: `0 0 12px ${exp.color}` }} />

                <div className="glass-card" style={{ padding: "28px 32px",
                  transition: "transform 0.3s, border-color 0.3s",
                  borderLeft: `3px solid ${exp.color}22` }}
                  onMouseEnter={e=>{e.currentTarget.style.transform="translateX(8px)";e.currentTarget.style.borderLeftColor=exp.color}}
                  onMouseLeave={e=>{e.currentTarget.style.transform="translateX(0)";e.currentTarget.style.borderLeftColor=exp.color+"22"}}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap",
                    gap: 8, marginBottom: 16, alignItems: "flex-start" }}>
                    <div>
                      <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 4,
                        color: "#f0e6d3" }}>{exp.role}</h3>
                      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                        <span style={{ color: exp.color, fontWeight: 600, fontSize: "0.9rem" }}>{exp.company}</span>
                        <span style={{ color: "rgba(240,230,211,0.4)", fontSize: "0.85rem" }}>
                          📍 {exp.location}
                        </span>
                      </div>
                    </div>
                    <span style={{ background: `${exp.color}18`, color: exp.color,
                      padding: "4px 14px", borderRadius: 100, fontSize: "0.78rem",
                      fontWeight: 600, border: `1px solid ${exp.color}40`, whiteSpace: "nowrap" }}>
                      {exp.period}
                    </span>
                  </div>
                  <ul style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {exp.achievements.map((a, j) => (
                      <li key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start",
                        color: "rgba(240,230,211,0.65)", fontSize: "0.88rem", lineHeight: 1.65 }}>
                        <span style={{ color: exp.color, marginTop: 5, flexShrink: 0 }}>▸</span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const { ref, visible } = useReveal();
  return (
    <section id="skills" style={{ padding: "100px 24px", background: "rgba(13,21,48,0.4)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="divider-gold" style={{ marginBottom: 80 }} />
        <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s ease" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ color: "#c9a227", fontSize: "0.8rem", letterSpacing: "0.2em",
              textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>Expertise</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>
              Core <span className="gradient-gold">Skills</span>
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {SKILLS.map((skill, i) => (
              <span key={skill} className="skill-badge"
                style={{ animationDelay: `${i * 50}ms` }}>{skill}</span>
            ))}
          </div>

          {/* Languages */}
          <div style={{ marginTop: 60, display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
            {[
              { lang: "Urdu", level: "Native", pct: 100, color: "#c9a227" },
              { lang: "Pashto", level: "Native", pct: 100, color: "#c9a227" },
              { lang: "English", level: "C2 — Proficient", pct: 85, color: "#7c3aed" }
            ].map(({ lang, level, pct, color }) => (
              <div key={lang} className="glass-card" style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <span style={{ fontWeight: 600 }}>{lang}</span>
                  <span style={{ color: "rgba(240,230,211,0.5)", fontSize: "0.85rem" }}>{level}</span>
                </div>
                <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: color,
                    borderRadius: 2, transition: "width 1s ease" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const { ref, visible } = useReveal();
  return (
    <section id="gallery" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <div className="divider-gold" style={{ marginBottom: 80 }} />
      <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "all 0.8s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{ color: "#c9a227", fontSize: "0.8rem", letterSpacing: "0.2em",
            textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>Life in the UAE</p>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>
            My UAE <span className="gradient-gold">Journey</span>
          </h2>
          <p style={{ color: "rgba(240,230,211,0.5)", marginTop: 12, maxWidth: 480, margin: "16px auto 0" }}>
            From Forex Expo appearances to yachting at Dubai Marina — a glimpse into life 
            at the crossroads of finance and ambition.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div style={{ display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
          {GALLERY_IMAGES.map(({ src, caption }, i) => (
            <div key={src} className="gallery-item"
              style={{ height: i % 3 === 0 ? 380 : 300,
                border: "1px solid rgba(201,162,39,0.15)",
                transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
                transform: "translateY(0)" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(201,162,39,0.5)";e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 20px 40px rgba(0,0,0,0.5)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(201,162,39,0.15)";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}>
              <Image src={src} alt={caption} fill style={{ objectFit: "cover" }} />
              <div className="gallery-overlay" />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
                padding: "20px 16px", opacity: 0, transition: "opacity 0.4s ease",
                color: "#f0e6d3", fontSize: "0.85rem", fontWeight: 500 }}
                onMouseEnter={e=>(e.currentTarget.style.opacity="1")}
                className="caption-text">
                {caption}
              </div>
            </div>
          ))}
        </div>
        <style>{`.gallery-item:hover .caption-text { opacity: 1 !important; }`}</style>
      </div>
    </section>
  );
}

function Contact() {
  const { ref, visible } = useReveal();
  return (
    <section id="contact" style={{ padding: "100px 24px",
      background: "linear-gradient(180deg, rgba(13,21,48,0.6), rgba(10,15,30,0.9))" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div className="divider-gold" style={{ marginBottom: 80 }} />
        <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s ease" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ color: "#c9a227", fontSize: "0.8rem", letterSpacing: "0.2em",
              textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>Get In Touch</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700,
              marginBottom: 16 }}>
              Let's <span className="gradient-gold">Connect</span>
            </h2>
            <p style={{ color: "rgba(240,230,211,0.6)", lineHeight: 1.75 }}>
              Whether you're looking for a dedicated banking professional, a forex trading 
              discussion, or a potential collaboration — I'm just a message away.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
            gap: 20, marginBottom: 48 }}>
            {[
              { icon: Mail, label: "Email", value: "azeemali00121@gmail.com",
                href: "mailto:azeemali00121@gmail.com" },
              { icon: Phone, label: "Phone / WhatsApp", value: "+971 56 812 4018",
                href: "tel:+971568124018" },
              { icon: ExternalLink, label: "LinkedIn", value: "Azeem Ali",
                href: "https://www.linkedin.com/in/azeem-ali-138b59202" },
              { icon: MapPin, label: "Location", value: "Dubai, UAE", href: null }
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="glass-card" style={{ padding: 28, textAlign: "center",
                transition: "transform 0.3s, border-color 0.3s" }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-6px)";e.currentTarget.style.borderColor="rgba(201,162,39,0.5)"}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.borderColor="rgba(201,162,39,0.2)"}}>
                <div style={{ width: 52, height: 52, borderRadius: "50%",
                  background: "rgba(201,162,39,0.12)", display: "flex", alignItems: "center",
                  justifyContent: "center", margin: "0 auto 16px" }}>
                  <Icon size={22} color="#c9a227" />
                </div>
                <div style={{ color: "rgba(240,230,211,0.45)", fontSize: "0.75rem",
                  textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8 }}>{label}</div>
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    style={{ color: "#c9a227", fontWeight: 600, fontSize: "0.9rem",
                      textDecoration: "none", wordBreak: "break-word" }}>{value}</a>
                ) : (
                  <span style={{ color: "#f0e6d3", fontWeight: 600, fontSize: "0.9rem" }}>{value}</span>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center" }}>
            <a href="mailto:azeemali00121@gmail.com"
              style={{ display: "inline-flex", alignItems: "center", gap: 10,
                background: "linear-gradient(135deg, #c9a227, #a07d15)", color: "#0a0f1e",
                padding: "16px 40px", borderRadius: 12, fontWeight: 700, fontSize: "1rem",
                textDecoration: "none", transition: "transform 0.3s, box-shadow 0.3s" }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 20px 40px rgba(201,162,39,0.4)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}>
              <Mail size={18} /> Send Me a Message
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", marginTop: 80, paddingTop: 32,
        borderTop: "1px solid rgba(201,162,39,0.1)" }}>
        <p className="gradient-gold font-display" style={{ fontSize: "1.2rem", fontWeight: 700,
          marginBottom: 8 }}>Azeem Ali</p>
        <p style={{ color: "rgba(240,230,211,0.35)", fontSize: "0.8rem" }}>
          © {new Date().getFullYear()} · Professional Forex Trader & Banking Expert · Dubai, UAE
        </p>
      </div>
    </section>
  );
}

/* ─── PAGE ───────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Trading />
        <Experience />
        <Skills />
        <Gallery />
        <Contact />
      </main>
    </>
  );
}
