"use client";
import { useEffect, useRef, useState } from "react";

const variants = {
  bottom: {
    hidden: "opacity-0 translate-y-10",
    shown:  "opacity-100 translate-y-0 translate-x-0 scale-100",
  },
  left: {
    hidden: "opacity-0 -translate-x-12",
    shown:  "opacity-100 translate-y-0 translate-x-0 scale-100",
  },
  right: {
    hidden: "opacity-0 translate-x-12",
    shown:  "opacity-100 translate-y-0 translate-x-0 scale-100",
  },
  scale: {
    hidden: "opacity-0 scale-90",
    shown:  "opacity-100 translate-y-0 translate-x-0 scale-100",
  },
};

export default function AnimateIn({ children, className = "", delay = 0, from = "bottom" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const v = variants[from] ?? variants.bottom;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? v.shown : v.hidden} ${className}`}
    >
      {children}
    </div>
  );
}
