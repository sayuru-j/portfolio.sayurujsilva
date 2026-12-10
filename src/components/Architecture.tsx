import { architecture, ui } from "../data/portfolio.ts";

function Box({ numeral, title, detail }: { numeral: string; title: string; detail?: string }) {
  return (
    <p className="box">
      <span className="box-num">{numeral}</span>
      {title}
      {detail ? <small>{detail}</small> : null}
    </p>
  );
}

export function Architecture() {
  return (
    <section id="architecture" className="edition-section reveal reveal-stagger" aria-labelledby="arch-title">
      <p className="kicker">{architecture.kicker}</p>
      <h2 id="arch-title" className="section-title">
        {architecture.headline}
      </h2>
      <figure className="explainer">
        <div className="diagram" aria-hidden="true">
          <p className="step-index">{architecture.sourcesNumeral}</p>
          <div className="sources">
            {architecture.sources.map((source) => (
              <p key={source.title} className="box">
                {source.title}
              </p>
            ))}
          </div>
          <div className="v-arrow" />
          <Box {...architecture.flow[0]} />
          <div className="v-arrow" />
          <Box {...architecture.flow[1]} />
          <div className="v-arrow" />
          <div className="arch-row">
            <Box {...architecture.flow[2]} />
            <div className="side">
              <div className="h-arrow" />
              <Box {...architecture.side} />
            </div>
          </div>
          <div className="v-arrow v-arrow-store" />
          <Box {...architecture.store} />
        </div>
        <figcaption>
          <span className="sr-only">{ui.diagramLabel}</span>
          <ol className="caption-list">
            {architecture.captions.map((caption) => (
              <li key={caption.numeral}>
                <span className="cap-num">{caption.numeral}</span>
                {caption.text}
              </li>
            ))}
          </ol>
        </figcaption>
      </figure>
    </section>
  );
}
