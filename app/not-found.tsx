import Link from "next/link";
import { OrchidMark } from "@/components/ui/OrchidMark";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

export default function NotFound() {
  return (
    <section className="dark-section flex min-h-[82svh] flex-col items-center justify-center bg-espresso px-5 py-28 text-center text-cream">
      <OrchidMark
        className="h-11 w-11"
        strokePrimary="#F5EFE5"
        strokeAccent="#BA7753"
      />
      <p className="mt-7 editorial-label text-caramel">404 — Page Not Found</p>
      <h1
        style={{ fontSize: "var(--type-display)" }}
        className="mt-4 font-display-serif font-light leading-tight"
      >
        This corner isn’t on the map{" "}
        <em className="italic font-normal">yet.</em>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/76">
        The link you followed may have moved. Head back to the café homepage or
        explore the full menu.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <EditorialLinkButton href="/" variant="primary-dark" withArrow>
          Back to Home
        </EditorialLinkButton>
        <Link
          href="/menu"
          className="inline-flex min-h-[46px] items-center justify-center border border-cream/35 px-7 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:border-caramel hover:text-caramel"
        >
          Browse Menu
        </Link>
      </div>
    </section>
  );
}
