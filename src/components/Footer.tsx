import { useState } from "react";
import { ui } from "../data/portfolio.ts";

export function Footer() {
  const [year] = useState(() => new Date().getFullYear());

  return (
    <footer className="colophon">
      <div className="page">
        <p>
          © {year} {ui.copyrightName} · {ui.footerNote}
        </p>
      </div>
    </footer>
  );
}
