"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/constants/gallery";

interface Props {
  images: GalleryImage[];
  initialIndex: number;
  onClose: (lastIndex: number) => void;
}

const CLOSE_MS = 220;
const SWIPE_THRESHOLD = 50;

/**
 * Lightbox slider berbasis <dialog> native (top layer, focus trap, Esc).
 * Navigasi: tombol prev/next, panah keyboard, swipe, dan thumbnail.
 */
export function GalleryLightbox({ images, initialIndex, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);

  const [index, setIndex] = useState(initialIndex);
  const [direction, setDirection] = useState<"next" | "prev" | "none">("none");
  const [closing, setClosing] = useState(false);
  // Set index slide yang gambarnya sudah selesai dimuat
  const [loadedSet, setLoadedSet] = useState<Set<number>>(() => new Set());

  const total = images.length;
  const current = images[index];
  const isLoaded = loadedSet.has(index);

  const go = useCallback(
    (step: 1 | -1) => {
      setDirection(step === 1 ? "next" : "prev");
      setIndex((i) => (i + step + total) % total);
    },
    [total],
  );

  const goTo = useCallback(
    (target: number) => {
      if (target === index) return;
      setDirection(target > index ? "next" : "prev");
      setIndex(target);
    },
    [index],
  );

  const requestClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      dialogRef.current?.close();
      onClose(index);
    }, CLOSE_MS);
  }, [closing, index, onClose]);

  // Buka dialog + kunci scroll halaman
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  // Thumbnail aktif selalu terlihat. Sengaja TIDAK pakai scrollIntoView():
  // itu ikut menggeser semua ancestor yang bisa di-scroll (termasuk dialog),
  // sehingga seluruh slider bergeser ke kiri. Scroll strip thumbnail saja.
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.querySelector<HTMLElement>(`[data-thumb="${index}"]`);
    if (!strip || !thumb) return;
    const offset =
      thumb.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    const left =
      strip.scrollLeft + offset - (strip.clientWidth - thumb.offsetWidth) / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [index]);

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    swipeStartX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? 1 : -1);
  };

  const markLoaded = (i: number) =>
    setLoadedSet((prev) => {
      if (prev.has(i)) return prev;
      const next = new Set(prev);
      next.add(i);
      return next;
    });

  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      data-closing={closing || undefined}
      aria-label="Galeri foto"
      onCancel={(e) => {
        // Esc: tutup dengan animasi, bukan langsung
        e.preventDefault();
        requestClose();
      }}
      onKeyDown={onKeyDown}
    >
      {/* Latar ambient dari thumbnail blur gambar aktif */}
      {current.blurDataURL && (
        <div
          key={`ambient-${index}`}
          className="lightbox-ambient"
          style={
            { "--blur-src": `url("${current.blurDataURL}")` } as CSSProperties
          }
          aria-hidden="true"
        />
      )}

      <div className="lightbox-shell">
        <header className="lightbox-top">
          <p className="text-sm font-semibold tabular-nums text-white/80">
            <span className="text-white">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="mx-1.5 text-white/40">/</span>
            {String(total).padStart(2, "0")}
          </p>
          <button
            type="button"
            onClick={requestClose}
            className="lightbox-btn"
            aria-label="Tutup galeri"
            autoFocus
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div
          className="lightbox-stage"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipeStartX.current = null)}
        >
          <button
            type="button"
            onClick={() => go(-1)}
            className="lightbox-btn lightbox-nav lightbox-nav-prev"
            aria-label="Foto sebelumnya"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <figure
            key={index}
            className="lightbox-figure"
            data-dir={direction}
            data-loaded={isLoaded || undefined}
          >
            <span className="lightbox-spinner" aria-hidden="true" />
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(min-width: 1024px) 80vw, 100vw"
              className="lightbox-img object-contain"
              onLoad={() => markLoaded(index)}
              loading="eager"
            />
          </figure>

          <button
            type="button"
            onClick={() => go(1)}
            className="lightbox-btn lightbox-nav lightbox-nav-next"
            aria-label="Foto berikutnya"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Preload slide sebelah supaya navigasi terasa instan */}
          <div className="lightbox-preload" aria-hidden="true">
            {[prevIndex, nextIndex].map((i) => (
              <Image
                key={i}
                src={images[i].src}
                alt=""
                fill
                sizes="(min-width: 1024px) 80vw, 100vw"
                loading="eager"
                onLoad={() => markLoaded(i)}
              />
            ))}
          </div>
        </div>

        <footer className="lightbox-bottom">
          <div className="text-center" aria-live="polite">
            <p className="text-white font-semibold text-[15px]">
              {current.alt}
            </p>
            <p className="mt-1 text-xs text-white/50">
              {current.category}
              {current.credit && (
                <>
                  {" · "}
                  Foto:{" "}
                  <a
                    href={current.credit.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-white/80"
                  >
                    {current.credit.author}
                  </a>{" "}
                  ({current.credit.license})
                </>
              )}
            </p>
          </div>

          <div ref={thumbsRef} className="lightbox-thumbs">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                data-thumb={i}
                onClick={() => goTo(i)}
                className="lightbox-thumb"
                aria-label={`Foto ${i + 1}: ${img.alt}`}
                aria-current={i === index || undefined}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </footer>
      </div>
    </dialog>
  );
}
