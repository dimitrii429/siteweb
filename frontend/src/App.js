import { useEffect } from "react";
import Lenis from "lenis";
import "@/App.css";
import { Toaster } from "sonner";
import { Header } from "@/components/nxr/Header";
import { Hero } from "@/components/nxr/Hero";
import { Stats } from "@/components/nxr/Stats";
import { Services } from "@/components/nxr/Services";
import { WhyUs } from "@/components/nxr/WhyUs";
import { Portfolio } from "@/components/nxr/Portfolio";
import { BrandMarquee } from "@/components/nxr/BrandMarquee";
import { Process } from "@/components/nxr/Process";
import { Pricing } from "@/components/nxr/Pricing";
import { Faq } from "@/components/nxr/Faq";
import { Contact } from "@/components/nxr/Contact";
import { Footer } from "@/components/nxr/Footer";

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="App bg-[#050505]">
      <div className="noise-overlay" />
      <Toaster position="top-center" theme="dark" richColors />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyUs />
        <Portfolio />
        <BrandMarquee />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
