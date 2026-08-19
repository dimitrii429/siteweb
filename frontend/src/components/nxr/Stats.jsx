import { Stagger, StaggerItem } from "./Reveal";

const STATS = [
  { value: "100%", label: "Design responsive" },
  { value: "5+", label: "Services proposés" },
  { value: "24/7", label: "Votre site accessible" },
  { value: "Sur mesure", label: "Chaque projet" },
];

export const Stats = () => (
  <section data-testid="stats-section" className="relative border-y border-white/10 bg-[#0D0D0F]">
    <Stagger className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
      {STATS.map((s, i) => (
        <StaggerItem
          key={i}
          className={`px-4 lg:px-8 ${i !== 0 ? "lg:border-l border-white/10" : ""}`}
        >
          <div className="font-display font-extrabold text-[#2563FF] text-3xl sm:text-4xl tracking-tight">
            {s.value}
          </div>
          <div className="mt-2 text-sm text-[#8B8895]">{s.label}</div>
        </StaggerItem>
      ))}
    </Stagger>
  </section>
);
