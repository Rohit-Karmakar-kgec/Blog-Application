import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function HeroSection({ scrollDown }) {
  const navigateTo = useNavigate()

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

        .hero-tag   { animation: textIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s both; }
        .hero-h1    { animation: textIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.22s both; }
        .hero-sub   { animation: textIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.36s both; }
        .hero-btns  { animation: textIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.5s both; }

        @keyframes textIn {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .btn-glow { transition: all 0.3s ease; }
        .btn-glow:hover {
          box-shadow: 0 0 40px rgba(251,191,36,0.45) !important;
          transform: translateY(-2px);
        }
        .btn-outline-hero {
          transition: all 0.3s ease;
          border: 1px solid rgba(255,255,255,0.18);
          color: rgba(255,255,255,0.7);
        }
        .btn-outline-hero:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.4);
          color: #fff;
          transform: translateY(-2px);
        }
      `}</style>

      <section
        className="relative w-full min-h-screen flex items-center overflow-hidden"
        style={{
          background: "linear-gradient(155deg, #060d1f 0%, #0c1d3a 28%, #0b2318 58%, #1c1105 100%)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Ambient glow blobs */}
        <div className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
          style={{ background: "radial-gradient(circle at 70% 20%, rgba(251,191,36,0.07) 0%, transparent 65%)" }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] pointer-events-none"
          style={{ background: "radial-gradient(circle at 30% 80%, rgba(56,189,248,0.05) 0%, transparent 65%)" }} />
        <div className="absolute top-[45%] left-[58%] w-[400px] h-[400px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(134,239,172,0.04) 0%, transparent 65%)" }} />

        {/* Dot grid */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            opacity: 0.35,
          }}
        />

        {/* Content */}
        <div className="relative z-10 w-full px-10 md:px-20 lg:px-28 py-32">
          <div className="max-w-[800px]">

            {/* Tag */}
            <div className="hero-tag mb-5">
              <span
                className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] uppercase px-3.5 py-1.5 rounded-full"
                style={{
                  background: "rgba(251,191,36,0.1)",
                  border: "1px solid rgba(251,191,36,0.22)",
                  color: "#fbbf24",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Est. 2024 · Inkwell
              </span>
            </div>

            {/* Heading */}
            <h1
              className="hero-h1 font-black text-white mb-6"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
              }}
            >
              The Art of Writing Things That Last
            </h1>

            {/* Subtext */}
            <p
              className="hero-sub mb-10"
              style={{
                color: "rgba(255,255,255,0.45)",
                fontSize: "1.05rem",
                fontWeight: 300,
                lineHeight: 1.85,
                maxWidth: "480px",
              }}
            >
              Words outlive their writers. Great stories don't just inform —
              they transform. Find your next obsession here.
            </p>

            {/* Buttons */}
            <div className="hero-btns flex items-center gap-4 flex-wrap">
              <button
                className="btn-glow text-sm font-semibold px-7 py-3.5 rounded-full"
                style={{
                  background: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)",
                  color: "#0a0f1e",
                  boxShadow: "0 0 24px rgba(251,191,36,0.2)",
                }}
                onClick={scrollDown}
              >
                Start Reading →
              </button>
              {/* <Link to={'/create'}> */}
              <button className="btn-outline-hero text-sm font-medium px-7 py-3.5 rounded-full"
              onClick={()=>{navigateTo('create')}}
              >
                Start Writing
              </button>
              {/* </Link> */}
            </div>

          </div>
        </div>

      </section>
    </>
  );
}