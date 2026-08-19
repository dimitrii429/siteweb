import { Reveal } from "./Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const FAQS = [
  { q: "Combien de temps faut-il pour créer un site ?", a: "La durée dépend du projet et du nombre de pages, mais un site vitrine simple peut être préparé rapidement après réception de tous les éléments nécessaires." },
  { q: "Est-ce que le site fonctionne sur téléphone ?", a: "Oui. Tous les sites sont conçus en responsive design." },
  { q: "Puis-je modifier mon site plus tard ?", a: "Oui. NXR Studio peut accompagner le client pour les modifications et l'évolution du site." },
  { q: "Est-ce que vous pouvez m'aider pour Google ?", a: "Oui. Une optimisation SEO locale de base peut être intégrée selon l'offre choisie." },
  { q: "Comment demander un devis ?", a: "Il suffit de remplir le formulaire de contact avec quelques informations sur votre activité et votre projet." },
];

export const Faq = () => (
  <section data-testid="faq-section" className="relative py-24 sm:py-32">
    <div className="max-w-3xl mx-auto px-6">
      <Reveal className="text-center mb-12">
        <span className="text-xs tracking-[0.3em] text-[#2563FF]">FAQ</span>
        <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl">
          Questions fréquentes
        </h2>
      </Reveal>

      <Reveal>
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              data-testid={`faq-item-${i}`}
              className="border-b border-white/10"
            >
              <AccordionTrigger className="text-left font-display font-semibold text-base sm:text-lg text-white hover:no-underline hover:text-[#2563FF] py-6">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-[#8B8895] leading-relaxed pb-6 text-sm sm:text-base">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
