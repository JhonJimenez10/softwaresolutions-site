"use client";
import { useEffect } from "react";

export default function ClientFX() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!els.length || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    els.forEach((el) => {
      el.classList.add("reveal-init");
      const d = el.dataset.revealDelay ? parseInt(el.dataset.revealDelay) : 0;
      if (d) el.style.setProperty("--reveal-delay", `${d}ms`);
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
