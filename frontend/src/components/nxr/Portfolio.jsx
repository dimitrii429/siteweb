import { ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { MOCKUPS } from "../../config";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const PROJECTS = [
  {
    name: "L'Atelier Automobile",
    tagline: "Site premium pour un garage automobile.",
    secteur: "Automobile",
    type: "Site vitrine premium",
    img: MOCKUPS.garageDesktop,
    alt: "Maquette de site vitrine pour un garage automobile premium",
  },
  {
    name: "Maison Élégance",
    tagline: "Site moderne pour un institut de beauté.",
    secteur: "Beauté & bien-être",
    type: "Site vitrine élégant",
    img: MOCKUPS.beautyDesktop,
    alt: "Maquette de site internet pour un institut de beauté",
  },
  {
    name: "Le Comptoir",
    tagline: "Site vitrine pour un restaurant.",
    secteur: "Restauration",
    type: "Site vitrine gastronomique",
    img: MOCKUPS.restaurantDesktop,
    alt: "Maquette de site vitrine pour un restaurant",
  },
];

export const Portfolio = () => (
  <section id="realisations" data-testid="portfolio-section" className="relative py-24 sm:py-32 bg-[#0D0D0F] border-y border-white/10">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal>
        <span className="text-xs tracking-[0.3em] text-[#2563FF]">RÉALISATIONS</span>
        <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-3xl leading-[1.1]">
          Des concepts pensés pour chaque activité.
        </h2>
      </Reveal>

      <Stagger className="mt-16 space-y-8">
        {PROJECTS.map((p, i) => (
          <StaggerItem key={i}>
            <div
              data-testid={`project-card-${i}`}
              className={`group grid lg:grid-cols-2 gap-8 items-center rounded-3xl border border-white/5 bg-[#050505] p-6 sm:p-8 transition-all duration-300 hover:border-[#2563FF]/25 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* mockup */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <div className="absolute inset-0 bg-[#2563FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" />
                <img
                  src={p.img}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              {/* content */}
              <div>
                <span className="inline-block text-[0.65rem] tracking-[0.25em] text-[#2563FF] border border-[#2563FF]/30 rounded-full px-3 py-1">
                  PROJET DÉMO
                </span>
                <h3 className="mt-5 font-display font-extrabold text-2xl sm:text-3xl text-white">{p.name}</h3>
                <p className="mt-3 text-[#8B8895]">{p.tagline}</p>
                <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                  <div>
                    <div className="text-[0.7rem] tracking-[0.2em] text-[#8B8895]">SECTEUR</div>
                    <div className="text-sm text-white mt-1">{p.secteur}</div>
                  </div>
                  <div>
                    <div className="text-[0.7rem] tracking-[0.2em] text-[#8B8895]">TYPE DE SITE</div>
                    <div className="text-sm text-white mt-1">{p.type}</div>
                  </div>
                </div>
                <button
                  data-testid={`project-cta-${i}`}
                  onClick={() => scrollTo("contact")}
                  className="mt-8 inline-flex items-center gap-2 text-white font-medium group/btn"
                >
                  Voir le projet
                  <ArrowRight size={17} className="text-[#2563FF] transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);
