import { contact } from "../data/portfolio.ts";
import { ActionLinks } from "./ActionLinks.tsx";

export function Contact() {
  return (
    <section id="contact" className="edition-section reveal" aria-labelledby="contact-title">
      <div className="letters">
        <p className="kicker">{contact.kicker}</p>
        <h2 id="contact-title" className="section-title">
          {contact.headline}
        </h2>
        <p className="letters-note">{contact.note}</p>
        <ActionLinks showEmail />
      </div>
    </section>
  );
}
