import { useState } from "react";
import { edition, nav, ui } from "../data/portfolio.ts";
import { useActiveSection } from "../hooks/useActiveSection.ts";
import { useTheme } from "../hooks/useTheme.ts";

function isoDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function dateline(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function Masthead() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection();
  const dark = theme === "dark";
  const [today] = useState(() => new Date());

  return (
    <header className="masthead">
      <div className="nameplate">
      <div className="page">
        <div className="meta-row">
          <p>{edition.metaLeft}</p>
          <div className="meta-right">
            <p>{edition.metaRight}</p>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggle}
              aria-pressed={dark}
              aria-label={dark ? ui.themeToLight : ui.themeToDark}
            >
              {dark ? ui.themeLight : ui.themeDark}
            </button>
          </div>
        </div>
        <p className="paper-name">{edition.name}</p>
        <h1 className="masthead-title">{edition.person}</h1>
        <p className="mast-role">{edition.role}</p>
        <ul className="cap-row" aria-label="Capabilities">
          {edition.capabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mast-pitch">{edition.pitch}</p>
        <p className="dateline">
          <time dateTime={isoDate(today)}>{dateline(today)}</time>
        </p>
        <hr className="rule-double" />
      </div>
      </div>
      <nav className="nav-bar" aria-label={ui.navLabel}>
        <div className="page nav-inner">
          {nav.map((item, index) => (
            <span key={item.id} className="nav-item">
              {index > 0 ? (
                <span className="nav-dot" aria-hidden="true">
                  ·
                </span>
              ) : null}
              <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>
                {item.label}
              </a>
            </span>
          ))}
        </div>
      </nav>
    </header>
  );
}
