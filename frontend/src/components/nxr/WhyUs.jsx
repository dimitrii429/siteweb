import { Reveal, Stagger, StaggerItem } from "./Reveal";

const ADV = [
  { n: "01", title: "Première impression", desc: "Votre site est souvent le premier contact entre votre entreprise et un futur client." },
  { n: "02", title: "Image professionnelle", desc: "Un site moderne renforce votre crédibilité et votre image de marque." },
  { n: "03", title: "Conversion", desc: "Une navigation claire et des appels à l'action bien placés facilitent la prise de contact." },
];

export const WhyUs = () => (
  <section id="apropos" data-testid="why-section" className="relative py-24 sm:py-32 overflow-hidden">
    {/* abstract background shape */}
    <div className="absolute -right-40 top-10 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-[#1D4ED8]/15 to-transparent blur-[130px] pointer-events-none" />
    <div className="absolute left-0 bottom-0 w-[400px] h-[400px] rounded-full bg-[#2563FF]/5 blur-[120px] pointer-events-none" />

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <Reveal>
        <span className="text-xs tracking-[0.3em] text-[#2563FF]">POURQUOI NXR STUDIO ?</span>
        <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-3xl leading-[1.12]">
          Votre site ne doit pas seulement être beau. <span className="text-[#2563FF]">Il doit être utile.</span>
        </h2>
      </Reveal>

      <Stagger className="mt-16 grid md:grid-cols-3 gap-10 md:gap-6">
        {ADV.map((a, i) => (
          <StaggerItem key={i} className="relative">
            <div className="font-display font-extrabold text-[#2563FF] text-2xl">{a.n}</div>
            <div className="mt-4 h-px w-full bg-white/10" />
            <h3 className="mt-6 font-display font-bold text-xl sm:text-2xl text-white">{a.title}</h3>
            <p className="mt-3 text-[#8B8895] leading-relaxed">{a.desc}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);
