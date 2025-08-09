import React, { useEffect, useRef, useState, ReactNode } from "react";

interface SlideProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Slide({ children, ...rest }: SlideProps) {
  return (
    <div className="carousel-slide" {...rest}>
      {children}
    </div>
  );
}

interface CarouselProps {
  children: ReactNode[] | ReactNode;
  autoplay?: boolean;
  autoplaySpeed?: number;
}

export default function Carousel({
  children,
  autoplay = true,
  autoplaySpeed = 3000,
}: CarouselProps) {
  const slides = React.Children.toArray(children);
  const length = slides.length;
  if (length === 0) return null;
  if (length === 1) return <div className="carousel">{slides[0]}</div>;

  // Stitching technique: duplicate first and last slide
  const arranged = [slides[length - 1], ...slides, slides[0]];
  const [index, setIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const transitionRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const goTo = (nextIndex: number, withTransition = true) => {
    setIsTransitioning(withTransition);
    setIndex(nextIndex);
  };
  const next = () => goTo(index + 1, true);
  const prev = () => goTo(index - 1, true);

  useEffect(() => {
    if (index === arranged.length - 1) {
      // Scroll naturally into first slide, then snap without jump
      setTimeout(() => {
        setIsTransitioning(false);
        setIndex(1);
      }, 400);
    }
    if (index === 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setIndex(length);
      }, 400);
    }
  }, [index, arranged.length, length]);

  useEffect(() => {
    if (!isTransitioning && transitionRef.current) {
      transitionRef.current = setTimeout(() => setIsTransitioning(true), 20);
    }
    return () => {
      if (transitionRef.current) clearTimeout(transitionRef.current);
    };
  }, [isTransitioning]);

  useEffect(() => {
    if (!autoplay || autoplaySpeed <= 0) return;
    if (isPaused) return;
    const id = setInterval(() => next(), autoplaySpeed);
    return () => clearInterval(id);
  }, [index, autoplay, autoplaySpeed, isPaused]);

  useEffect(() => {
    let startX = 0;
    let deltaX = 0;
    const el = containerRef.current;
    if (!el) return;

    function onStart(e: TouchEvent | MouseEvent) {
      startX = "touches" in e ? e.touches[0].clientX : e.clientX;
      deltaX = 0;
      setIsPaused(true);
    }
    function onMove(e: TouchEvent | MouseEvent) {
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      deltaX = x - startX;
    }
    function onEnd() {
      setIsPaused(false);
      if (Math.abs(deltaX) > 50) {
        if (deltaX > 0) prev();
        else next();
      }
      startX = 0;
      deltaX = 0;
    }

    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchmove", onMove, { passive: true });
    el.addEventListener("touchend", onEnd);
    el.addEventListener("mousedown", onStart);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);

    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
      el.removeEventListener("mousedown", onStart);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onEnd);
    };
  }, [index]);

  return (
    <div
      className="carousel"
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className={`carousel-track ${isTransitioning ? "is-transitioning" : "no-transition"}`}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {arranged.map((s, i) => (
          <div key={i} className="carousel-track-slide">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
