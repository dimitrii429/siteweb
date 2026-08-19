import Marquee from "react-fast-marquee";

const ITEMS = ["WEB", "DESIGN", "PERFORMANCE"];

export const BrandMarquee = () => (
  <div data-testid="brand-marquee" className="py-10 border-y border-white/10 bg-[#050505] overflow-hidden">
    <Marquee speed={40} gradient gradientColor="#050505" gradientWidth={120}>
      {[...Array(6)].map((_, r) => (
        <div key={r} className="flex items-center">
          {ITEMS.map((t, i) => (
            <span key={i} className="flex items-center">
              <span className="marquee-text text-4xl sm:text-6xl px-8 text-white/90">{t}</span>
              <span className="text-[#2563FF] text-3xl sm:text-5xl">•</span>
            </span>
          ))}
        </div>
      ))}
    </Marquee>
  </div>
);
