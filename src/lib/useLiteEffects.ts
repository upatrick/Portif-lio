import { useSyncExternalStore } from "react";

const media = window.matchMedia(
  "(max-width: 767px), (pointer: coarse), (prefers-reduced-motion: reduce)",
);
const subscribe = (callback: () => void) => {
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

export default function useLiteEffects() {
  return useSyncExternalStore(subscribe, () => media.matches, () => true);
}
