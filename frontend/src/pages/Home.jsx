import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageLayout } from "@/components/nxr/PageLayout";
import { Hero } from "@/components/nxr/Hero";
import { Stats } from "@/components/nxr/Stats";
import { BrandMarquee } from "@/components/nxr/BrandMarquee";
import { CtaBand } from "@/components/nxr/CtaBand";
import { Reveal, Stagger, StaggerItem } from "@/components/nxr/Reveal";
import { SERVICES } from "@/components/nxr/Services";
import { PROJECTS } from "@/components/nxr/Portfolio";

const MoreLink = ({ to, children, testid }) => (
  <Link
    to={to}
    data-testid={testid}
    className="inline-flex items-center gap-2 text-white font-medium group/more"
  >
    {children}
    <ArrowRight size={17} className="text-[#2563FF] transition-transform duration-300 group-hover/more:translate-x-1" />
  </Link>
);

const ServicesPreview = () => (
  <section data-testid="home-services-preview" className="relative py-24 sm:py-28">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="text-xs tracking-[0.3em] text-[#2563FF]">SERVICES</span>
          <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-2xl leading-[1.1]">
            Une présence en ligne professionnelle.
          </h2>
        </div>
        <MoreLink to="/services" testid="home-services-more">Découvrir tous nos services</MoreLink>
      </Reveal>

      <Stagger className="mt-14 grid sm:grid-cols-3 gap-5">
        {SERVICES.slice(0, 3).map((s, i) => {
          const Icon = s.icon;
          return (
            <StaggerItem key={i}>
              <div
                data-testid={`home-service-card-${i}`}
                className="group h-full rounded-2xl border border-white/5 bg-[#0D0D0F] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#2563FF]/30 hover:shadow-[0_0_30px_rgba(37,99,255,0.15)]"
              >
                <div className="w-12 h-12 rounded-xl border border-[#2563FF]/20 bg-[#2563FF]/10 flex items-center justify-center transition-colors duration-300 group-hover:bg-[#2563FF]/20">
                  <Icon size={22} className="text-[#2563FF]" />
                </div>
                <h3 className="mt-6 font-display font-bold text-xl text-white">{s.title}</h3>
                <p className="mt-3 text-sm text-[#8B8895] leading-relaxed">{s.desc}</p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  </section>
);

const PortfolioPreview = () => (
  <section data-testid="home-portfolio-preview" className="relative py-24 sm:py-28 bg-[#0D0D0F] border-y border-white/10">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="text-xs tracking-[0.3em] text-[#2563FF]">RÉALISATIONS</span>
          <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-2xl leading-[1.1]">
            Des concepts pensés pour chaque activité.
          </h2>
        </div>
        <MoreLink to="/realisations" testid="home-portfolio-more">Voir toutes nos réalisations</MoreLink>
      </Reveal>

      <Stagger className="mt-14 grid sm:grid-cols-3 gap-5">
        {PROJECTS.map((p, i) => (
          <StaggerItem key={i}>
            <Link
              to="/realisations"
              data-testid={`home-project-card-${i}`}
              className="group block rounded-2xl border border-white/5 bg-[#050505] p-4 transition-all duration-300 hover:border-[#2563FF]/30"
            >
              <div className="rounded-xl overflow-hidden border border-white/10">
                <img
                  src={p.img}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <div className="px-2 pt-5 pb-2">
                <span className="inline-block text-[0.6rem] tracking-[0.25em] text-[#2563FF] border border-[#2563FF]/30 rounded-full px-2.5 py-0.5">
                  PROJET DÉMO
                </span>
                <h3 className="mt-3 font-display font-bold text-lg text-white">{p.name}</h3>
                <p className="mt-1 text-sm text-[#8B8895]">{p.secteur}</p>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);

const AboutTeaser = () => (
  <section data-testid="home-about-teaser" className="relative py-24 sm:py-28 overflow-hidden">
    <div className="absolute -right-40 top-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#1D4ED8]/12 to-transparent blur-[130px] pointer-events-none" />
    <Reveal className="max-w-4xl mx-auto px-6 text-center relative z-10">
      <span className="text-xs tracking-[0.3em] text-[#2563FF]">POURQUOI NXR STUDIO ?</span>
      <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.12]">
        Votre site ne doit pas seulement être beau. <span className="text-[#2563FF]">Il doit être utile.</span>
      </h2>
      <p className="mt-5 text-[#8B8895] max-w-2xl mx-auto leading-relaxed">
        Première impression, image professionnelle, conversion : découvrez notre approche
        et ce qui fait la différence.
      </p>
      <div className="mt-8 flex justify-center">
        <MoreLink to="/a-propos" testid="home-about-more">En savoir plus sur NXR Studio</MoreLink>
      </div>
    </Reveal>
  </section>
);

export default function Home() {
  return (
    <PageLayout title="NXR Studio — Des sites qui donnent envie de devenir client" padTop={false}>
      <Hero />
      <Stats />
      <ServicesPreview />
      <PortfolioPreview />
      <AboutTeaser />
      <BrandMarquee />
      <CtaBand />
    </PageLayout>
  );
}
