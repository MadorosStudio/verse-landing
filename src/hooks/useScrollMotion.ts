import { useEffect } from "react";

const HEADER_THRESHOLD = 12;

export const useScrollMotion = () => {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const reveals = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const stickyEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-sticky]"),
    );

    let observer: IntersectionObserver | null = null;
    if (reduced) {
      reveals.forEach((el) => el.classList.add("reveal-in"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("reveal-in");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0, rootMargin: "0px 0px 80px 0px" },
      );
      reveals.forEach((el) => observer?.observe(el));
    }

    let ticking = false;
    const update = () => {
      const scrolled = window.scrollY > HEADER_THRESHOLD;
      stickyEls.forEach((el) => {
        el.dataset.scrolled = scrolled ? "true" : "false";
      });

      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
};
