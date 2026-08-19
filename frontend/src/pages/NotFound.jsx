import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/nxr/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-6 text-center">
      <Logo />
      <div className="mt-10 font-display font-extrabold text-7xl sm:text-8xl text-[#2563FF]">404</div>
      <h1 className="mt-4 font-display font-bold text-2xl text-white">Page introuvable</h1>
      <p className="mt-3 text-[#8B8895] max-w-md">
        La page que vous cherchez n'existe pas ou a été déplacée.
      </p>
      <Link
        to="/"
        data-testid="notfound-home-link"
        className="mt-8 inline-flex items-center gap-2 bg-[#2563FF] hover:bg-[#1D4ED8] text-white font-medium px-6 py-3 rounded-full transition-colors"
      >
        <ArrowLeft size={17} /> Retour à l'accueil
      </Link>
    </div>
  );
}
