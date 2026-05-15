// Shared utilities: FadeIn, Logo, inline icons, placeholders
const { useEffect, useRef, useState, useCallback, useMemo } = React;

// --- Fade-up on scroll (replaces framer-motion for the subtle fades) ---
function FadeIn({ children, delay = 0, as: Tag = "div", className = "", ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => el.classList.add("is-in"), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <Tag ref={ref} className={`fade-up ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// --- Logo wordmark (CSS-only, no SVG) ---
function Wordmark({ tone = "marine", compact = false }) {
  const color = tone === "marine" ? "text-marine" : "text-ivory";
  return (
    <a href="#top" className={`inline-flex items-baseline gap-3 ${color} cta-cursor`}>
      <span
        className="wordmark"
        style={{ fontSize: compact ? "15px" : "17px", lineHeight: 1 }}
      >
        RAPHAËL CHIAPPERO
      </span>
      <span
        className="hidden md:inline eyebrow"
        style={{ opacity: 0.55, fontSize: "9.5px", letterSpacing: "0.32em" }}
      >
        · AIX
      </span>
    </a>
  );
}

// --- Inline icons (lucide-style strokes) ---
const Icon = {
  Menu: (p) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  X: (p) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  Heart: (p) => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20.8 8.6c0 4.8-8.8 10.4-8.8 10.4S3.2 13.4 3.2 8.6a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8z" />
    </svg>
  ),
  Cake: (p) => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 20h16M5 20v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6" />
      <path d="M9 12V8M12 12V8M15 12V8" />
      <path d="M9 5.5c0-.8.6-1.5 1.2-2.2.4-.5.4-1.3 0-1.8M14.8 5.5c0-.8-.6-1.5-1.2-2.2-.4-.5-.4-1.3 0-1.8" />
    </svg>
  ),
  Briefcase: (p) => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="7" width="18" height="13" rx="1.5" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  ),
  Instagram: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="3" width="18" height="18" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  Facebook: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M15 8h-2a1 1 0 0 0-1 1v3h3l-.5 3H12v6h-3v-6H7v-3h2V9.5A3.5 3.5 0 0 1 12.5 6H15v2z" />
    </svg>
  ),
  Mail: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
  Phone: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 4h3l2 5-2 1a12 12 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  ),
  Pin: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  ArrowRight: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  Play: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="none" {...p}>
      <path d="M8 5v14l11-7z" />
    </svg>
  ),
  Diamond: (p) => (
    <svg viewBox="0 0 10 10" width="8" height="8" fill="currentColor" {...p}>
      <rect x="5" y="0" width="5" height="5" transform="rotate(45 5 5)" />
    </svg>
  ),
  Medal: (p) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M8 3l4 6 4-6" />
      <circle cx="12" cy="15" r="6" />
      <path d="M9.5 14l2 2 3-3.5" />
    </svg>
  ),
};

// --- Placeholder image block ---
function Placeholder({ ratio = "4/5", label = "", tone = "light", className = "" }) {
  const cls = tone === "dark" ? "placeholder-dark" : "placeholder-bg";
  return (
    <div
      className={`${cls} ${className} relative w-full overflow-hidden`}
      style={{ aspectRatio: ratio }}
    >
      <div className="absolute inset-0 flex items-end justify-start p-3">
        <span
          className="placeholder-label"
          style={tone === "dark" ? { color: "rgba(250,248,243,0.55)" } : undefined}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

// Thin gold separator with optional centered diamond mark
function GoldRule({ withMark = false, className = "" }) {
  if (!withMark) return <div className={`gold-rule ${className}`}></div>;
  return (
    <div className={`flex items-center gap-4 text-gold ${className}`}>
      <div className="flex-1 gold-rule"></div>
      <Icon.Diamond />
      <div className="flex-1 gold-rule"></div>
    </div>
  );
}

// Section eyebrow + title block
function SectionHead({ eyebrow, title, kicker, align = "center" }) {
  const a = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <FadeIn className={`flex flex-col ${a} max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
      {eyebrow && (
        <div className="text-gold eyebrow mb-5 flex items-center gap-3">
          <span className="inline-block w-8 gold-rule"></span>
          <span>{eyebrow}</span>
          <span className="inline-block w-8 gold-rule"></span>
        </div>
      )}
      <h2 className="font-serif text-marine" style={{ fontSize: "clamp(34px, 4.4vw, 56px)", fontWeight: 500, lineHeight: 1.06, letterSpacing: "0.01em" }}>
        {title}
      </h2>
      {kicker && (
        <p className="mt-5 text-marine/70 max-w-xl" style={{ fontSize: "15px", lineHeight: 1.7 }}>
          {kicker}
        </p>
      )}
    </FadeIn>
  );
}

Object.assign(window, { FadeIn, Wordmark, Icon, Placeholder, GoldRule, SectionHead });
