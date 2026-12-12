"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SignatureProps {
  className?: string;
  viewport?: { amount?: number };
}

export function Signature({ className, viewport }: SignatureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = svgRef.current;
    if (!node) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const id = window.requestAnimationFrame(() => setDrawn(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDrawn(true);
        observer.disconnect();
      },
      { threshold: viewport?.amount ?? 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [viewport?.amount]);

  return (
    <svg
      ref={svgRef}
      width="115"
      height="63"
      viewBox="0 0 115 63"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M6 12L20 48L36 10M44 28L42 46M46 18L46.1 18M56 28L52 54Q49 62 42 58M58 18L58.1 18M76 30Q64 26 63 38Q64 48 74 40L77 29L76 46M86 29L93 44M104 28L90 59"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={drawn ? 0 : 1}
        className={cn(
          "no-js-visible signature-path motion-safe:transition-[stroke-dashoffset,opacity] motion-safe:duration-[2000ms] motion-safe:ease-in-out motion-reduce:transition-none",
          drawn ? "opacity-100" : "opacity-80",
        )}
      />
    </svg>
  );
}
