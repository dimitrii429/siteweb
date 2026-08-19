import { useEffect } from "react";
import Lenis from "lenis";
import { Header } from "./Header";
import { Footer } from "./Footer";

export const PageLayout = ({ title, padTop = true, children }) => {
  useEffect(() => {
    if (title) document.title = title;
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
  }, [title]);

  return (
    <>
      <Header />
      <main className={padTop ? "pt-20" : ""}>{children}</main>
      <Footer />
    </>
  );
};
