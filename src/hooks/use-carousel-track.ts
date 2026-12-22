import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

const GAP = 16;

/**
 * Scroll behaviour for a horizontal card slider: tracks whether the track can
 * still scroll in each direction, which card is currently leading, slides one
 * card at a time, and supports the arrow keys. Pass the same `trackRef` to the
 * scroll container and use `updateArrows` on lazily loaded card media so the
 * arrows and dots refresh once images have their final size.
 */
export function useCarouselTrack(itemSelector = "article") {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState<[boolean, boolean]>([false, true]);
  const [active, setActive] = useState(0);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setCanScroll([track.scrollLeft > 4, track.scrollLeft < max - 4]);
    const cards = track.querySelectorAll<HTMLElement>(itemSelector);
    if (cards.length) {
      const step = (cards[0]?.getBoundingClientRect().width ?? 0) + GAP || 1;
      const atEnd = track.scrollLeft >= max - 4;
      setActive(
        atEnd
          ? cards.length - 1
          : Math.min(cards.length - 1, Math.max(0, Math.round(track.scrollLeft / step))),
      );
    }
  }, [itemSelector]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateArrows();
    track.addEventListener("scroll", updateArrows, { passive: true });
    const observer = new ResizeObserver(updateArrows);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", updateArrows);
      observer.disconnect();
    };
  }, [updateArrows]);

  const slide = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.querySelector<HTMLElement>(itemSelector);
      const step = card ? card.getBoundingClientRect().width + GAP : track.clientWidth;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollBy({ left: direction * step, behavior: reduced ? "auto" : "smooth" });
    },
    [itemSelector],
  );

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.querySelectorAll<HTMLElement>(itemSelector)[index];
      if (!card) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollBy({
        left: card.getBoundingClientRect().left - track.getBoundingClientRect().left,
        behavior: reduced ? "auto" : "smooth",
      });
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

  return { trackRef, canScroll, slide, goTo, updateArrows, onKeyDown, active };
}

export const carouselTrackClass =
  "scrollbar-none grid auto-cols-[100%] grid-flow-col touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-2 sm:auto-cols-[calc((100%_-_1rem)/2)]";

export const carouselArrowClass =
  "grid size-10 place-items-center rounded-full border border-card-line bg-arrow-surface text-accent shadow-soft transition-colors hover:border-card-line-strong hover:text-primary active:border-press-fill active:bg-press-fill active:text-press-fill-foreground disabled:pointer-events-none disabled:opacity-40";

export const carouselDotClass =
  "size-2 rounded-full bg-dot-surface transition-all duration-300 active:bg-press-fill";

export const carouselDotActiveClass =
  "h-2 w-6 rounded-full bg-accent transition-all duration-300 active:bg-foreground";
