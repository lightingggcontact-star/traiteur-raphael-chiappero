// About + Services
function About({ onContact }) {
  return (
    <section id="about" className="relative bg-ivory pt-16 lg:pt-24 pb-28 lg:pb-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Portrait */}
          <FadeIn className="lg:col-span-5">
            <div className="relative">
              <div className="relative w-full overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <img src="assets/2eme-image.jpg" alt="Raphaël Chiappero tranchant un pâté en croûte" className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
              </div>
              {/* Gold corner accents */}
              <div className="absolute -top-3 -left-3 w-10 h-10 border-t border-l border-gold"></div>
              <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b border-r border-gold"></div>
            </div>
          </FadeIn>

          {/* Copy */}
          <div className="lg:col-span-7 lg:pl-6">
            <FadeIn>
              <div className="text-gold eyebrow mb-6 flex items-center gap-3">
                <span className="inline-block w-8 gold-rule"></span>
                <span>La Maison</span>
              </div>
            </FadeIn>

            <FadeIn delay={80}>
              <h2
                className="font-serif text-marine"
                style={{ fontSize: "clamp(34px, 4vw, 54px)", fontWeight: 500, lineHeight: 1.08, letterSpacing: "0.01em", textWrap: "balance" }}
              >
                Une <em className="italic font-serif text-gold" style={{ fontWeight: 500 }}>cuisine charcutière</em>, ancrée dans le terroir provençal.
              </h2>
            </FadeIn>

            <div className="mt-8 space-y-5 text-marine/80" style={{ fontSize: "16px", lineHeight: 1.8, maxWidth: "58ch" }}>
              <FadeIn delay={160} as="p">
                Raphaël Chiappero a fait de la charcuterie un métier d’assemblage et de patience. Terrines, rillettes, foie gras, pâtés en croûte — chaque pièce naît d’un travail de main, d’une matière choisie, d’une cuisson lente.
              </FadeIn>
              <FadeIn delay={220} as="p">
                L’atelier, installé à Aix-en-Provence, dialogue avec les producteurs de la région : porcs élevés en plein air, herbes des collines, vins du pays. Une cuisine simple dans l’intention, exigeante dans l’exécution.
              </FadeIn>
              <FadeIn delay={280} as="p">
                Réputée pour <strong className="text-marine font-medium">les meilleurs pâtés en croûte de la région</strong>, la maison défend un artisanat de précision : faire mieux, plus juste, à hauteur de produit.
              </FadeIn>
            </div>

            <FadeIn delay={360} className="mt-10 flex flex-wrap items-center gap-6">
              <a href="#services" className="cta-cursor btn-outline-marine inline-flex items-center gap-3">
                Découvrir nos prestations <Icon.ArrowRight />
              </a>
              <div className="flex items-center gap-3 text-marine/60">
                <span className="text-gold"><Icon.Medal /></span>
                <span className="eyebrow" style={{ letterSpacing: "0.18em" }}>Pâté en croûte signature</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, lines, image, delay, onContact }) {
  return (
    <FadeIn delay={delay} className="group relative overflow-hidden bg-marine text-ivory transition-transform duration-500 hover:-translate-y-1">
      <div className="absolute inset-0 hover-zoom">
        <img src={image} alt={title} className="w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity duration-500" style={{ minHeight: "100%" }} />
      </div>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(15,25,60,0.25) 0%, rgba(15,25,60,0.92) 75%)" }} />
      <div className="relative z-10 p-7 lg:p-9 flex flex-col" style={{ minHeight: 420 }}>
        <div className="text-gold"><span className="inline-block">{icon}</span></div>
        <div className="mt-auto">
          <h3 className="font-serif text-ivory mb-3" style={{ fontSize: "clamp(22px, 2.6vw, 28px)", fontWeight: 500, lineHeight: 1.15, letterSpacing: "0.01em" }}>
            {title}
          </h3>
          <p className="text-ivory/80" style={{ fontSize: "14.5px", lineHeight: 1.7 }}>
            {lines}
          </p>
          <button
            onClick={onContact}
            className="mt-6 pt-5 border-t border-gold/40 group-hover:border-gold transition-colors w-full text-left flex items-center justify-between gap-2 text-ivory/80 group-hover:text-gold eyebrow cta-cursor"
            style={{ letterSpacing: "0.22em" }}
          >
            <span>Demander un devis</span>
            <Icon.ArrowRight />
          </button>
        </div>
      </div>
    </FadeIn>
  );
}

const SIGNATURE_DISHES = [
  { src: "assets/bulle1.jpg", title: "Pâté en croûte", subtitle: "Pièce signature de la maison" },
  { src: "assets/bulle2.jpg", title: "Planches & amuse-bouches", subtitle: "Cocktail dînatoire, format finger" },
  { src: "assets/bulle3.jpg", title: "Mini burgers au chou rouge", subtitle: "Bouchées chaudes en réception" },
  { src: "assets/bulle4.jpg", title: "Œuf bonbon, mouillettes", subtitle: "Entrée chaude, écrasée de pomme de terre" },
  { src: "assets/Bulle5.jpg", title: "Tartines avocat & tomate", subtitle: "Apéritif, recette de saison" },
];

function SignatureDishes() {
  return (
    <section className="relative bg-ivory pt-24 lg:pt-32 pb-4">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="Nos plats signature"
          title={<>Quelques <em className="italic font-serif text-gold" style={{ fontWeight: 500 }}>pièces</em> de la carte</>}
          kicker="Un aperçu de ce que nous préparons pour vos tables : pâtés en croûte, bouchées, plats individuels et planches."
        />

        <FadeIn delay={200} className="mt-12 lg:mt-16">
          <div className="flex gap-5 lg:gap-7 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-6 -mx-6 lg:-mx-10 px-6 lg:px-10">
            {SIGNATURE_DISHES.map((d, i) => (
              <div
                key={d.src}
                className="snap-start flex-shrink-0 flex flex-col items-center"
                style={{ width: "min(78vw, 280px)" }}
              >
                <div className="relative w-full" style={{ aspectRatio: "1/1" }}>
                  <div className="absolute inset-0 rounded-full overflow-hidden border-2 border-gold/60 shadow-xl" style={{ boxShadow: "0 14px 40px rgba(26,42,94,0.18)" }}>
                    <img src={d.src} alt={d.title} className="w-full h-full object-cover" />
                  </div>
                </div>
                <h3 className="mt-6 font-serif text-marine text-center" style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.2 }}>
                  {d.title}
                </h3>
                <p className="mt-2 text-marine/60 text-center" style={{ fontSize: 13.5, lineHeight: 1.6, maxWidth: "26ch" }}>
                  {d.subtitle}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-center gap-2 text-marine/40 eyebrow lg:hidden" style={{ letterSpacing: "0.22em", fontSize: 10 }}>
            <span>← Faire glisser →</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Services({ onContact }) {
  return (
    <section id="services" className="relative bg-ivoryDim py-28 lg:py-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="Prestations"
          title={<>Pour vos <em className="italic font-serif text-gold" style={{ fontWeight: 500 }}>événements</em></>}
          kicker="De la table privée au cocktail d’entreprise, chaque proposition est composée sur mesure — selon la saison, le lieu et le nombre de convives."
        />

        <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          <ServiceCard
            delay={0}
            icon={<Icon.Heart />}
            image="assets/bulle3.jpg"
            title="Mariages"
            lines="Buffets, cocktails dînatoires, plats individuels. Pièces de charcuterie en présentation, terrines en croûte, plats chauds."
            onContact={onContact}
          />
          <ServiceCard
            delay={120}
            icon={<Icon.Cake />}
            image="assets/bulle2.jpg"
            title="Anniversaires & réceptions privées"
            lines="De l’apéritif au repas assis. Cartes saisonnières, accord vins, service à domicile ou en lieu privatisé."
            onContact={onContact}
          />
          <ServiceCard
            delay={240}
            icon={<Icon.Briefcase />}
            image="assets/nourriture2.jpg"
            title="Entreprises & séminaires"
            lines="Plateaux, petits-déjeuners, cocktails professionnels. Livraison sur Aix et la région PACA."
            onContact={onContact}
          />
        </div>

        <FadeIn delay={360} className="mt-14 flex flex-col items-center gap-5">
          <button onClick={onContact} className="cta-cursor btn-solid-marine inline-flex items-center gap-3">
            Demander un devis <Icon.ArrowRight />
          </button>
          <p className="text-marine/50 text-sm">Réponse personnalisée sous 48h.</p>
        </FadeIn>
      </div>
    </section>
  );
}

Object.assign(window, { About, Services, SignatureDishes });
