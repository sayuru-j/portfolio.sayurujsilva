import { stats, statsHeading } from "../data/portfolio.ts";

export function Stats() {
  return (
    <section className="edition-section reveal reveal-stagger" aria-labelledby="stats-title">
      <div className="panel">
        <h2 id="stats-title" className="panel-title">
          {statsHeading}
        </h2>
        <dl className="stat-grid">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="stat-value">
                {stat.value}
                {stat.unit ? <span className="stat-unit">{stat.unit}</span> : null}
              </dd>
              <dt className="stat-label">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
