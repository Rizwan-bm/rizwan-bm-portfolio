import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

const GAP = 16;

/**
 * Scroll behaviour for a horizontal card slider: tracks whether the track can
 * still scroll in each direction, slides one card at a time, and supports the
 * arrow keys. Pass the same `trackRef` to the scroll container and use
 * `updateArrows` on lazily loaded card media so the arrows refresh once images
 * have their final size.
 */
export function useCarouselTrack(itemSelector = "article") {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState<[boolean, boolean]>([false, true]);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setCanScroll([track.scrollLeft > 4, track.scrollLeft < max - 4]);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateArrows();
    track.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      track.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  const slide = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.querySelector<HTMLElement>(itemSelector);
      const step = card ? card.clientWidth + GAP : track.clientWidth * 0.8;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollBy({ left: direction * step, behavior: reduced ? "auto" : "smooth" });
    },
    [itemSelector],
  );

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        slide(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        slide(-1);
      }
    },
    [slide],
  );

  return { trackRef, canScroll, slide, updateArrows, onKeyDown };
}

export const carouselTrackClass =
  "scrollbar-none -mx-1 flex touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-1 pt-2 pb-4";

export const carouselArrowClass =
  "grid size-10 place-items-center rounded-full border border-border bg-background/80 text-foreground shadow-card transition-colors hover:border-ring hover:text-primary disabled:pointer-events-none disabled:opacity-40";
