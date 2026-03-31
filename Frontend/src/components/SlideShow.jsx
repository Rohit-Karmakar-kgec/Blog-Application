import { useState, useEffect } from "react";

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1600&q=80",
    category: "Essay",
    heading: "The Art of Writing Things That Last",
    sub: "Words outlive their writers. Make yours count.",
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
    category: "Travel",
    heading: "Every Road is a Story Waiting to Be Told",
    sub: "The world is the greatest library ever assembled.",
  },
  {
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=1600&q=80",
    category: "Culture",
    heading: "Between the Pages Lives Another World",
    sub: "Literature is the quiet revolution of the human mind.",
  },
  {
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1600&q=80",
    category: "Perspective",
    heading: "Silence Has More to Say Than You Think",
    sub: "The best ideas arrive in the stillest moments.",
  },
  {
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&q=80",
    category: "Nature",
    heading: "Nature Writes in a Language We've Forgotten",
    sub: "Step outside. Read the oldest story on earth.",
  },
];

export default function SlideShow() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animating, setAnimating] = useState(false);

  const goTo = (index) => {
    if (animating || index === current) return;
    setPrev(current);
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => {
      setPrev(null);
      setAnimating(false);
    }, 900);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const next = (current + 1) % SLIDES.length;
      goTo(next);
    }, 3000);
    return () => clearInterval(timer);
  }, [current, animating]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500&display=swap');

        .hero-slide-enter {
          animation: heroEnter 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .hero-slide-exit {
          animation: heroExit 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes heroEnter {
          from { opacity: 0; transform: scale(1.04); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes heroExit {
          from { opacity: 1; transform: scale(1); }
          to   { opacity: 0; transform: scale(0.97); }
        }

        .text-enter {
          animation: textEnter 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
        }
        @keyframes textEnter {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .text-enter-delay {
          animation: textEnter 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.35s both;
        }
        .text-enter-delay-2 {
          animation: textEnter 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.48s both;
        }

        .progress-bar {
          animation: progress 3s linear forwards;
        }
        @keyframes progress {
          from { width: 0%; }
          to   { width: 100%; }
        }

        .dot-pip {
          transition: all 0.3s ease;
        }
      `}</style>

      <section className="relative w-full h-screen min-h-[560px] max-h-[900px] overflow-hidden bg-black">

        {/* Slides */}
        {SLIDES.map((slide, i) => {
          const isActive = i === current;
          const isPrev = i === prev;
          if (!isActive && !isPrev) return null;

          return (
            <div
              key={i}
              className={`absolute inset-0 ${isActive ? "hero-slide-enter z-10" : "hero-slide-exit z-0"}`}
            >
              {/* Image */}
              <img
                src={slide.image}
                alt={slide.heading}
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.38) saturate(0.85)" }}
              />
            </div>
          );
        })}

        {/* Grain overlay */}
        <div
          className="absolute inset-0 z-20 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px",
          }}
        />

        {/* Gradient — bottom fade */}
        <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-black/70 via-transparent to-black/20" />

        {/* Content */}
        <div className="absolute inset-0 z-30 flex flex-col justify-end pb-20 px-10 md:px-20 max-w-5xl">
          <div key={current}>
            {/* Category pill */}
            <span
              className="text-enter inline-block mb-5 text-xs font-medium tracking-[0.25em] uppercase px-3 py-1.5 rounded-full border border-white/20 text-white/70"
              style={{ fontFamily: "'DM Sans', sans-serif", backdropFilter: "blur(4px)", background: "rgba(255,255,255,0.07)" }}
            >
              {SLIDES[current].category}
            </span>

            {/* Heading */}
            <h1
              className="text-enter-delay text-white font-black leading-[1.05] mb-5"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                textShadow: "0 2px 40px rgba(0,0,0,0.5)",
              }}
            >
              {SLIDES[current].heading}
            </h1>

            {/* Subtext */}
            <p
              className="text-enter-delay-2 text-white/60 text-base md:text-lg mb-10 max-w-xl"
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, lineHeight: 1.7 }}
            >
              {SLIDES[current].sub}
            </p>

            {/* CTA */}
            <div className="text-enter-delay-2 flex items-center gap-4">
              <button
                className="text-sm font-medium px-6 py-3 rounded-full bg-white text-black hover:bg-amber-400 transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Start Reading →
              </button>
              <button
                className="text-sm font-medium px-6 py-3 rounded-full border border-white/25 text-white/80 hover:border-white/50 hover:text-white transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Explore All Posts
              </button>
            </div>
          </div>
        </div>

        {/* Slide counter + dots — bottom right */}
        <div className="absolute bottom-8 right-10 md:right-20 z-30 flex flex-col items-end gap-4">

          {/* Counter */}
          <span
            className="text-white/30 text-xs tabular-nums"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {String(current + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
          </span>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`dot-pip rounded-full ${
                  i === current
                    ? "w-6 h-1.5 bg-amber-400"
                    : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 z-30 h-[2px] bg-white/10">
          <div
            key={current}
            className="progress-bar h-full bg-amber-400"
          />
        </div>

      </section>
    </>
  );
}