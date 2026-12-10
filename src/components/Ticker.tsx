import { ticker, ui } from "../data/portfolio.ts";

export function Ticker() {
  const line = ticker.join("   ◆   ");

  return (
    <div className="ticker" role="region" aria-label={ui.tickerLabel}>
      <p className="sr-only">{line}</p>
      <div className="ticker-track" aria-hidden="true">
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  );
}
