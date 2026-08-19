import { Reveal, Stagger, StaggerItem } from "./Reveal";

const STEPS = [
  { n: "01", title: "Échange", desc: "Nous discutons de votre activité, vos objectifs et vos besoins." },
  { n: "02", title: "Conception", desc: "Nous imaginons une identité visuelle et une structure adaptées à votre entreprise." },
  { n: "03", title: "Développement", desc: "Votre site est développé, optimisé et adapté à tous les écrans." },
  { n: "04", title: "Mise en ligne", desc: "Après validation, votre site est mis en ligne et prêt à accueillir vos visiteurs." },
];

export const Process = () => (
  <section data-testid="process-section" className="relative py-24 sm:py-32">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal>
        <span className="text-xs tracking-[0.3em] text-[#2563FF]">PROCESSUS</span>
        <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl">
          Simple. Rapide. Transparent.
        </h2>
      </Reveal>

      <Stagger className="mt-16 grid md:grid-cols-4 gap-10 md:gap-6 relative">
        <div className="hidden md:block absolute top-3 left-0 right-0 h-px bg-white/10" />
        {STEPS.map((s, i) => (
          <StaggerItem key={i} className="relative">
            <div className="hidden md:block w-2.5 h-2.5 rounded-full bg-[#2563FF] mb-8 glow-blue" />
            <div className="font-display font-extrabold text-[#2563FF] text-lg md:hidden">{s.n}</div>
            <div className="font-display font-extrabold text-white text-lg hidden md:block">{s.n}</div>
            <h3 className="mt-3 font-display font-bold text-xl text-white">{s.title}</h3>
            <p className="mt-3 text-sm text-[#8B8895] leading-relaxed pr-4">{s.desc}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);
