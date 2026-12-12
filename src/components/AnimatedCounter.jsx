import React, { useEffect, useRef, useState } from "react";

export default function AnimatedCounter({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || Number.isNaN(Number(value))) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const target = Number(value);
          const duration = 900;
          const start = performance.now();

          const step = (now) => {
            const elapsed = Math.max(0, now - start);
            const t = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const current = target * eased;
            setDisplay(decimals > 0 ? current.toFixed(decimals) : Math.round(current));
            if (t < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplay(decimals > 0 ? target.toFixed(decimals) : target);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
