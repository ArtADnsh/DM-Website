import { useRef } from "react";
import type { RefObject } from "react";
import { useScrollIndicator } from "../../hooks/useScrollIndicator";

interface ScrollIndicatorProps {
  scrollRef: RefObject<HTMLElement | null>;
  contentKey: string;
  trackClassName: string;
  thumbClassName: string;
}

/** Decorative indicator; scrolling updates its DOM without rendering the page. */
function ScrollIndicator({ scrollRef, contentKey, trackClassName, thumbClassName }: ScrollIndicatorProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useScrollIndicator(scrollRef, trackRef, thumbRef, contentKey);

  return (
    <div ref={trackRef} className={trackClassName} hidden aria-hidden="true">
      <div ref={thumbRef} className={thumbClassName} />
    </div>
  );
}

export default ScrollIndicator;
