import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FocusEvent } from "react";
import type { GalleryPhoto } from "../../data/homeContent";
import {
  ImageIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  BulletIcon,
} from "../icons";
import styles from "./ClassroomGallery.module.css";

const SLIDE_DURATION = 4000;

type GalleryEntry = Omit<GalleryPhoto, "src"> & { src?: string | null };

interface ClassroomGalleryProps {
  gallery?: readonly GalleryEntry[];
}

interface SlideState {
  currentSlide: number;
  cycle: number;
}

type GalleryStyle = CSSProperties & {
  "--slide-duration"?: string;
  "--ring-circumference"?: number;
};

function PhotoPlaceholder({ label }: Pick<GalleryPhoto, "label">) {
  return (
    <div className={styles.photoPlaceholder} aria-hidden="true">
      <ImageIcon />
      <span>{label}</span>
    </div>
  );
}

function ClassroomGallery({ gallery = [] }: ClassroomGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasGallery = gallery.length > 0;
  const [isInView, setIsInView] = useState(
    () => !("IntersectionObserver" in window),
  );
  const [{ currentSlide, cycle }, setSlide] = useState<SlideState>({
    currentSlide: 0,
    cycle: 0,
  });

  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isHidden, setIsHidden] = useState(() => document.hidden);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onMotionChange = () => setReducedMotion(media.matches);
    const onVisibilityChange = () => setIsHidden(document.hidden);

    media.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      media.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    // Keep autoplay available in browsers without IntersectionObserver.
    if (!("IntersectionObserver" in window)) {
      return undefined;
    }

    let active = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (active && entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(container);

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [hasGallery]);

  const isPaused =
    !isInView ||
    isHovered ||
    isFocused ||
    isHidden ||
    reducedMotion ||
    gallery.length <= 1;

  const handleNextSlide = () => {
    setSlide((previous) => ({
      currentSlide: (previous.currentSlide + 1) % gallery.length,
      cycle: previous.cycle + 1,
    }));
  };

  const handlePrevSlide = () => {
    setSlide((previous) => ({
      currentSlide:
        (previous.currentSlide - 1 + gallery.length) % gallery.length,
      cycle: previous.cycle + 1,
    }));
  };

  const handleDotClick = (currentSlide: number) => {
    setSlide((previous) => ({
      currentSlide,
      cycle: previous.cycle + 1,
    }));
  };

  const handleProgressEnd = () => {
    if (!isPaused) handleNextSlide();
  };

  if (!gallery.length) return null;

  return (
    <div
      ref={containerRef}
      className={styles.slideshowContainer}
      data-paused={isPaused}
      style={{ "--slide-duration": `${SLIDE_DURATION}ms` } as GalleryStyle}
      role="group"
      aria-roledescription="carousel"
      aria-label="Classroom photos"
      // Touch taps also fire mouse events; only a real mouse should pause.
      onPointerEnter={(event) => setIsHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setIsHovered(false)}
      // Clicking an arrow leaves focus on it; only keyboard focus should pause.
      onFocusCapture={(event: FocusEvent<HTMLDivElement>) => {
        if (event.target.matches(":focus-visible")) setIsFocused(true);
      }}
      onBlurCapture={(event: FocusEvent<HTMLDivElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      {gallery.map((photo, index) => (
        <figure
          key={photo.id}
          className={`${styles.slide} ${index === currentSlide ? styles.activeSlide : ""
            }`}
          aria-hidden={index !== currentSlide}
        >
          {photo.src ? (
            <img
              src={photo.src}
              alt={photo.alt}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          ) : (
            <PhotoPlaceholder label={photo.label} />
          )}
        </figure>
      ))}

      {gallery.length > 1 && (
        <>
          <button
            className={`${styles.carouselArrow} ${styles.prevArrow}`}
            onClick={handlePrevSlide}
            aria-label="Previous slide"
          >
            <ChevronLeftIcon />
          </button>

          <button
            className={`${styles.carouselArrow} ${styles.nextArrow}`}
            onClick={handleNextSlide}
            aria-label="Next slide"
          >
            <ChevronRightIcon />
          </button>

          <div className={styles.seniorPillContainer}>
            {gallery.map((_, idx) => {
              const isActive = idx === currentSlide;
              const ringRadius = 8;
              const circumference = 2 * Math.PI * ringRadius;

              return (
                <button
                  key={idx}
                  className={`${styles.circleBulletBtn} ${isActive ? styles.activeCircleBullet : ""
                    }`}
                  onClick={() => handleDotClick(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <BulletIcon
                    key={isActive ? cycle : "inactive"}
                    className={styles.bulletSvg}
                    style={{ "--ring-circumference": circumference } satisfies GalleryStyle}
                    onAnimationEnd={isActive ? handleProgressEnd : undefined}
                    isActive={isActive}
                    ringRadius={ringRadius}
                    circumference={circumference}
                    strokeDashoffset={circumference}
                    centerDotClassName={styles.centerDot}
                  />
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default ClassroomGallery;
