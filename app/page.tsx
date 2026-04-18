"use client";

import { useEffect } from "react";
import Header from "@/components/hardtek/header";
import Hero from "@/components/hardtek/hero";
import QuickQuote from "@/components/hardtek/quick-quote";
import Services from "@/components/hardtek/services";
import About from "@/components/hardtek/about";
import Testimonials from "@/components/hardtek/testimonials";
import Contact from "@/components/hardtek/contact";
import Footer from "@/components/hardtek/footer";
import FloatingWhatsApp from "@/components/hardtek/floating-whatsapp";

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  useReveal();

  return (
    <div className="min-h-screen bg-[#0d0907] text-[#faf4ec]">
      <Header />
      <main>
        <Hero />
        <QuickQuote />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
