"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  BUSINESS_CONFIG,
  NAVIGATION_LINKS,
  SITE_CONFIG,
} from "@/lib/business-config";
import { OrchidMark } from "@/components/ui/OrchidMark";
import { EDITORIAL_EASE } from "@/components/ui/Reveal";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // Transparent espresso text over light subpage heroes vs crisp cream text over dark home hero.
  const useLightText = isHome ? true : scrolled;
  const barClasses = isHome
    ? scrolled
      ? "bg-espresso/92 backdrop-blur-md border-b border-cream/12 text-cream py-3.5"
      : "bg-transparent text-cream py-5 md:py-6"
    : scrolled
      ? "bg-espresso/95 backdrop-blur-md border-b border-cream/12 text-cream py-3.5"
      : "bg-cream/95 border-b border-espresso/10 text-espresso py-4 md:py-5";

  return (
    <>
      <header
        className={`no-print fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${barClasses}`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.brandName} — Home`}
            className="group flex items-center gap-2.5 sm:gap-3 focus-visible:outline-offset-4"
          >
            <OrchidMark
              className="h-6 w-6 shrink-0 transition-transform duration-500 group-hover:scale-105 sm:h-7 sm:w-7"
              strokePrimary={useLightText ? "#F5EFE5" : "#241A16"}
              strokeAccent="#BA7753"
            />
            <span className="font-display-serif text-[13px] tracking-[0.14em] uppercase sm:text-xl sm:tracking-[0.2em] whitespace-nowrap">
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-9 md:flex"
          >
            {NAVIGATION_LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-sans text-[11px] font-medium uppercase tracking-[0.22em] transition-opacity duration-300 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-78 hover:opacity-100"
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.4, ease: EDITORIAL_EASE }
                      }
                      className="absolute -bottom-1.5 left-0 right-0 h-px bg-caramel"
                    />
                  ) : null}
                </Link>
              );
            })}

            <Link
              href="/visit#enquire"
              className={`group inline-flex min-h-[42px] items-center gap-2 border px-5 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                useLightText
                  ? "border-cream/40 text-cream hover:border-caramel hover:bg-caramel hover:text-cream"
                  : "border-espresso/35 text-espresso hover:border-espresso hover:bg-espresso hover:text-cream"
              }`}
            >
              <span>Visit Us</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className={`inline-flex h-11 w-11 items-center justify-center border transition-colors md:hidden ${
              useLightText
                ? "border-cream/30 text-cream hover:border-caramel"
                : "border-espresso/25 text-espresso hover:border-espresso"
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="no-print fixed inset-0 z-[80] flex flex-col justify-between bg-espresso px-6 py-6 text-cream md:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-cream/15 pb-5">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <OrchidMark
                  className="h-7 w-7"
                  strokePrimary="#F5EFE5"
                  strokeAccent="#BA7753"
                />
                <span className="font-display-serif text-lg tracking-[0.2em] uppercase">
                  {SITE_CONFIG.brandName}
                </span>
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  toggleRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-cream/25 text-cream transition-colors hover:border-caramel"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="my-10 flex flex-col">
              {[
                { label: "Home", href: "/", num: "00" },
                ...NAVIGATION_LINKS.map((l, i) => ({
                  ...l,
                  num: `0${i + 1}`,
                })),
              ].map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={
                      prefersReduced ? undefined : { opacity: 0, y: 18 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReduced ? 0 : 0.05 * idx,
                      ease: EDITORIAL_EASE,
                    }}
                    className="border-b border-cream/12"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-baseline justify-between py-5 ${
                        active ? "text-caramel" : "text-cream"
                      }`}
                    >
                      <span className="font-display-serif text-4xl font-light tracking-tight">
                        {item.label}
                      </span>
                      <span className="editorial-label text-taupe">
                        {item.num}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-5 border-t border-cream/15 pt-6">
              <p className="text-xs leading-relaxed text-taupe">
                {BUSINESS_CONFIG.address.verified && BUSINESS_CONFIG.address.city
                  ? `${BUSINESS_CONFIG.address.displayLine1}, ${BUSINESS_CONFIG.address.displayLine2}`
                  : BUSINESS_CONFIG.address.shortLabel}
              </p>
              <Link
                href="/visit#enquire"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[50px] w-full items-center justify-center gap-2 bg-cream px-6 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-espresso transition-colors hover:bg-caramel hover:text-cream"
              >
                <span>Plan Your Visit</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
