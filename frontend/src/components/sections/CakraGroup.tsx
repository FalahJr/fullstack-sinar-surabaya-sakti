import Image from "next/image";
import type { CSSProperties } from "react";
import { cakraGroupCompanies } from "@/constants/cakra-group";

/**
 * Section: Cakra Group — server component.
 * Animasi scroll memakai observer global `.reveal` (RevealOnScroll):
 * kartu muncul bertahap, garis penghubung tergambar, logo "pop in".
 */
export function CakraGroup() {
  return (
    <section className="cakra-group relative overflow-hidden py-20 md:py-28">
      <div className="cakra-group-grid" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="max-w-2xl mx-auto text-center reveal">
          <p className="eyebrow mb-3">Cakra Group</p>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight">
            Part of the Cakra Group
          </h2>
          <p className="mt-5 text-[15px] text-[var(--color-ink-soft)] leading-relaxed text-balance">
            PT Sinar Surabayasakti merupakan bagian dari Cakra Group — jaringan
            perusahaan yang bersinergi untuk menghadirkan produk dan layanan
            terbaik bagi pelanggan di seluruh Indonesia.
          </p>
        </div>

        <div className="relative mt-14 md:mt-16">
          {/* Garis penghubung antar kartu (desktop) */}
          <div className="cakra-connector reveal" aria-hidden="true">
            <span className="cakra-connector-line" />
          </div>

          <ul className="relative grid gap-6 md:grid-cols-3 md:gap-8">
            {cakraGroupCompanies.map((company) => (
              <li
                key={company.name}
                className="cakra-card reveal"
                style={{ "--cakra-accent": company.accent } as CSSProperties}
              >
                <div className="cakra-card-inner card-surface">
                  {company.current && (
                    <span className="cakra-badge">Our Company</span>
                  )}

                  <div className="cakra-logo-frame">
                    <span className="cakra-logo-ring" aria-hidden="true" />
                    <div className="cakra-logo">
                      <Image
                        src={company.logo}
                        alt={`Logo ${company.name}`}
                        fill
                        sizes="160px"
                        className="object-contain"
                        style={{ scale: String(company.logoScale) }}
                      />
                    </div>
                  </div>

                  <h3 className="mt-6 text-center font-bold text-[15px] md:text-base leading-snug">
                    {company.name}
                  </h3>
                  <span className="cakra-underline" aria-hidden="true" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
