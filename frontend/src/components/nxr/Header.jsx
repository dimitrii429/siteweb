import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

const NAV = [
  { label: "Accueil", to: "/", id: "accueil" },
  { label: "Services", to: "/services", id: "services" },
  { label: "Réalisations", to: "/realisations", id: "realisations" },
  { label: "Tarifs", to: "/tarifs", id: "tarifs" },
  { label: "À propos", to: "/a-propos", id: "apropos" },
  { label: "Contact", to: "/contact", id: "contact" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goMobile = (to) => {
    setOpen(false);
    setTimeout(() => navigate(to), 120);
  };

  return (
    <>
      <header
        data-testid="site-header"
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? "py-3 bg-[#050505]/85 border-white/10"
            : "py-5 bg-[#050505]/40 border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" data-testid="header-logo" aria-label="NXR Studio accueil">
            <Logo size="text-xl" />
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {NAV.map((n) => (
              <NavLink
                key={n.id}
                to={n.to}
                end={n.to === "/"}
                data-testid={`nav-${n.id}`}
                className={({ isActive }) =>
                  `text-sm transition-colors duration-200 relative group ${
                    isActive ? "text-white" : "text-[#8B8895] hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {n.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-[#2563FF] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/contact"
            data-testid="header-cta"
            className="hidden lg:inline-flex items-center gap-2 bg-[#2563FF] hover:bg-[#1D4ED8] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-300 glow-blue glow-blue-hover"
          >
            Demander un devis <ArrowRight size={16} />
          </Link>

          <button
            data-testid="mobile-menu-toggle"
            className="lg:hidden text-white p-1"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#050505]/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <Logo size="text-xl" />
              <button data-testid="mobile-menu-close" onClick={() => setOpen(false)} aria-label="Fermer le menu">
                <X size={28} className="text-white" />
              </button>
            </div>
            <div className="flex flex-col px-6 pt-8 gap-2">
              {NAV.map((n, i) => (
                <motion.button
                  key={n.id}
                  data-testid={`mobile-nav-${n.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => goMobile(n.to)}
                  className="text-3xl font-display font-bold text-white text-left py-3 border-b border-white/5"
                >
                  {n.label}
                </motion.button>
              ))}
              <button
                data-testid="mobile-cta"
                onClick={() => goMobile("/contact")}
                className="mt-8 inline-flex items-center justify-center gap-2 bg-[#2563FF] text-white font-medium px-6 py-4 rounded-full glow-blue"
              >
                Demander un devis <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
