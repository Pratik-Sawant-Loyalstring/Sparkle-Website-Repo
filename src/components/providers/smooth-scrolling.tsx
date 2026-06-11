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
      requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) lenis.scrollTo(el as HTMLElement, { offset: NAV_OFFSET });
      });
    } else {
      lenis.scrollTo(0, { immediate: true });
    }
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
