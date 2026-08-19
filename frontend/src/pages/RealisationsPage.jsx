import { PageLayout } from "@/components/nxr/PageLayout";
import { Portfolio } from "@/components/nxr/Portfolio";
import { BrandMarquee } from "@/components/nxr/BrandMarquee";
import { CtaBand } from "@/components/nxr/CtaBand";

export default function RealisationsPage() {
  return (
    <PageLayout title="Réalisations — NXR Studio">
      <Portfolio />
      <BrandMarquee />
      <CtaBand />
    </PageLayout>
  );
}
