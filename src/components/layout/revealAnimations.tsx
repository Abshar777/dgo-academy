"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Drives the `.reveal` image wipe (CSS lives in custom.css under
 * `.reveal-visible`). Runs in a useEffect — after hydration, on the real DOM
 * nodes — so it never binds to server nodes that hydration replaces, and it
 * does NOT depend on gsap/ScrollTrigger (which load in a racy parallel <script>
 * group and often throw before the old reveal could run, leaving images stuck
 * at visibility:hidden until a manual reload).
 *
 * Reveal sections render inside a <Suspense> boundary, so they can mount after
 * this effect first runs — a MutationObserver binds any that appear later, and
 * an interval failsafe guarantees nothing in view ever stays hidden.
 */
export default function RevealAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.setAttribute("data-reveal-init", "1");

    const show = (el: Element) => el.classList.add("reveal-visible");
    const supported = "IntersectionObserver" in window;

    const io = supported
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              show(entry.target);
              io!.unobserve(entry.target);
            });
          },
          { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
        )
      : null;

    // Bind any not-yet-bound reveals. Safe to call repeatedly.
    const bind = () => {
      document
        .querySelectorAll<HTMLElement>(".reveal:not([data-reveal-bound])")
        .forEach((el) => {
          el.setAttribute("data-reveal-bound", "1");
          if (io) io.observe(el);
          else show(el);
        });
    };
    bind();

    // Sections can mount after this effect (Suspense/streaming); catch them.
    const mo = new MutationObserver(bind);
    mo.observe(document.body, { childList: true, subtree: true });

    // Failsafe: nothing already in view should stay hidden.
    const failsafe = window.setInterval(() => {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (window.getComputedStyle(el).visibility !== "hidden") return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) show(el);
      });
    }, 800);
    const stopFailsafe = window.setTimeout(
      () => window.clearInterval(failsafe),
      10000
    );

    return () => {
      if (io) io.disconnect();
      mo.disconnect();
      window.clearInterval(failsafe);
      window.clearTimeout(stopFailsafe);
    };
  }, [pathname]);

  return null;
}
