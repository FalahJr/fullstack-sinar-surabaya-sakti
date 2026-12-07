"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Expand } from "lucide-react";
import type { GalleryImage } from "@/constants/gallery";
import { GalleryLightbox } from "./GalleryLightbox";

interface Props {
  images: GalleryImage[];
}

/**
 * Section: Our Gallery — grid masonry + lightbox slider.
 *
 * Catatan: class `.reveal` sengaja dipasang di wrapper <li> yang className-nya
 * tidak pernah berubah. RevealOnScroll menambah `.is-visible` langsung ke DOM,
 * jadi kalau React me-render ulang className elemen itu, class tersebut hilang.
 */
export function Gallery({ images }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleClose = useCallback((lastIndex: number) => {
    setActiveIndex(null);
    // Kembalikan fokus ke foto terakhir yang dilihat
    tileRefs.current[lastIndex]?.focus({ preventScroll: true });
  }, []);

  if (images.length === 0) return null;

  return (
    <section
      className="py-20 md:py-28"
      style={{ background: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="max-w-2xl mx-auto text-center reveal">
          <p className="eyebrow mb-3">Gallery</p>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
            Our Gallery
          </h2>
          <p className="mt-5 text-[15px] text-[var(--color-ink-soft)] leading-relaxed text-balance">
            Dokumentasi gudang, stok kabel, dan proyek yang kami dukung. Klik
            foto untuk melihat lebih detail.
          </p>
        </div>

        <ul className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-5">
          {images.map((img, i) => (
            <li
              key={img.src}
              className="reveal mb-4 md:mb-5 break-inside-avoid"
              data-reveal="clip"
            >
              <GalleryTile
                image={img}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                onOpen={() => setActiveIndex(i)}
              />
            </li>
          ))}
        </ul>
      </div>

      {activeIndex !== null && (
        <GalleryLightbox
          images={images}
          initialIndex={activeIndex}
          onClose={handleClose}
        />
      )}
    </section>
  );
}

interface TileProps {
  image: GalleryImage;
  onOpen: () => void;
  ref: (el: HTMLButtonElement | null) => void;
}

function GalleryTile({ image, onOpen, ref }: TileProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      className="gallery-tile group"
      data-loaded={loaded || undefined}
      aria-label={`Lihat foto: ${image.alt}`}
    >
      <span
        className="gallery-media"
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
      >
        {image.blurDataURL && (
          <span
            className="gallery-blur"
            style={
              { "--blur-src": `url("${image.blurDataURL}")` } as CSSProperties
            }
            aria-hidden="true"
          />
        )}
        <span className="gallery-shimmer" aria-hidden="true" />
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="gallery-img object-cover"
          onLoad={() => setLoaded(true)}
        />
        <span className="gallery-overlay" aria-hidden="true">
          <span className="gallery-expand">
            <Expand className="w-4 h-4" />
          </span>
          <span className="gallery-caption">
            <span className="gallery-chip">{image.category}</span>
            <span className="mt-2 block text-sm font-semibold text-white leading-snug">
              {image.alt}
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}
