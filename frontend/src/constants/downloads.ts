import type { DownloadDocument } from "@/types";

/**
 * Static download center data. Nanti akan diganti dengan `fetchDownloads()`
 * dari `@/lib/api` saat backend Laravel siap.
 */

export const downloadCategories = [
  "All",
  "Catalog",
  "Brochure",
  "Datasheet",
  "Certificate",
  "Company Profile",
  "Other Documents",
] as const;

export type DownloadCategory = (typeof downloadCategories)[number];

/** Brand yang tersedia untuk tiap dokumen (urutan = urutan tombol) */
export const downloadBrands = [
  { id: "SUPREME", color: "#e00d30" },
  { id: "KABELINDO", color: "#4596f1" },
] as const;

/** Buat daftar file per brand. Ganti "#" dengan URL PDF asli per brand. */
const perBrand = (urls: Partial<Record<string, string>> = {}) =>
  downloadBrands.map((b) => ({ brand: b.id, url: urls[b.id] ?? "#" }));

export const downloadDocuments: DownloadDocument[] = [
  {
    id: "company-profile-pdf",
    title: "Company Profile",
    category: "Company Profile",
    fileType: "PDF",
    files: perBrand(),
  },
  {
    id: "product-catalog-pdf",
    title: "Product Catalog",
    category: "Catalog",
    fileType: "PDF",
    files: perBrand(),
  },
  {
    id: "product-brochure-pdf",
    title: "Product Brochure",
    category: "Brochure",
    fileType: "PDF",
    files: perBrand(),
  },
  {
    id: "product-datasheet-pdf",
    title: "Product Datasheet",
    category: "Datasheet",
    fileType: "PDF",
    files: perBrand(),
  },
  {
    id: "certificates-pdf",
    title: "Certificates",
    category: "Certificate",
    fileType: "PDF",
    files: perBrand(),
  },
];

export function getDownloadsByCategory(category?: string): DownloadDocument[] {
  if (!category || category === "All") return downloadDocuments;
  return downloadDocuments.filter((d) => d.category === category);
}
