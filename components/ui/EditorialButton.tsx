import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary-dark" | "primary-light" | "outline-dark" | "outline-light" | "ghost-light" | "ghost-dark";

const VARIANT_CLASSES: Record<Variant, string> = {
  "primary-dark":
    "bg-cream text-espresso border border-cream hover:bg-caramel hover:border-caramel hover:text-cream",
  "primary-light":
    "bg-espresso text-cream border border-espresso hover:bg-caramel-dark hover:border-caramel-dark hover:text-cream",
  "outline-dark":
    "bg-transparent text-cream border border-cream/35 hover:border-caramel hover:text-cream hover:bg-cream/5",
  "outline-light":
    "bg-transparent text-espresso border border-espresso/30 hover:border-espresso hover:bg-espresso hover:text-cream",
  "ghost-light":
    "bg-transparent text-espresso border-b border-espresso/35 pb-1 px-0 hover:border-caramel-dark hover:text-caramel-dark rounded-none",
  "ghost-dark":
    "bg-transparent text-cream border-b border-cream/40 pb-1 px-0 hover:border-caramel hover:text-caramel rounded-none",
};

interface SharedProps {
  variant?: Variant;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

export function EditorialLinkButton({
  href,
  variant = "primary-dark",
  withArrow = false,
  children,
  className = "",
  ...rest
}: SharedProps & ComponentPropsWithoutRef<typeof Link>) {
  const isGhost = variant.startsWith("ghost");
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
        isGhost ? "" : "min-h-[46px] px-7 py-3.5"
      } ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      <span className="inline-flex items-center gap-2 whitespace-nowrap">{children}</span>
      {withArrow ? (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      ) : null}
    </Link>
  );
}

export function EditorialButton({
  variant = "primary-light",
  withArrow = false,
  children,
  className = "",
  type = "button",
  ...rest
}: SharedProps & ComponentPropsWithoutRef<"button">) {
  const isGhost = variant.startsWith("ghost");
  return (
    <button
      type={type}
      className={`group inline-flex items-center justify-center gap-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${
        isGhost ? "" : "min-h-[46px] px-7 py-3.5"
      } ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      <span className="inline-flex items-center gap-2 whitespace-nowrap">{children}</span>
      {withArrow ? (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      ) : null}
    </button>
  );
}
