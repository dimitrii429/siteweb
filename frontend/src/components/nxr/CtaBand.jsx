import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export const CtaBand = () => (
  <section data-testid="cta-band" className="relative py-24 sm:py-28 border-t border-white/10 bg-[#0D0D0F] overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#2563FF]/12 rounded-full blur-[150px] pointer-events-none" />
    <Reveal className="max-w-4xl mx-auto px-6 text-center relative z-10">
      <h2 className="font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.1]">
        Prêt à lancer <span className="text-[#2563FF]">votre projet ?</span>
      </h2>
      <p className="mt-5 text-[#8B8895] max-w-xl mx-auto leading-relaxed">
        Parlez-nous de votre activité et recevez une proposition adaptée à vos besoins.
      </p>
      <Link
        to="/contact"
        data-testid="cta-band-button"
        className="mt-9 inline-flex items-center gap-2 bg-[#2563FF] hover:bg-[#1D4ED8] text-white font-medium px-8 py-4 rounded-full transition-all duration-300 glow-blue glow-blue-hover"
      >
        Demander un devis <ArrowRight size={18} />
      </Link>
    </Reveal>
  </section>
);
