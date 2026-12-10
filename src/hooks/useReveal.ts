import { useLayoutEffect } from "react";

export function useReveal() {
  useLayoutEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );

    nodes.forEach((node) => {
      const top = node.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.92) {
        node.classList.add("is-in");
      } else {
        node.classList.add("will-reveal");
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, []);
}
