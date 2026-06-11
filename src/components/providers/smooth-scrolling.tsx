"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const NAV_OFFSET = -80;

function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();

  // On route (pathname) change: jump to top, or to the hash target if present.
  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash;
    if (hash) {
      // The destination page may still be laying out (images loading, sections
      // mounting), which shifts element positions. Re-scroll to the target a few
      // times so it locks onto the correct section once layout settles.
      const scrollToHash = () => {
        const el = document.querySelector(hash);
        if (el) lenis.scrollTo(el as HTMLElement, { offset: NAV_OFFSET });
      };
      const timers = [0, 120, 300, 600].map((delay) =>
        window.setTimeout(() => requestAnimationFrame(scrollToHash), delay)
      );
      window.addEventListener("load", scrollToHash);
      return () => {
        timers.forEach(window.clearTimeout);
        window.removeEventListener("load", scrollToHash);
      };
    }
    lenis.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  // Smoothly scroll to in-page anchors when the hash changes on the same page.
  useEffect(() => {
    if (!lenis) return;
    const onHashChange = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const el = document.querySelector(hash);
      if (el) lenis.scrollTo(el as HTMLElement, { offset: NAV_OFFSET });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [lenis]);

  return null;
}

export function SmoothScrolling({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <ScrollReset />
      {children}
    </ReactLenis>
  );
}
