import { useState, useEffect } from "react";

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 6,
  duration: 6 + Math.random() * 8,
  size: 2 + Math.random() * 3,
  opacity: 0.15 + Math.random() * 0.35,
}));

export default function LandingPage() {
  const [adminHover, setAdminHover] = useState(false);
  const [franchiseHover, setFranchiseHover] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse 120% 80% at 50% 0%, #0a1628 0%, #050b14 55%, #000408 100%)",
        fontFamily: "'Bebas Neue', 'Impact', 'Arial Black', sans-serif",
      }}
    >
      {/* ── Google Fonts ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

        @keyframes floatUp {
          0%   { transform: translateY(0) scale(1);   opacity: var(--op); }
          50%  { transform: translateY(-40px) scale(1.1); opacity: calc(var(--op) * 1.4); }
          100% { transform: translateY(-90px) scale(0.8); opacity: 0; }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(250,192,0,0.4); }
          70%  { transform: scale(1);    box-shadow: 0 0 0 18px rgba(250,192,0,0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(250,192,0,0); }
        }
        @keyframes scanline {
          0%   { background-position: 0 0; }
          100% { background-position: 0 100px; }
        }
        @keyframes titleReveal {
          0%   { opacity: 0; letter-spacing: 0.5em; filter: blur(12px); }
          100% { opacity: 1; letter-spacing: 0.06em; filter: blur(0); }
        }
        @keyframes fadeSlideUp {
          0%   { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0%   { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
        @keyframes gridPulse {
          0%, 100% { opacity: 0.04; }
          50%       { opacity: 0.09; }
        }

        .title-glow {
          background: linear-gradient(135deg, #fac000 0%, #ffe566 30%, #00b4ff 60%, #fac000 100%);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite, titleReveal 1.1s cubic-bezier(.16,1,.3,1) both;
          animation-delay: 0s, 0.1s;
          filter: drop-shadow(0 0 28px rgba(250,192,0,0.55));
        }
        .tagline-reveal {
          animation: fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.65s both;
        }
        .btn-reveal {
          animation: fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.9s both;
        }
        .badge-reveal {
          animation: fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 1.1s both;
        }

        .btn-admin {
          background: linear-gradient(135deg, #fac000 0%, #f59e0b 50%, #fac000 100%);
          background-size: 200% 200%;
          transition: transform 0.22s cubic-bezier(.34,1.56,.64,1),
                      box-shadow 0.22s ease,
                      background-position 0.4s ease;
          box-shadow: 0 4px 24px rgba(250,192,0,0.25), inset 0 1px 0 rgba(255,255,255,0.2);
        }
        .btn-admin:hover {
          transform: scale(1.07) translateY(-3px);
          box-shadow: 0 8px 40px rgba(250,192,0,0.65), 0 0 60px rgba(250,192,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3);
          background-position: right center;
        }

        .btn-franchise {
          background: transparent;
          border: 2px solid rgba(0,180,255,0.6);
          transition: transform 0.22s cubic-bezier(.34,1.56,.64,1),
                      box-shadow 0.22s ease,
                      background 0.3s ease,
                      border-color 0.3s ease;
          box-shadow: 0 4px 24px rgba(0,180,255,0.15), inset 0 0 0 0 rgba(0,180,255,0.0);
        }
        .btn-franchise:hover {
          transform: scale(1.07) translateY(-3px);
          background: rgba(0,180,255,0.12);
          border-color: rgba(0,180,255,1);
          box-shadow: 0 8px 40px rgba(0,180,255,0.55), 0 0 60px rgba(0,180,255,0.2), inset 0 0 20px rgba(0,180,255,0.08);
        }

        .dot-pulse {
          animation: pulse-ring 1.8s cubic-bezier(.455,.03,.515,.955) infinite;
          border-radius: 50%;
        }
        .grid-overlay {
          background-image:
            linear-gradient(rgba(0,180,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,180,255,1) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: gridPulse 5s ease-in-out infinite;
        }
      `}</style>

      {/* ── Animated grid overlay ── */}
      <div
        className="grid-overlay absolute inset-0 pointer-events-none"
        style={{ maskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 0%, transparent 80%)" }}
      />

      {/* ── Floating particles ── */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.left}%`,
            bottom: "-8px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            "--op": p.opacity,
            background:
              p.id % 3 === 0
                ? `rgba(250,192,0,${p.opacity})`
                : `rgba(0,180,255,${p.opacity})`,
            animation: `floatUp ${p.duration}s ${p.delay}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* ── Top accent bar ── */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #fac000 30%, #00b4ff 70%, transparent)" }}
      />

      {/* ── Center stage ── */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center max-w-2xl mx-auto">

        {/* Cricket icon / trophy badge */}
        <div
          className="badge-reveal flex items-center justify-center w-16 h-16 rounded-full mb-2"
          style={{
            background: "linear-gradient(135deg, rgba(250,192,0,0.15), rgba(0,180,255,0.1))",
            border: "1px solid rgba(250,192,0,0.4)",
            boxShadow: "0 0 32px rgba(250,192,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="12" stroke="#fac000" strokeWidth="1.5" strokeDasharray="4 2" />
            <path d="M10 22L22 10" stroke="#00b4ff" strokeWidth="2" strokeLinecap="round"/>
            <path d="M14 10L22 18" stroke="#fac000" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="10" cy="22" r="2.5" fill="#fac000" />
          </svg>
        </div>

        {/* ── Main title ── */}
        <h1
          className="title-glow leading-none select-none"
          style={{
            fontSize: "clamp(3rem, 11vw, 7rem)",
            letterSpacing: "0.06em",
            lineHeight: 0.9,
          }}
        >
          CRICKET
          <br />
          AUCTION
          <br />
          ARENA
        </h1>

        {/* ── Tagline ── */}
        <p
          className="tagline-reveal text-gray-300 tracking-widest uppercase"
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: "clamp(0.8rem, 2.5vw, 1.1rem)",
            fontWeight: 600,
            letterSpacing: "0.3em",
            color: "rgba(200,220,255,0.7)",
          }}
        >
          Where strategy meets bidding
        </p>

        {/* ── Divider ── */}
        <div className="tagline-reveal flex items-center gap-3 w-48">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(250,192,0,0.5))" }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#fac000", boxShadow: "0 0 8px #fac000" }} />
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(250,192,0,0.5), transparent)" }} />
        </div>

        {/* ── Buttons ── */}
        <div className="btn-reveal flex flex-col sm:flex-row gap-4 w-full max-w-sm mt-2">
          <button
            className="btn-admin flex-1 py-4 px-8 rounded-xl text-gray-900 font-black tracking-widest uppercase text-sm cursor-pointer"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.18em" }}
            onMouseEnter={() => setAdminHover(true)}
            onMouseLeave={() => setAdminHover(false)}
          >
            🔐 Admin Login
          </button>

          <button
            className="btn-franchise flex-1 py-4 px-8 rounded-xl font-black tracking-widest uppercase text-sm cursor-pointer"
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: "0.9rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: franchiseHover ? "#fff" : "rgba(0,180,255,0.9)",
            }}
            onMouseEnter={() => setFranchiseHover(true)}
            onMouseLeave={() => setFranchiseHover(false)}
          >
            🏏 Franchise Login
          </button>
        </div>

        {/* ── Live badge ── */}
        <div
          className="badge-reveal flex items-center gap-4 mt-4"
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.25em",
            color: "rgba(140,160,200,0.6)",
          }}
        >
          <span className="flex items-center gap-1.5">
            <span
              className="dot-pulse inline-block w-1.5 h-1.5"
              style={{ background: "#22c55e", boxShadow: "0 0 6px #22c55e" }}
            />
            LIVE
          </span>
          <span style={{ color: "rgba(100,120,160,0.4)" }}>•</span>
          <span>COMPETITIVE</span>
          <span style={{ color: "rgba(100,120,160,0.4)" }}>•</span>
          <span>REAL-TIME</span>
        </div>
      </div>

      {/* ── Bottom accent bar ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #00b4ff 30%, #fac000 70%, transparent)" }}
      />

      {/* ── Corner decorations ── */}
      {[
        { pos: "top-4 left-4", rot: "0deg" },
        { pos: "top-4 right-4", rot: "90deg" },
        { pos: "bottom-4 right-4", rot: "180deg" },
        { pos: "bottom-4 left-4", rot: "270deg" },
      ].map(({ pos, rot }, i) => (
        <div key={i} className={`absolute ${pos} w-6 h-6 pointer-events-none`} style={{ transform: `rotate(${rot})`, opacity: 0.4 }}>
          <div className="absolute top-0 left-0 w-full h-px" style={{ background: "#fac000" }} />
          <div className="absolute top-0 left-0 h-full w-px" style={{ background: "#fac000" }} />
        </div>
      ))}
    </div>
  );
}
