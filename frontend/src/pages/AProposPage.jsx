import { PageLayout } from "@/components/nxr/PageLayout";
import { WhyUs } from "@/components/nxr/WhyUs";
import { Stats } from "@/components/nxr/Stats";
import { Process } from "@/components/nxr/Process";
import { CtaBand } from "@/components/nxr/CtaBand";

export default function AProposPage() {
  return (
    <PageLayout title="À propos — NXR Studio">
      <WhyUs />
      <Stats />
      <Process />
      <CtaBand />
    </PageLayout>
  );
}
