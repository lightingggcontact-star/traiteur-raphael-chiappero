// Footer + Contact modal (overlay form)
const { useState: useStateFC, useEffect: useEffectFC } = React;

function Footer({ onContact }) {
  return (
    <footer className="relative bg-marine text-ivory pt-20 pb-10">
      {/* gold rule top */}
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: "#c9a961", opacity: 0.7 }}></div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {/* Brand */}
          <div>
            <div className="wordmark text-ivory" style={{ fontSize: 18 }}>RAPHAËL CHIAPPERO</div>
            <div className="mt-3 text-gold eyebrow" style={{ letterSpacing: "0.28em", fontSize: 10 }}>
              Traiteur & Cuisine charcutière
            </div>
            <p className="mt-6 text-ivory/65" style={{ fontSize: "14px", lineHeight: 1.75, maxWidth: "30ch" }}>
              Aix-en-Provence. Une maison de charcuterie, de table et de bouche.
            </p>
            <div className="mt-6 flex items-center gap-2 text-gold/90">
              <Icon.Medal />
              <span className="eyebrow text-ivory/70" style={{ letterSpacing: "0.18em", fontSize: 10.5 }}>
                Les meilleurs pâtés en croûte de la région
              </span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-gold eyebrow mb-5" style={{ letterSpacing: "0.22em" }}>Contact</div>
            <ul className="space-y-3 text-ivory/80" style={{ fontSize: "14px" }}>
              <li className="flex items-start gap-3">
                <span className="text-gold mt-[2px]"><Icon.Mail /></span>
                <a href="mailto:contact@raphaelchiappero.fr" className="hover:text-gold transition-colors cta-cursor">
                  contact@raphaelchiappero.fr
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold mt-[2px]"><Icon.Phone /></span>
                <span>{/* // À COMPLÉTER : téléphone */}+33 (0)_ __ __ __ __</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold mt-[2px]"><Icon.Pin /></span>
                <span>{/* // À COMPLÉTER : adresse boutique */}Aix-en-Provence, France</span>
              </li>
            </ul>
            <button onClick={onContact} className="mt-7 cta-cursor btn-outline-ivory inline-flex items-center gap-3">
              Nous écrire <Icon.ArrowRight />
            </button>
          </div>

          {/* Réseaux */}
          <div>
            <div className="text-gold eyebrow mb-5" style={{ letterSpacing: "0.22em" }}>Réseaux</div>
            <div className="flex flex-col gap-3 text-ivory/80" style={{ fontSize: "14px" }}>
              <a href="https://instagram.com/raphael_chiappero" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold transition-colors cta-cursor">
                <Icon.Instagram /> @raphael_chiappero
              </a>
              <a href="#" className="flex items-center gap-3 hover:text-gold transition-colors cta-cursor">
                <Icon.Facebook /> Raphaël Chiappero
              </a>
            </div>
            <div className="mt-8 text-ivory/45 text-[12px]" style={{ lineHeight: 1.7 }}>
              Livraisons sur Aix et la région PACA. Devis sur demande.
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-ivory/45 text-[12px]">
            © 2026 Raphaël Chiappero — Tous droits réservés
          </div>
          <div className="flex items-center gap-5 text-ivory/45 text-[12px]">
            <a href="#" className="hover:text-gold transition-colors cta-cursor">Mentions légales</a>
            <span className="text-ivory/20">·</span>
            <a href="#" className="hover:text-gold transition-colors cta-cursor">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactModal({ open, onClose }) {
  const [form, setForm] = useStateFC({
    nom: "", email: "", tel: "", type: "Mariage", date: "", convives: "", message: "",
  });
  const [errors, setErrors] = useStateFC({});
  const [sent, setSent] = useStateFC(false);

  useEffectFC(() => {
    if (open) {
      document.body.classList.add("modal-open");
      setSent(false);
    } else {
      document.body.classList.remove("modal-open");
    }
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function update(key, val) {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const e = {};
    if (!form.nom.trim()) e.nom = "Votre nom";
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = "Email valide";
    if (!form.message.trim() || form.message.trim().length < 8) e.message = "Quelques mots de plus";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    // Pas de backend — mailto pour l’instant.
    // TODO : brancher sur un endpoint (Formspree / Resend / backend dédié).
    const body = `Nom : ${form.nom}%0D%0AEmail : ${form.email}%0D%0ATéléphone : ${form.tel}%0D%0AType : ${form.type}%0D%0ADate : ${form.date}%0D%0AConvives : ${form.convives}%0D%0A%0D%0A${form.message}`;
    window.location.href = `mailto:contact@raphaelchiappero.fr?subject=Demande de devis — ${encodeURIComponent(form.type)}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-end" style={{ background: "rgba(15,20,40,0.55)", backdropFilter: "blur(6px)" }} onClick={onClose}>
      <div
        className="relative w-full md:max-w-[1100px] bg-ivory shadow-2xl overflow-y-auto"
        style={{ animation: "slideIn 380ms cubic-bezier(.2,.7,.2,1)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`
          @keyframes slideIn { from { transform: translateX(40px); opacity: 0 } to { transform: none; opacity: 1 } }
        `}</style>
        <button onClick={onClose} aria-label="Fermer" className="absolute top-5 right-5 text-marine/60 hover:text-gold p-2 cta-cursor z-10">
          <Icon.X />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7 p-8 md:p-14 lg:p-16">
            <div className="text-gold eyebrow mb-5" style={{ letterSpacing: "0.28em" }}>Contact</div>
            <h2 className="font-serif text-marine" style={{ fontSize: "clamp(30px, 3.4vw, 44px)", fontWeight: 500, lineHeight: 1.1 }}>
              Parlons de votre <em className="italic font-serif text-gold" style={{ fontWeight: 500 }}>événement</em>.
            </h2>
            <p className="mt-4 text-marine/65" style={{ fontSize: 14.5, lineHeight: 1.7, maxWidth: "50ch" }}>
              Décrivez-nous votre projet en quelques lignes. Raphaël vous répond personnellement sous 48h.
            </p>

            {sent ? (
              <div className="mt-10 border border-gold/60 p-8">
                <div className="text-gold mb-2"><Icon.Diamond /></div>
                <div className="font-serif text-marine" style={{ fontSize: 26, fontWeight: 500 }}>Merci.</div>
                <p className="mt-2 text-marine/70" style={{ fontSize: 14.5, lineHeight: 1.7 }}>
                  Votre client mail s’est ouvert. Si ce n’est pas le cas, écrivez-nous directement à <a className="text-gold underline" href="mailto:contact@raphaelchiappero.fr">contact@raphaelchiappero.fr</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Nom" error={errors.nom}>
                  <input type="text" value={form.nom} onChange={(e) => update("nom", e.target.value)} className={inputCls} />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} />
                </Field>
                <Field label="Téléphone">
                  <input type="tel" value={form.tel} onChange={(e) => update("tel", e.target.value)} className={inputCls} />
                </Field>
                <Field label="Type d'événement">
                  <select value={form.type} onChange={(e) => update("type", e.target.value)} className={inputCls}>
                    <option>Mariage</option>
                    <option>Anniversaire</option>
                    <option>Entreprise / Séminaire</option>
                    <option>Autre</option>
                  </select>
                </Field>
                <Field label="Date envisagée">
                  <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className={inputCls} />
                </Field>
                <Field label="Nombre de convives">
                  <input type="number" min="1" value={form.convives} onChange={(e) => update("convives", e.target.value)} className={inputCls} placeholder="ex. 60" />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Message" error={errors.message}>
                    <textarea rows={5} value={form.message} onChange={(e) => update("message", e.target.value)} className={`${inputCls} resize-none`} placeholder="Lieu, format, attentes particulières..." />
                  </Field>
                </div>
                <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-2">
                  <button type="submit" className="cta-cursor btn-solid-marine inline-flex items-center gap-3">
                    Envoyer la demande <Icon.ArrowRight />
                  </button>
                  <span className="text-marine/50 text-[12.5px]">Réponse sous 48h ouvrées.</span>
                </div>
              </form>
            )}
          </div>

          {/* Info side */}
          <aside className="lg:col-span-5 bg-marine text-ivory p-8 md:p-14 lg:p-16 relative">
            <div className="absolute top-0 left-0 bottom-0 w-[1px]" style={{ background: "#c9a961", opacity: 0.5 }}></div>
            <div className="text-gold eyebrow mb-5" style={{ letterSpacing: "0.28em" }}>La maison</div>
            <h3 className="font-serif" style={{ fontSize: 28, fontWeight: 500, lineHeight: 1.2 }}>
              Un mot de Raphaël
            </h3>
            <p className="mt-5 text-ivory/75 italic font-serif" style={{ fontSize: 19, lineHeight: 1.55, fontWeight: 400 }}>
              « Chaque demande mérite une vraie réponse. Je vous lis personnellement et reviens vers vous sous 48h, avec une proposition à hauteur de votre table. »
            </p>

            <div className="mt-10 space-y-4 text-ivory/85" style={{ fontSize: 14.5 }}>
              <InfoLine icon={<Icon.Pin />} label="Adresse" value="// À COMPLÉTER — Aix-en-Provence" />
              <InfoLine icon={<Icon.Mail />} label="Email" value="contact@raphaelchiappero.fr" />
              <InfoLine icon={<Icon.Phone />} label="Téléphone" value="// À COMPLÉTER" />
              <InfoLine icon={<Icon.Clock />} label="Horaires" value="// À COMPLÉTER" />
            </div>

            <div className="mt-12 pt-8 border-t border-ivory/15 flex items-center gap-3 text-ivory/60 text-[12px]" style={{ letterSpacing: "0.18em", textTransform: "uppercase" }}>
              <span className="text-gold"><Icon.Medal /></span>
              <span>Les meilleurs pâtés en croûte de la région</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  "w-full bg-transparent border-0 border-b border-marine/25 focus:border-gold focus:ring-0 outline-none text-marine py-2.5 text-[14.5px] transition-colors";

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="block text-marine/55 eyebrow mb-2" style={{ letterSpacing: "0.18em" }}>{label}</span>
      {children}
      {error && <span className="block mt-1 text-[12px] text-gold">{error}</span>}
    </label>
  );
}

function InfoLine({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-gold mt-[2px]">{icon}</span>
      <div>
        <div className="text-ivory/55 eyebrow" style={{ letterSpacing: "0.18em", fontSize: 10 }}>{label}</div>
        <div className="text-ivory/90 mt-0.5">{value}</div>
      </div>
    </div>
  );
}

Object.assign(window, { Footer, ContactModal });
