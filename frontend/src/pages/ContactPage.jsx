import { PageLayout } from "@/components/nxr/PageLayout";
import { Contact } from "@/components/nxr/Contact";
import { Faq } from "@/components/nxr/Faq";

export default function ContactPage() {
  return (
    <PageLayout title="Contact — NXR Studio">
      <Contact />
      <Faq />
    </PageLayout>
  );
}
