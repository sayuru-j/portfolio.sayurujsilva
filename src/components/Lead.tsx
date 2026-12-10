import { edition } from "../data/portfolio.ts";
import { ActionLinks } from "./ActionLinks.tsx";

export function Lead() {
  return (
    <section id="front" className="edition-section" aria-labelledby="lead-title">
      <p className="kicker">{edition.kicker}</p>
      <h2 id="lead-title" className="splash">
        {edition.headline}
      </h2>
      <p className="byline">{edition.byline}</p>
      <div className="lead-grid">
        <div className="lead-main">
          <div className="lead-copy">
            {edition.lead.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ActionLinks />
        </div>
        <figure className="portrait">
          <div className="plate-frame plate-portrait">
            <img
              src={edition.portrait.src}
              alt={edition.portrait.alt}
              width={edition.portrait.width}
              height={edition.portrait.height}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <figcaption>{edition.portrait.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
