import { useLayoutEffect, useRef } from "react";

export function useCardStack<T extends HTMLElement = HTMLDivElement>() {
  const stack = useRef<T>(null);

  useLayoutEffect(() => {
    if (!stack.current || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        const height = entry.borderBoxSize?.[0]?.blockSize ?? card.offsetHeight;
        card.style.setProperty("--card-height", `${height}px`);
      }
    });
    for (const card of Array.from(stack.current.children)) {
      observer.observe(card, { box: "border-box" });
    }
    return () => observer.disconnect();
  }, []);

  return stack;
}
