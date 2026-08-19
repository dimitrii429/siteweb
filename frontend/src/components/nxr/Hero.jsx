import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { MOCKUPS } from "../../config";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const line = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yMock = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yPhone = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section
      id="accueil"
      ref={ref}
      data-testid="hero-section"
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden"
    >
      {/* ambient blue glow */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[#2563FF]/20 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#1D4ED8]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-4 py-1.5 mb-8"
          >
            <Sparkles size={14} className="text-[#2563FF]" />
            <span className="text-xs tracking-[0.2em] text-[#8B8895]">AGENCE WEB</span>
          </motion.div>

          <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            <motion.span initial="hidden" animate="show" className="line-mask">
              <motion.span custom={0} variants={line} className="block text-white">
                Des sites qui donnent
              </motion.span>
            </motion.span>
            <motion.span initial="hidden" animate="show" className="line-mask">
              <motion.span custom={1} variants={line} className="block">
                <span className="text-white">envie de </span>
                <span className="text-[#2563FF]">devenir client.</span>
              </motion.span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="mt-7 text-[#8B8895] text-base sm:text-lg max-w-xl leading-relaxed"
          >
            Nous créons des sites vitrines modernes, rapides et optimisés pour aider votre
            entreprise à se démarquer et attirer plus de clients.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-9 flex flex-col sm:flex-row gap-4"
          >
            <button
              data-testid="hero-cta-devis"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center justify-center gap-2 bg-[#2563FF] hover:bg-[#1D4ED8] text-white font-medium px-7 py-3.5 rounded-full transition-all duration-300 glow-blue glow-blue-hover"
            >
              Demander un devis <ArrowRight size={18} />
            </button>
            <button
              data-testid="hero-cta-realisations"
              onClick={() => scrollTo("realisations")}
              className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/40 hover:bg-white/5 text-white font-medium px-7 py-3.5 rounded-full transition-all duration-300"
            >
              Voir nos réalisations
            </button>
          </motion.div>
        </div>

        {/* Right — mockups */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div style={{ y: yMock }} className="relative">
            {/* Laptop */}
            <div className="relative rounded-2xl border border-white/10 bg-[#0D0D0F] p-2 shadow-2xl">
              <div className="rounded-lg overflow-hidden border border-white/5 aspect-[16/10]">
                <img
                  src={MOCKUPS.garageDesktop}
                  alt="Maquette de site vitrine premium pour un garage automobile — L'Atelier Automobile"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mx-auto mt-2 h-1.5 w-24 rounded-full bg-white/10" />
            </div>
          </motion.div>

          {/* Phone */}
          <motion.div
            style={{ y: yPhone }}
            className="absolute -bottom-10 -right-2 sm:-right-6 w-28 sm:w-36"
          >
            <div className="rounded-[1.6rem] border-2 border-white/15 bg-[#0D0D0F] p-1.5 shadow-2xl glow-blue">
              <div className="rounded-[1.2rem] overflow-hidden aspect-[9/19]">
                <img
                  src={MOCKUPS.garageMobile}
                  alt="Maquette mobile responsive du site L'Atelier Automobile"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#8B8895] text-xs tracking-[0.3em] hidden sm:block">
        SCROLL
      </div>
    </section>
  );
};
