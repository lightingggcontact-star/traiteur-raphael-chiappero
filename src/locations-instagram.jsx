// Locations (boutique + marché) + Instagram grid
function LocationCard({ image, alt, eyebrow, title, lines, ctaLabel, ctaHref, delay, imagePosition = "center" }) {
  return (
    <FadeIn delay={delay} className="group bg-ivory border border-marine/10 transition-colors hover:border-gold/60 overflow-hidden">
      <div className="hover-zoom relative w-full overflow-hidden" style={{ aspectRatio: "16/10" }}>
        <img src={image} alt={alt} className="w-full h-full object-cover" style={{ objectPosition: imagePosition }} />
      </div>
      <div className="p-8 lg:p-10">
        <div className="text-gold eyebrow mb-3" style={{ letterSpacing: "0.22em" }}>{eyebrow}</div>
        <h3 className="font-serif text-marine" style={{ fontSize: "30px", fontWeight: 500, lineHeight: 1.15 }}>
          {title}
        </h3>
        <div className="mt-6 space-y-3 text-marine/75" style={{ fontSize: "14.5px", lineHeight: 1.7 }}>
          {lines.map((l, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-gold mt-[2px] flex-shrink-0">{l.icon}</span>
              <span>{l.text}</span>
            </div>
          ))}
        </div>
        {ctaLabel && (
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 cta-cursor btn-outline-marine"
          >
            {ctaLabel} <Icon.ArrowRight />
          </a>
        )}
      </div>
    </FadeIn>
  );
}

function Locations() {
  return (
    <section id="locations" className="relative bg-ivory py-28 lg:py-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="Où nous trouver"
          title={<>Boutique & <em className="italic font-serif text-gold" style={{ fontWeight: 500 }}>marché</em></>}
          kicker="L’Échoppe pour les commandes et la vente au détail, le marché pour les rencontres et les pièces de saison."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <LocationCard
            delay={0}
            image="assets/boutique.jpg"
            alt="Devanture de L’Échoppe du Charcutier à Aix-en-Provence"
            imagePosition="center 40%"
            eyebrow="Boutique"
            title="L’Échoppe du Charcutier"
            lines={[
              { icon: <Icon.Pin />, text: "Aix-en-Provence" },
              { icon: <Icon.Clock />, text: "Du mardi au samedi · 7h – 14h" },
              { icon: <Icon.Diamond />, text: "Pâtés en croûte, foies gras, charcuteries fines." },
            ]}
            ctaLabel="Itinéraire"
            ctaHref="https://maps.google.com/?q=L%27%C3%89choppe+du+Charcutier+Aix-en-Provence"
          />
          <LocationCard
            delay={140}
            image="assets/marche.jpg"
            alt="Raphaël Chiappero sur son stand de marché"
            imagePosition="center 25%"
            eyebrow="Sur le marché"
            title="Retrouvez-nous chaque semaine"
            lines={[
              { icon: <Icon.Pin />, text: "Aix-en-Provence" },
              { icon: <Icon.Clock />, text: "Mardi · Jeudi · Samedi — 7h – 14h" },
              { icon: <Icon.Diamond />, text: "Pièces du jour, terrines, rillettes et pâtés en croûte." },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function Instagram() {
  const posts = [
    { src: "assets/bulle1.jpg", alt: "Pâté en croûte" },
    { src: "assets/bulle2.jpg", alt: "Planches & amuse-bouches" },
    { src: "assets/bulle3.jpg", alt: "Mini burgers" },
    { src: "assets/bulle4.jpg", alt: "Œuf bonbon" },
    { src: "assets/Bulle5.jpg", alt: "Tartines de saison" },
    { src: "assets/nourriture1.jpg", alt: "Filet en croûte" },
  ];

  return (
    <section id="instagram" className="relative bg-ivoryDim py-28 lg:py-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="Instagram"
          title={<>Suivez <em className="italic font-serif text-gold" style={{ fontWeight: 500 }}>@raphael_chiappero</em></>}
          kicker="Coulisses d’atelier, pièces du jour, rendez-vous au marché."
        />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          {posts.map((p, i) => (
            <FadeIn key={i} delay={i * 60} className="relative group hover-zoom overflow-hidden">
              <div className="relative w-full" style={{ aspectRatio: "1/1" }}>
                <img src={p.src} alt={p.alt} className="w-full h-full object-cover" />
              </div>
              <a
                href="https://instagram.com/raphael_chiappero"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cta-cursor"
                style={{ background: "rgba(26,42,94,0.55)" }}
              >
                <span className="text-ivory">
                  <Icon.Instagram />
                </span>
              </a>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={400} className="mt-14 flex justify-center">
          <a
            href="https://instagram.com/raphael_chiappero"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-cursor btn-outline-marine inline-flex items-center gap-3"
          >
            <Icon.Instagram /> Voir le compte
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

Object.assign(window, { Locations, Instagram });
