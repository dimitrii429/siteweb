import { Check, ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const PLANS = [
  {
    name: "STARTER",
    price: "299 €",
    desc: "Pour les entreprises qui souhaitent une présence professionnelle en ligne.",
    features: ["Site vitrine", "Jusqu'à 5 pages", "Design personnalisé", "Responsive", "Formulaire de contact", "Liens réseaux sociaux", "Mise en ligne"],
    cta: "Choisir cette offre",
    featured: false,
  },
  {
    name: "BUSINESS",
    price: "499 €",
    desc: "Pour aller plus loin avec une base optimisée et des fonctionnalités avancées.",
    features: ["Tout le pack Starter", "SEO local de base", "Galerie photos", "Animations", "Optimisation des performances", "Configuration Google", "1 mois de petites modifications inclus"],
    cta: "Choisir cette offre",
    featured: true,
  },
  {
    name: "SUR MESURE",
    price: "Sur devis",
    desc: "Pour les besoins spécifiques.",
    features: ["Site personnalisé", "Fonctionnalités spécifiques", "Design avancé", "Accompagnement personnalisé"],
    cta: "Parler de mon projet",
    featured: false,
  },
];

export const Pricing = () => (
  <section id="tarifs" data-testid="pricing-section" className="relative py-24 sm:py-32 bg-[#0D0D0F] border-y border-white/10">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal className="text-center">
        <span className="text-xs tracking-[0.3em] text-[#2563FF]">TARIFS</span>
        <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl">
          Des offres simples et transparentes.
        </h2>
      </Reveal>

      <Stagger className="mt-16 grid lg:grid-cols-3 gap-6 items-start">
        {PLANS.map((p, i) => (
          <StaggerItem key={i}>
            <div
              data-testid={`pricing-card-${i}`}
              className={`relative h-full rounded-3xl p-8 border transition-all duration-300 ${
                p.featured
                  ? "border-[#2563FF]/50 bg-[#050505] shadow-[0_0_40px_rgba(37,99,255,0.18)] lg:-translate-y-4"
                  : "border-white/8 bg-[#050505] hover:border-white/20"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2563FF] text-white text-[0.65rem] tracking-[0.2em] font-medium px-4 py-1.5 rounded-full glow-blue">
                  LE PLUS CHOISI
                </span>
              )}
              <div className="text-xs tracking-[0.25em] text-[#8B8895]">{p.name}</div>
              <div className="mt-4 font-display font-extrabold text-4xl text-white">{p.price}</div>
              <p className="mt-4 text-sm text-[#8B8895] leading-relaxed min-h-[48px]">{p.desc}</p>
              <ul className="mt-7 space-y-3">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-white/90">
                    <Check size={17} className="text-[#2563FF] mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                data-testid={`pricing-cta-${i}`}
                onClick={() => scrollTo("contact")}
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 font-medium px-6 py-3.5 rounded-full transition-all duration-300 ${
                  p.featured
                    ? "bg-[#2563FF] hover:bg-[#1D4ED8] text-white glow-blue glow-blue-hover"
                    : "border border-white/15 hover:border-white/40 hover:bg-white/5 text-white"
                }`}
              >
                {p.cta} <ArrowRight size={16} />
              </button>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);
