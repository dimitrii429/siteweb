import { PageLayout } from "@/components/nxr/PageLayout";
import { Pricing } from "@/components/nxr/Pricing";
import { Faq } from "@/components/nxr/Faq";
import { CtaBand } from "@/components/nxr/CtaBand";

export default function TarifsPage() {
  return (
    <PageLayout title="Tarifs — NXR Studio">
      <Pricing />
      <Faq />
      <CtaBand />
    </PageLayout>
  );
}
