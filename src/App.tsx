import { Contact } from "./components/Contact.tsx";
import { Footer } from "./components/Footer.tsx";
import { Architecture } from "./components/Architecture.tsx";
import { Lead } from "./components/Lead.tsx";
import { Masthead } from "./components/Masthead.tsx";
import { Skills } from "./components/Skills.tsx";
import { Stats } from "./components/Stats.tsx";
import { Ticker } from "./components/Ticker.tsx";
import { Work } from "./components/Work.tsx";
import { ui } from "./data/portfolio.ts";
import { useReveal } from "./hooks/useReveal.ts";

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip" href="#front">
        {ui.skip}
      </a>
      <div className="grain" aria-hidden="true" />
      <Masthead />
      <main className="page">
        <Lead />
        <Stats />
        <Work />
        <Architecture />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Ticker />
    </>
  );
}
