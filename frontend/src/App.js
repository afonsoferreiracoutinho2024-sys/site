import { useEffect } from "react";
import "./App.css";
import { Toaster } from "sonner";
import { LanguageProvider } from "./contexts/LanguageContext";
import useReveal from "./hooks/useReveal";
import Header from "./components/Header";
import Hero from "./components/Hero";
import QuickQuote from "./components/QuickQuote";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

function Site() {
  useReveal();

  useEffect(() => {
    document.title = "Hardtek · Solutions informatiques rapides et fiables";
  }, []);

  return (
    <div className="App" data-testid="hardtek-app">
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
      <Toaster
        theme="dark"
        position="top-right"
        toastOptions={{
          style: {
            background: "#18181b",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#fafafa",
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}
