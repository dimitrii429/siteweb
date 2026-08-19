import { LegalLayout, LegalSection } from "@/components/nxr/LegalLayout";

const Placeholder = ({ children }) => (
  <span className="text-[#2563FF]">[{children}]</span>
);

export default function MentionsLegales() {
  return (
    <LegalLayout title="Mentions légales" updated="Juin 2026">
      <p className="text-sm text-[#8B8895] border border-[#2563FF]/30 bg-[#2563FF]/5 rounded-xl px-5 py-4">
        Les informations en <span className="text-[#2563FF]">bleu</span> sont à compléter avec vos données officielles
        (elles seront disponibles après l'immatriculation de votre activité).
      </p>

      <LegalSection title="1. Éditeur du site">
        <p>
          Le site NXR Studio est édité par : <Placeholder>Nom / Prénom ou raison sociale</Placeholder><br />
          Statut : <Placeholder>Auto-entrepreneur / SASU / etc.</Placeholder><br />
          SIRET : <Placeholder>Numéro SIRET</Placeholder><br />
          Adresse : <Placeholder>Adresse professionnelle</Placeholder><br />
          Contact : via le formulaire de contact du site.
        </p>
      </LegalSection>

      <LegalSection title="2. Hébergement">
        <p>
          Le site est hébergé par : <Placeholder>Nom de l'hébergeur</Placeholder><br />
          Adresse : <Placeholder>Adresse de l'hébergeur</Placeholder>
        </p>
      </LegalSection>

      <LegalSection title="3. Propriété intellectuelle">
        <p>
          L'ensemble du contenu de ce site (textes, visuels, maquettes, logo, structure) est la propriété exclusive
          de NXR Studio, sauf mention contraire. Toute reproduction, totale ou partielle, sans autorisation écrite
          préalable est interdite.
        </p>
        <p>
          Les projets présentés dans la section « Réalisations » sont des <strong className="text-white">projets de
          démonstration</strong> créés par NXR Studio et ne représentent pas des clients réels.
        </p>
      </LegalSection>

      <LegalSection title="4. Données personnelles">
        <p>
          Pour toute information concernant la collecte et le traitement de vos données personnelles, consultez notre{" "}
          <a href="/politique-confidentialite" className="text-[#2563FF] hover:underline">
            Politique de confidentialité & cookies
          </a>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
