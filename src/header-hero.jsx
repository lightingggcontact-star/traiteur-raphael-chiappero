// Header (sticky) + Hero
const { useEffect: useEffectHH, useState: useStateHH } = React;

function Header({ onContact }) {
  const [scrolled, setScrolled] = useStateHH(false);
  const [open, setOpen] = useStateHH(false);
  useEffectHH(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tone = scrolled ? "ivory" : "marine";
  const bg = scrolled ? "bg-marine" : "bg-ivory/85 backdrop-blur";
  const border = scrolled ? "border-marineDeep" : "border-marine/10";
  const linkColor = scrolled ? "text-ivory/85 hover:text-gold" : "text-marine/80 hover:text-gold";

  const navItems = [
    { label: "Maison", href: "#about" },
    { label: "Prestations", href: "#services" },
    { label: "Boutique", href: "#locations" },
    { label: "Instagram", href: "#instagram" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 ${bg} border-b ${border} transition-colors duration-500`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div
          className="flex items-center justify-between transition-all duration-500"
          style={{ height: scrolled ? 64 : 84 }}
        >
          <Wordmark tone={tone} compact={scrolled} />

          <nav className="hidden lg:flex items-center gap-9">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`eyebrow transition-colors ${linkColor} cta-cursor`}
                style={{ letterSpacing: "0.22em" }}
              >
                {n.label}
              </a>
            ))}
            <button
              onClick={onContact}
              className={`cta-cursor transition-all eyebrow ${
                scrolled
                  ? "border border-ivory/70 text-ivory hover:bg-gold hover:border-gold hover:text-marine"
                  : "border border-marine text-marine hover:bg-marine hover:text-ivory"
              }`}
              style={{ padding: "10px 18px", letterSpacing: "0.18em" }}
            >
              Contact
            </button>
          </nav>

          <button
            className={`lg:hidden ${scrolled ? "text-ivory" : "text-marine"}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <Icon.X /> : <Icon.Menu />}
          </button>
        </div>
      </div>
      {/* Mobile drawer */}
      {open && (
        <div className={`lg:hidden border-t ${border} ${bg}`}>
          <div className="px-6 py-5 flex flex-col gap-4">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`eyebrow ${linkColor}`}
                style={{ letterSpacing: "0.22em" }}
              >
                {n.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onContact();
              }}
              className={`self-start cta-cursor eyebrow ${
                scrolled
                  ? "border border-ivory/70 text-ivory"
                  : "border border-marine text-marine"
              }`}
              style={{ padding: "10px 18px", letterSpacing: "0.18em" }}
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

const HERO_BUBBLES = [
  { src: "assets/bulle1.jpg", label: "Pâté en croûte", style: { top: "12%", left: "4%", width: 168 }, delay: 200 },
  { src: "assets/bulle2.jpg", label: "Planches & amuse-bouches", style: { top: "58%", left: "7%", width: 148 }, delay: 320 },
  { src: "assets/bulle3.jpg", label: "Mini burgers", style: { top: "20%", right: "5%", width: 176 }, delay: 260 },
  { src: "assets/bulle4.jpg", label: "Œuf bonbon", style: { top: "62%", right: "8%", width: 144 }, delay: 380 },
  { src: "assets/Bulle5.jpg", label: "Tartines de saison", style: { top: "76%", right: "26%", width: 124 }, delay: 460 },
];

function HeroBubble({ src, label, style, delay }) {
  return (
    <FadeIn delay={delay} className="absolute pointer-events-none" style={style}>
      <div className="relative" style={{ width: style.width, height: style.width }}>
        <div className="absolute inset-0 rounded-full overflow-hidden border-2 border-gold/70 shadow-2xl" style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.45)" }}>
          <img src={src} alt={label} className="w-full h-full object-cover" />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-7 whitespace-nowrap eyebrow text-ivory/90" style={{ letterSpacing: "0.22em", fontSize: 10 }}>
          {label}
        </div>
      </div>
    </FadeIn>
  );
}

function Hero({ onContact }) {
  return (
    <section id="top" className="relative w-full overflow-hidden" style={{ minHeight: "100vh" }}>
      {/* Mobile : photo de Raphaël en fond */}
      <div className="absolute inset-0 lg:hidden overflow-hidden">
        <img src="assets/photo de lui.jpg" alt="Raphaël Chiappero" className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(15,25,60,0.55) 0%, rgba(15,25,60,0.85) 100%)" }} />
      </div>

      {/* Desktop : fond marine + bulles */}
      <div className="absolute inset-0 hidden lg:block placeholder-dark">
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at 50% 45%, rgba(40,60,120,0.55), rgba(15,25,60,0.96) 75%)"
        }} />
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 18px)"
        }} />
        {HERO_BUBBLES.map((b) => (
          <HeroBubble key={b.src} {...b} />
        ))}
      </div>

      {/* Marine overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(26,42,94,0.15) 0%, rgba(26,42,94,0.35) 100%)" }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 text-ivory" style={{ minHeight: "100vh", paddingTop: 120, paddingBottom: 80 }}>
        <FadeIn>
          <div className="text-gold eyebrow flex items-center gap-3 justify-center mb-8" style={{ letterSpacing: "0.32em" }}>
            <span className="inline-block w-10 gold-rule"></span>
            <span>Aix-en-Provence · Depuis 2019</span>
            <span className="inline-block w-10 gold-rule"></span>
          </div>
        </FadeIn>

        <FadeIn delay={120}>
          <h1
            className="font-serif text-ivory mx-auto"
            style={{
              fontSize: "clamp(44px, 7.5vw, 108px)",
              fontWeight: 500,
              lineHeight: 1.02,
              letterSpacing: "0.005em",
              maxWidth: "16ch",
              textWrap: "balance",
            }}
          >
            L’art de la <em className="text-gold not-italic font-serif" style={{ fontStyle: "italic", fontWeight: 500 }}>charcuterie</em>
            <br />d’exception
          </h1>
        </FadeIn>

        <FadeIn delay={260}>
          <p className="mt-8 text-ivory/85 max-w-xl mx-auto" style={{ fontSize: "16px", lineHeight: 1.7 }}>
            Traiteur · Épicerie fine · Cuisine charcutière
          </p>
        </FadeIn>

        <FadeIn delay={380} className="mt-12">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a href="#services" className="cta-cursor btn-outline-ivory">
              Découvrir les prestations
            </a>
            <button onClick={onContact} className="cta-cursor btn-solid-marine" style={{ background: "#c9a961", color: "#1a2a5e", borderColor: "#c9a961" }}>
              Demander un devis
            </button>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}

function SignatureTag() {
  const ITEMS = 8;
  const item = (key) => (
    <div key={key} className="flex items-center gap-5 flex-shrink-0 pr-10">
      <span className="text-gold"><Icon.Medal /></span>
      <span className="eyebrow text-ivory" style={{ letterSpacing: "0.28em", fontSize: "clamp(11px, 1.6vw, 14px)" }}>
        Les meilleurs pâtés en croûte de la région
      </span>
      <span className="text-gold"><Icon.Diamond /></span>
    </div>
  );
  return (
    <section className="bg-marine border-y border-gold/30 overflow-hidden">
      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
      <div className="flex py-4 lg:py-5 whitespace-nowrap" style={{ width: "max-content", animation: "marqueeScroll 38s linear infinite" }}>
        {/* Doublé pour une boucle parfaitement continue */}
        {Array.from({ length: ITEMS }).map((_, i) => item(`a-${i}`))}
        {Array.from({ length: ITEMS }).map((_, i) => item(`b-${i}`))}
      </div>
    </section>
  );
}

function HeroFollowImage() {
  return (
    <section className="relative w-full bg-marineDeep overflow-hidden">
      <div className="relative w-full" style={{ maxHeight: "70vh" }}>
        <img
          src="assets/2eme-image.jpg"
          alt="Raphaël Chiappero tranchant un pâté en croûte"
          className="w-full h-auto block object-cover"
          style={{ maxHeight: "70vh", objectPosition: "center 30%" }}
        />
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "linear-gradient(180deg, rgba(15,25,60,0.05) 0%, rgba(15,25,60,0.35) 100%)"
        }} />
        <div className="absolute bottom-6 lg:bottom-10 left-6 lg:left-12 right-6 lg:right-12 flex justify-between items-end gap-6">
          <div className="text-ivory">
            <div className="text-gold eyebrow mb-2" style={{ letterSpacing: "0.28em", fontSize: 10.5 }}>
              Atelier · Aix-en-Provence
            </div>
            <div className="font-serif" style={{ fontSize: "clamp(20px, 3vw, 32px)", lineHeight: 1.15, fontWeight: 500 }}>
              Une charcuterie tranchée minute, dressée devant vous.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Header, Hero, SignatureTag, HeroFollowImage });
