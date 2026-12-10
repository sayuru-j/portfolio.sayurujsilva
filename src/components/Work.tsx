import { ui, work } from "../data/portfolio.ts";
import { Icon } from "./Icon.tsx";

type EditionStory = (typeof work.stories)[number];

function StoryArticle({ story, lead = false }: { story: EditionStory; lead?: boolean }) {
  return (
    <article className={lead ? "story story-lead" : "story"} aria-labelledby={`${story.id}-title`}>
      <p className="kicker">{story.kicker}</p>
      <h3 id={`${story.id}-title`} className="story-headline">
        {story.headline}
      </h3>
      <p className="deck">{story.deck}</p>
      <figure className="plate">
        <div className={lead ? "plate-frame plate-wide" : "plate-frame"}>
          <img
            src={story.image.src}
            alt={story.image.alt}
            width={story.image.width}
            height={story.image.height}
            loading={lead ? "eager" : "lazy"}
            decoding="async"
          />
        </div>
        <figcaption>{story.image.caption}</figcaption>
      </figure>
      <div className={lead ? "story-split" : "story-stack"}>
        <div className="story-copy">
          {story.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="story-side">
          <h4 className="role-label">{ui.roleLabel}</h4>
          <ul className="role-list">
            {story.role.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ul className="tags" aria-label="Technologies">
            {story.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {story.href ? (
            <a className="more" href={story.href} target="_blank" rel="noreferrer noopener">
              {ui.readMore} <Icon name="arrow" />
              <span className="sr-only"> {ui.newTab}</span>
            </a>
          ) : (
            <p className="internal-label">{story.internalLabel}</p>
          )}
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const lead = work.stories.find((story) => story.id === work.leadId) ?? work.stories[0];
  const rest = work.stories.filter((story) => story.id !== lead.id);

  return (
    <section id="work" className="edition-section" aria-labelledby="work-title">
      <div className="reveal">
        <p className="kicker">{work.kicker}</p>
        <h2 id="work-title" className="section-title">
          {work.headline}
        </h2>
        <StoryArticle story={lead} lead />
      </div>
      <div className="story-grid">
        {rest.map((story) => (
          <div key={story.id} className="reveal">
            <StoryArticle story={story} />
          </div>
        ))}
      </div>
    </section>
  );
}
