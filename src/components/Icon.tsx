type IconName = "mail" | "download" | "github" | "linkedin" | "arrow";

export function Icon({ name }: { name: IconName }) {
  if (name === "github" || name === "linkedin") {
    return (
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        {name === "github" ? (
          <path
            fill="currentColor"
            d="M12 .5C5.65.5.5 5.65.5 12.04c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12.04C23.5 5.65 18.35.5 12 .5z"
          />
        ) : (
          <path
            fill="currentColor"
            d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.05c.53-1 1.84-2.1 3.79-2.1 4.05 0 4.8 2.67 4.8 6.14V24h-4v-6.8c0-1.62-.03-3.7-2.25-3.7-2.25 0-2.6 1.76-2.6 3.58V24h-4V8.5z"
          />
        )}
      </svg>
    );
  }

  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "mail" ? (
        <>
          <rect x="3" y="5" width="18" height="14" />
          <path d="M3 7l9 7 9-7" />
        </>
      ) : null}
      {name === "download" ? (
        <>
          <path d="M12 4v11" />
          <path d="M7 11l5 5 5-5" />
          <path d="M5 20h14" />
        </>
      ) : null}
      {name === "arrow" ? (
        <>
          <path d="M7 17L17 7" />
          <path d="M9 7h8v8" />
        </>
      ) : null}
    </svg>
  );
}
