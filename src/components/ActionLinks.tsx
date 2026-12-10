import { links, ui } from "../data/portfolio.ts";
import { Icon } from "./Icon.tsx";

type ActionLinksProps = {
  showEmail?: boolean;
};

export function ActionLinks({ showEmail = false }: ActionLinksProps) {
  return (
    <div className="actions">
      {showEmail ? (
        <a className="btn" href={`mailto:${links.email}`}>
          <span className="btn-label">
            <Icon name="mail" />
            Email
          </span>
          <span className="btn-sub">{links.email}</span>
        </a>
      ) : null}
      <a className="btn" href={links.cv} download="Sayuru-J-Silva-CV.pdf">
        <span className="btn-label">
          <Icon name="download" />
          Download CV
        </span>
        <span className="btn-sub">{links.cvLabel}</span>
      </a>
      <a className="btn" href={links.github} target="_blank" rel="noreferrer noopener">
        <span className="btn-label">
          <Icon name="github" />
          GitHub
        </span>
        <span className="btn-sub">{links.githubLabel}</span>
        <span className="sr-only"> {ui.newTab}</span>
      </a>
      <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer noopener">
        <span className="btn-label">
          <Icon name="linkedin" />
          LinkedIn
        </span>
        <span className="btn-sub">{links.linkedinLabel}</span>
        <span className="sr-only"> {ui.newTab}</span>
      </a>
    </div>
  );
}
