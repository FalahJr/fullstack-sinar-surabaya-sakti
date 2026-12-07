import Link from "next/link";
import { routes } from "@/config/routes";

interface Props {
  title?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function CtaBanner({
  title = "Butuh informasi produk atau penawaran kabel SUPREME?",
  ctaLabel = "Request Information",
  ctaHref = routes.contact,
}: Props) {
  return (
    <section
      className="cta-banner py-16 md:py-20"
      style={{ background: "var(--color-primary)" }}
    >
      <div className="cta-stripes" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <h3
          className="reveal text-white text-xl md:text-2xl font-bold max-w-lg"
          data-reveal="left"
        >
          {title}
        </h3>
        <div className="reveal flex gap-3" data-reveal="zoom">
          <Link
            href={ctaHref}
            className="btn bg-white cta-pulse"
            style={{ color: "var(--color-primary)" }}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
