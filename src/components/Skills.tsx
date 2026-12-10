import { skills, ui } from "../data/portfolio.ts";

export function Skills() {
  return (
    <section id="skills" className="edition-section reveal reveal-stagger" aria-labelledby="skills-title">
      <p className="kicker">{skills.kicker}</p>
      <h2 id="skills-title" className="section-title">
        {skills.headline}
      </h2>
      <div className="classifieds">
        {skills.columns.map((column) => (
          <section key={column.title} aria-labelledby={`skill-${column.title}`}>
            <h3 id={`skill-${column.title}`}>{column.title}</h3>
            <ul>
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="cert-box">
        <h3>{ui.certificationsHeading}</h3>
        <ul>
          {skills.certifications.map((item) => (
            <li key={item.name}>
              <span>{item.name}</span>
              <span className="cert-detail">{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
