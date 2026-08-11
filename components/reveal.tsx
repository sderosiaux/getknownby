"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds, applied via CSS variable. */
  delay?: number;
  /** Analytics event fired once when the element becomes visible. */
  viewEvent?: AnalyticsEvent;
  id?: string;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  viewEvent,
  id,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add("revealed");
            if (viewEvent) track(viewEvent);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [viewEvent]);

  return (
    <div
      ref={ref}
      id={id}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
