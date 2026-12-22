"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, MapPin } from "lucide-react";

/**
 * Restrained sticky mobile conversion bar displayed once scrolled past the hero.
 * Hidden on desktop and on the /visit enquiry route where primary actions are already visible.
 */
export function StickyMobileVisitBar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/visit" || pathname === "/privacy") {
    return null;
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={prefersReduced ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={prefersReduced ? undefined : { y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-cream/15 bg-espresso/96 px-4 py-3 backdrop-blur-md md:hidden"
        >
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/menu"
              className="flex min-h-[44px] items-center justify-center gap-2 border border-cream/25 text-[11px] font-medium uppercase tracking-[0.18em] text-cream"
            >
              <BookOpen className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
              Menu
            </Link>
            <Link
              href="/visit#enquire"
              className="flex min-h-[44px] items-center justify-center gap-2 bg-cream text-[11px] font-medium uppercase tracking-[0.18em] text-espresso"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Visit Us
            </Link>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
