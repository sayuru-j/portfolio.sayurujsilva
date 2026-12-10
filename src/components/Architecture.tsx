import { useState } from "react";
import { architecture, onegovernSplit, ui } from "../data/portfolio.ts";

function Box({
  numeral,
  title,
  detail,
  active,
  plain = false,
  onSelect,
}: {
  numeral: string;
  title: string;
  detail?: string;
  active: boolean;
  plain?: boolean;
  onSelect: (numeral: string) => void;
}) {
  return (
    <button
      type="button"
      className={active ? "box is-on" : "box"}
      aria-pressed={active}
      onClick={() => onSelect(numeral)}
    >
      {plain ? null : <span className="box-num">{numeral}</span>}
      {title}
      {detail ? <small>{detail}</small> : null}
    </button>
  );
}

export function Architecture() {
  const [step, setStep] = useState(architecture.sourcesNumeral);

  return (
    <section id="architecture" className="edition-section reveal reveal-stagger" aria-labelledby="arch-title">
      <p className="kicker">{architecture.kicker}</p>
      <h2 id="arch-title" className="section-title">
        {architecture.headline}
      </h2>
      <figure className="explainer">
        <div className="diagram" role="group" aria-label={ui.diagramLabel}>
          <p className="step-index">{architecture.sourcesNumeral}</p>
          <div className="sources">
            {architecture.sources.map((source) => (
              <Box
                key={source.title}
                numeral={architecture.sourcesNumeral}
                title={source.title}
                plain
                active={step === architecture.sourcesNumeral}
                onSelect={setStep}
              />
            ))}
          </div>
          <div className="v-arrow" />
          <Box {...architecture.flow[0]} active={step === architecture.flow[0].numeral} onSelect={setStep} />
          <div className="v-arrow" />
          <Box {...architecture.flow[1]} active={step === architecture.flow[1].numeral} onSelect={setStep} />
          <div className="v-arrow" />
          <div className="arch-row">
            <Box {...architecture.flow[2]} active={step === architecture.flow[2].numeral} onSelect={setStep} />
            <div className="side">
              <div className="h-arrow" />
              <Box {...architecture.side} active={step === architecture.side.numeral} onSelect={setStep} />
            </div>
          </div>
          <div className="v-arrow v-arrow-store" />
          <Box {...architecture.store} active={step === architecture.store.numeral} onSelect={setStep} />
        </div>
        <figcaption>
          <ol className="caption-list">
            {architecture.captions.map((caption) => {
              const on = step === caption.numeral;
              return (
                <li key={caption.numeral} className={on ? "is-on" : undefined}>
                  <button type="button" aria-pressed={on} onClick={() => setStep(caption.numeral)}>
                    <span className="cap-num">{caption.numeral}</span>
                    {caption.text}
                  </button>
                </li>
              );
            })}
          </ol>
        </figcaption>
      </figure>
      <div className="split">
        <p className="kicker">{onegovernSplit.kicker}</p>
        <h3 className="split-title">{onegovernSplit.headline}</h3>
        <ol className="service-map" aria-label={ui.splitLabel}>
          {onegovernSplit.services.map((service, index) => (
            <li key={service.title}>
              <span className="cap-num">{index + 1}</span>
              <h4>{service.title}</h4>
              <p>{service.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
