"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Content is visible without JS; only below-the-fold blocks get a fade-up. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    setHidden(true);
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setHidden(false); io.disconnect(); } });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${hidden ? "reveal-hidden" : ""} ${className}`}>{children}</div>;
}
