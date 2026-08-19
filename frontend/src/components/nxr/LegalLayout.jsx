import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Logo } from "./Logo";

export const LegalLayout = ({ title, updated, children }) => (
  <div className="min-h-screen bg-[#050505] text-white">
    <header className="border-b border-white/10">
      <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link to="/" data-testid="legal-logo-home" aria-label="Retour à l'accueil">
          <Logo size="text-xl" />
        </Link>
        <Link
          to="/"
          data-testid="legal-back-home"
          className="inline-flex items-center gap-2 text-sm text-[#8B8895] hover:text-[#2563FF] transition-colors"
        >
          <ArrowLeft size={16} /> Retour au site
        </Link>
      </div>
    </header>

    <main className="max-w-4xl mx-auto px-6 py-16 sm:py-20">
      <span className="text-xs tracking-[0.3em] text-[#2563FF]">NXR STUDIO</span>
      <h1 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.1]">
        {title}
      </h1>
      {updated && <p className="mt-3 text-sm text-[#8B8895]">Dernière mise à jour : {updated}</p>}
      <div className="mt-12 space-y-10 legal-content">{children}</div>
    </main>

    <footer className="border-t border-white/10 py-8 text-center text-xs text-[#8B8895]">
      © 2026 NXR Studio — Tous droits réservés.
    </footer>
  </div>
);

export const LegalSection = ({ title, children }) => (
  <section>
    <h2 className="font-display font-bold text-lg text-white mb-4">{title}</h2>
    <div className="space-y-3 text-sm leading-relaxed text-[#8B8895]">{children}</div>
  </section>
);
