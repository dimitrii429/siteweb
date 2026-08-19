import { PageLayout } from "@/components/nxr/PageLayout";
import { Services } from "@/components/nxr/Services";
import { Process } from "@/components/nxr/Process";
import { Pricing } from "@/components/nxr/Pricing";
import { Faq } from "@/components/nxr/Faq";
import { CtaBand } from "@/components/nxr/CtaBand";

export default function ServicesPage() {
  return (
    <PageLayout title="Services — NXR Studio">
      <Services />
      <Process />
      <Pricing />
      <Faq />
      <CtaBand />
    </PageLayout>
  );
}
