import { LegalLayout, LegalSection } from "@/components/nxr/LegalLayout";

export default function PolitiqueConfidentialite() {
  return (
    <LegalLayout title="Politique de confidentialité & cookies" updated="Juin 2026">
      <LegalSection title="1. Cookies utilisés sur ce site">
        <p>
          Le site NXR Studio n'utilise <strong className="text-white">aucun cookie publicitaire, de suivi ou de profilage</strong>.
          Aucun outil de mesure d'audience tiers (type Google Analytics, Meta Pixel, etc.) n'est installé.
        </p>
        <p>
          Seuls des cookies ou stockages <strong className="text-white">strictement techniques</strong> peuvent être déposés :
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-white">Cookies de session sécurisée</strong> — utilisés uniquement pour l'accès à
            l'espace d'administration privé du site (non concernés pour les visiteurs).
          </li>
          <li>
            <strong className="text-white">Stockage local du navigateur</strong> — utilisé pour le bon fonctionnement
            technique du site, sans aucune collecte de données personnelles.
          </li>
        </ul>
        <p>
          Ces éléments étant strictement nécessaires au fonctionnement du site, ils sont exemptés de consentement
          conformément aux recommandations de la CNIL. C'est pourquoi aucune bannière de cookies n'est affichée.
        </p>
      </LegalSection>

      <LegalSection title="2. Données collectées via le formulaire de contact">
        <p>
          Lorsque vous envoyez une demande de devis via le formulaire de contact, les informations suivantes sont
          collectées : nom, prénom, entreprise (facultatif), email, téléphone (facultatif), type d'activité,
          type de projet, budget approximatif et votre message.
        </p>
        <p>
          Ces données sont utilisées <strong className="text-white">uniquement pour répondre à votre demande</strong> et
          ne sont ni revendues, ni transmises à des tiers à des fins commerciales.
        </p>
      </LegalSection>

      <LegalSection title="3. Durée de conservation">
        <p>
          Les demandes de devis sont conservées le temps nécessaire au traitement de votre demande et au suivi
          commercial associé, puis supprimées.
        </p>
      </LegalSection>

      <LegalSection title="4. Vos droits">
        <p>
          Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès,
          de rectification, d'opposition et de suppression de vos données personnelles. Pour exercer ces droits,
          contactez-nous via le formulaire de contact du site.
        </p>
      </LegalSection>

      <LegalSection title="5. Sécurité">
        <p>
          NXR Studio met en œuvre des mesures techniques appropriées pour protéger vos données : connexion chiffrée
          (HTTPS), accès restreint aux demandes reçues et protection anti-spam du formulaire.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
