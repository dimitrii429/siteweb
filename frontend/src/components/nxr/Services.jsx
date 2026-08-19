import { PenTool, Smartphone, Gauge, Search, LifeBuoy } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

export const SERVICES = [
  { icon: PenTool, title: "Design sur mesure", desc: "Un design unique adapté à votre image et à votre activité." },
  { icon: Smartphone, title: "Responsive", desc: "Une expérience parfaitement adaptée aux ordinateurs, tablettes et smartphones." },
  { icon: Gauge, title: "Performance", desc: "Des pages rapides et optimisées pour offrir une excellente expérience utilisateur." },
  { icon: Search, title: "SEO local", desc: "Une base optimisée pour aider votre entreprise à améliorer sa visibilité sur Google." },
  { icon: LifeBuoy, title: "Accompagnement", desc: "Un suivi personnalisé avant, pendant et après la création du site." },
];

export const Services = () => (
  <section id="services" data-testid="services-section" className="relative py-24 sm:py-32">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal>
        <span className="text-xs tracking-[0.3em] text-[#2563FF]">SERVICES</span>
        <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-3xl leading-[1.1]">
          Tout ce qu'il faut pour une présence en ligne professionnelle.
        </h2>
        <p className="mt-5 text-[#8B8895] max-w-2xl leading-relaxed">
          De la conception à la mise en ligne, NXR Studio vous accompagne pour créer une présence
          digitale claire, moderne et efficace.
        </p>
      </Reveal>

      <Stagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <StaggerItem
              key={i}
              className={i === 4 ? "lg:col-span-1 sm:col-span-2" : ""}
            >
              <div
                data-testid={`service-card-${i}`}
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
