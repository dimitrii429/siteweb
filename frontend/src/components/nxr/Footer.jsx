import { Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { SOCIALS } from "../../config";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const NAV = [
  { label: "Accueil", id: "accueil" },
  { label: "Services", id: "services" },
  { label: "Réalisations", id: "realisations" },
  { label: "À propos", id: "apropos" },
  { label: "Contact", id: "contact" },
];

const TikTokIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="19" height="19" {...props}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const Social = ({ href, label, children, testid }) => {
  const disabled = !href;
  return (
    <a
      href={href || "#"}
      onClick={(e) => disabled && e.preventDefault()}
      target={href ? "_blank" : undefined}
      rel="noopener noreferrer"
      aria-label={label}
      data-testid={testid}
      className={`w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#8B8895] transition-all duration-300 ${
        disabled ? "opacity-40 cursor-default" : "hover:text-white hover:border-[#2563FF]/50 hover:bg-[#2563FF]/10"
      }`}
    >
      {children}
    </a>
  );
};

export const Footer = () => (
  <footer data-testid="site-footer" className="relative bg-[#050505] border-t border-white/10 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-12">
        <div>
          <Logo size="text-2xl" />
          <p className="mt-5 text-sm text-[#8B8895] tracking-wide">Web • Design • Performance</p>
          <div className="mt-6 flex gap-3">
            <Social href={SOCIALS.instagram} label="Instagram" testid="social-instagram"><Instagram size={19} /></Social>
            <Social href={SOCIALS.tiktok} label="TikTok" testid="social-tiktok"><TikTokIcon /></Social>
            <Social href={SOCIALS.linkedin} label="LinkedIn" testid="social-linkedin"><Linkedin size={19} /></Social>
          </div>
        </div>

        <div>
          <div className="text-xs tracking-[0.25em] text-white/80 mb-5">NAVIGATION</div>
          <ul className="space-y-3">
            {NAV.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => scrollTo(n.id)}
                  data-testid={`footer-nav-${n.id}`}
                  className="text-sm text-[#8B8895] hover:text-[#2563FF] transition-colors"
                >
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs tracking-[0.25em] text-white/80 mb-5">LÉGAL</div>
          <ul className="space-y-3">
            <li><Link to="/mentions-legales" data-testid="footer-mentions" className="text-sm text-[#8B8895] hover:text-[#2563FF] transition-colors">Mentions légales</Link></li>
            <li><Link to="/politique-confidentialite" data-testid="footer-privacy" className="text-sm text-[#8B8895] hover:text-[#2563FF] transition-colors">Politique de confidentialité</Link></li>
          </ul>
        </div>
      </div>

      <div className="mt-14 pt-6 border-t border-white/5 text-center text-xs text-[#8B8895]">
        © 2026 NXR Studio — Tous droits réservés.
      </div>
    </div>
  </footer>
);
