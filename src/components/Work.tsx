import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ui, work } from "../data/portfolio.ts";
import { Icon } from "./Icon.tsx";
import { ProductView } from "./ProductView.tsx";

type EditionStory = (typeof work.stories)[number];

function StoryArticle({ story, lead = false }: { story: EditionStory; lead?: boolean }) {
  return (
    <article className={lead ? "story story-lead" : "story"} aria-labelledby={`${story.id}-title`}>
      <p className="kicker">{story.kicker}</p>
      <h3 id={`${story.id}-title`} className="story-headline">
        {story.headline}
      </h3>
      <p className="deck">{story.deck}</p>
      {story.embed ? (
        <ProductView embed={story.embed} label={story.headline} />
      ) : story.image ? (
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
      ) : null}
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
  const stories = work.stories;
  const [openId, setOpenId] = useState<string>(work.leadId);
  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const skipScroll = useRef(true);
  const story = stories.find((item) => item.id === openId) ?? stories[0];

  useEffect(() => {
    if (skipScroll.current) {
      skipScroll.current = false;
      return;
    }
    panelRef.current?.scrollIntoView({ block: "nearest" });
  }, [openId]);

  function onTabsKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = stories.findIndex((item) => item.id === story.id);
    const next = event.key === "ArrowRight" ? (index + 1) % stories.length : (index - 1 + stories.length) % stories.length;
    const id = stories[next].id;
    setOpenId(id);
    listRef.current?.querySelector<HTMLButtonElement>(`#tab-${id}`)?.focus();
  }

  return (
    <section id="work" className="edition-section" aria-labelledby="work-title">
      <div className="reveal">
        <p className="kicker">{work.kicker}</p>
        <h2 id="work-title" className="section-title">
          {work.headline}
        </h2>
        <p className="work-note">{work.note}</p>
        <div
          className="story-index"
          role="tablist"
          aria-label={ui.storyTabs}
          ref={listRef}
          onKeyDown={onTabsKeyDown}
        >
          {stories.map((item) => {
            const selected = item.id === story.id;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setOpenId(item.id)}
              >
                {item.name}
              </button>
            );
          })}
        </div>
        <div
          id={`panel-${story.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${story.id}`}
          ref={panelRef}
        >
          <StoryArticle story={story} lead={story.id === work.leadId} />
        </div>
      </div>
    </section>
  );
}
