"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  className?: string;
}

export function FadeIn({ children, className = "" }: FadeInProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  // Start as true so server HTML and initial client HTML match (no hydration mismatch).
  // Sections that are already in the viewport show immediately; sections below the fold
  // are faded in by the IntersectionObserver after hydration.
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    // If already visible in viewport, keep visible immediately.
    if (rect.top <= window.innerHeight + 60) {
      setVisible(true);
      return;
    }

    // For below-the-fold sections, reset to hidden then animate in.
    setVisible(false);

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "80px 0px 80px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fade-in-section ${!mounted || visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
