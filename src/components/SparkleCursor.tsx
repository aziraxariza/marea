import { useEffect, useRef } from "react";

const COLORS = [
  "hsla(330, 55%, 62%, 0.7)",
  "hsla(260, 45%, 76%, 0.7)",
  "hsla(45, 75%, 72%, 0.6)",
  "hsla(175, 40%, 50%, 0.5)",
];

const SparkleCursor = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const lastSparkle = useRef(0);
  const isMobile = useRef(false);

  useEffect(() => {
    isMobile.current = window.matchMedia("(pointer: coarse)").matches;
    if (isMobile.current) return;

    const move = (e: MouseEvent) => {
      if (ringRef.current) {
        ringRef.current.style.left = `${e.clientX}px`;
        ringRef.current.style.top = `${e.clientY}px`;
      }
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }

      const now = Date.now();
      if (now - lastSparkle.current > 60) {
        lastSparkle.current = now;
        const s = document.createElement("div");
        s.className = "sparkle";
        const size = Math.random() * 6 + 3;
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const ox = (Math.random() - 0.5) * 24;
        const oy = (Math.random() - 0.5) * 24;
        Object.assign(s.style, {
          width: `${size}px`, height: `${size}px`,
          left: `${e.clientX + ox}px`, top: `${e.clientY + oy}px`,
          background: color, boxShadow: `0 0 ${size * 2}px ${color}`,
        });
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 700);
      }
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={ringRef} className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border transition-transform duration-100 ease-out hidden md:block" style={{ borderColor: "hsl(var(--marea-pink) / 0.5)" }} />
      <div ref={dotRef} className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full hidden md:block" style={{ background: "hsl(var(--marea-pink))" }} />
    </>
  );
};

export default SparkleCursor;
