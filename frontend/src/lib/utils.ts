import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/config/site";

/** className merger — combine clsx + tailwind-merge untuk kelola classes. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Absolute URL helper — untuk metadata & canonical URLs */
export function absoluteUrl(path: string, base?: string): string {
  // Fallback ke siteConfig.url supaya URL selalu absolut (wajib untuk
  // structured data seperti logo Organization di Google).
  const origin = base || process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;
  if (!origin) return path;
  return `${origin.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}
