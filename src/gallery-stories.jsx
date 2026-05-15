// Gallery + Stories (with video modal)
const { useState: useStateGS, useEffect: useEffectGS, useRef: useRefGS } = React;

function Gallery() {
  const tiles = [
    { src: "assets/nourriture1.jpg", caption: "Filet en croûte, sauce au madère", ratio: "3/4", span: "md:col-span-4 md:row-span-2" },
    { src: "assets/bulle1.jpg", caption: "Pâté en croûte signature", ratio: "4/3", span: "md:col-span-4" },
    { src: "assets/2eme-image.jpg", caption: "Service en extérieur", ratio: "4/3", span: "md:col-span-4" },
    { src: "assets/nourriture2.jpg", caption: "Filet de saumon, risotto aux herbes", ratio: "4/3", span: "md:col-span-4" },
    { src: "assets/nourriture3.jpg", caption: "Volaille farcie aux morilles", ratio: "4/3", span: "md:col-span-4" },
    { src: "assets/bulle2.jpg", caption: "Planches & amuse-bouches", ratio: "4/3", span: "md:col-span-4" },
    { src: "assets/bulle3.jpg", caption: "Mini burgers au chou rouge", ratio: "4/3", span: "md:col-span-4" },
    { src: "assets/Bulle5.jpg", caption: "Tartines avocat & tomate", ratio: "4/3", span: "md:col-span-4" },
  ];

  return (
    <section id="gallery" className="relative bg-ivory py-28 lg:py-36">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="Galerie"
          title={<>Une <em className="italic font-serif text-gold" style={{ fontWeight: 500 }}>cuisine</em>, en images</>}
        />

        {/* Mobile : slider horizontal */}
        <FadeIn className="mt-12 md:hidden">
          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-6 px-6">
            {tiles.map((t, i) => (
              <div
                key={i}
                className="snap-start flex-shrink-0 relative overflow-hidden"
                style={{ width: "78vw", aspectRatio: "4/5" }}
              >
                <img src={t.src} alt={t.caption} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 55%, rgba(15,25,60,0.78) 100%)" }} />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="eyebrow text-gold" style={{ letterSpacing: "0.22em", fontSize: 10 }}>{t.caption}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-center gap-2 text-marine/40 eyebrow" style={{ letterSpacing: "0.22em", fontSize: 10 }}>
            <span>← Faire glisser →</span>
          </div>
        </FadeIn>

        {/* Desktop : grid mosaïque */}
        <div className="mt-16 hidden md:grid grid-cols-12 gap-4 lg:gap-6">
          {tiles.map((t, i) => (
            <FadeIn key={i} delay={i * 60} className={`hover-zoom relative group ${t.span || "md:col-span-4"}`}>
              <div className="relative w-full overflow-hidden" style={{ aspectRatio: t.ratio }}>
                <img src={t.src} alt={t.caption} className="w-full h-full object-cover" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(15,25,60,0.75) 100%)" }} />
                <div className="absolute bottom-4 left-4 right-4 text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="eyebrow text-gold" style={{ letterSpacing: "0.22em", fontSize: 10 }}>{t.caption}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryPlayer() {
  const videoRef = useRefGS(null);
  const [playing, setPlaying] = useStateGS(false);

  const handlePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play();
    setPlaying(true);
  };

  return (
    <div className="relative w-full" style={{ maxWidth: 460 }}>
      {/* Coins or */}
      <div className="absolute -top-4 -left-4 w-14 h-14 border-t border-l border-gold/70 z-20 pointer-events-none"></div>
      <div className="absolute -bottom-4 -right-4 w-14 h-14 border-b border-r border-gold/70 z-20 pointer-events-none"></div>

      <div className="relative overflow-hidden bg-marineDeep" style={{ aspectRatio: "9/16", boxShadow: "0 40px 80px rgba(0,0,0,0.55)" }}>
        <video
          ref={videoRef}
          src="assets/qui-suis-je.mp4"
          poster="assets/photo de lui.jpg"
          controls={playing}
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
        />

        {/* Overlay « play » */}
        {!playing && (
          <button
            onClick={handlePlay}
            aria-label="Lire la vidéo"
            className="absolute inset-0 flex flex-col items-center justify-center cta-cursor group"
            style={{ background: "linear-gradient(180deg, rgba(15,25,60,0.20) 0%, rgba(15,25,60,0.55) 100%)" }}
          >
            {/* Cercle play */}
            <span
              className="flex items-center justify-center rounded-full border-2 border-gold/80 bg-marine/50 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
              style={{ width: 92, height: 92 }}
            >
              <svg viewBox="0 0 24 24" width="36" height="36" className="text-gold" fill="currentColor" style={{ marginLeft: 4 }}>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>

            {/* Tag durée / type */}
            <div className="mt-6 flex items-center gap-2 text-ivory/95 border border-gold/60 px-4 py-2" style={{ background: "rgba(15,25,60,0.55)", backdropFilter: "blur(6px)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block"></span>
              <span className="eyebrow" style={{ letterSpacing: "0.22em", fontSize: 10 }}>
                Vidéo · Qui suis-je
              </span>
            </div>
          </button>
        )}

        {/* Coin haut-gauche : tag VIDÉO */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2 text-ivory bg-marine/70 border border-gold/40 px-2.5 py-1" style={{ backdropFilter: "blur(4px)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block animate-pulse"></span>
          <span className="eyebrow" style={{ letterSpacing: "0.22em", fontSize: 9 }}>Vidéo</span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3 text-ivory/70" style={{ fontSize: 13 }}>
        <span className="text-gold"><Icon.Diamond /></span>
        <span className="eyebrow" style={{ letterSpacing: "0.22em", fontSize: 10.5 }}>
          Story · Raphaël Chiappero
        </span>
        <span className="text-gold"><Icon.Diamond /></span>
      </div>
    </div>
  );
}

function Stories() {
  return (
    <section className="relative bg-marine py-24 lg:py-32 text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 20px)"
      }}/>

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
        <FadeIn className="flex flex-col items-center text-center">
          <div className="text-gold eyebrow mb-5 flex items-center gap-3" style={{ letterSpacing: "0.28em" }}>
            <span className="inline-block w-8 gold-rule"></span>
            <span>Qui suis-je</span>
            <span className="inline-block w-8 gold-rule"></span>
          </div>
          <h2 className="font-serif text-ivory" style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 500, lineHeight: 1.1 }}>
            Derrière le comptoir
          </h2>
          <p className="mt-5 text-ivory/65 max-w-lg" style={{ fontSize: "15px", lineHeight: 1.7 }}>
            Quelques minutes avec Raphaël — l’histoire de la maison, racontée à hauteur d’atelier.
          </p>
        </FadeIn>

        <FadeIn delay={200} className="mt-14 lg:mt-20 flex justify-center">
          <StoryPlayer />
        </FadeIn>
      </div>
    </section>
  );
}

Object.assign(window, { Gallery, Stories });
