"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { Download, FileText, Info } from "lucide-react";
import type { DownloadDocument } from "@/types";
import { downloadBrands, downloadCategories } from "@/constants/downloads";
import { cn } from "@/lib/utils";

interface Props {
  documents: DownloadDocument[];
}

export function DownloadsExplorer({ documents }: Props) {
  const [active, setActive] = useState<string>("All");

  const list =
    active === "All"
      ? documents
      : documents.filter((d) => d.category === active);

  return (
    <>
      <section
        className="py-10 border-b"
        style={{ borderColor: "var(--color-line)" }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-wrap gap-2">
            {downloadCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={cn(
                  "tab-btn px-4 py-2 text-sm font-semibold rounded-sm border transition-colors",
                  active === cat
                    ? "text-white"
                    : "text-[var(--color-ink-soft)] border-[var(--color-line)] hover:border-[var(--color-ink)]",
                )}
                style={
                  active === cat
                    ? {
                        background: "var(--color-primary)",
                        borderColor: "var(--color-primary)",
                      }
                    : undefined
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          {list.length === 0 ? (
            <p className="text-center text-sm text-[var(--color-ink-soft)] py-16">
              No documents found.
            </p>
          ) : (
            <div className="space-y-3">
              {list.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 card-surface rounded-xl px-5 py-5"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className="w-11 h-11 shrink-0 rounded-sm flex items-center justify-center"
                      style={{ background: "rgba(224,13,48,0.08)" }}
                    >
                      <FileText
                        className="w-5 h-5"
                        style={{ color: "var(--color-primary)" }}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[15px] truncate">
                        {doc.title}
                      </p>
                      <p className="text-xs text-[var(--color-ink-soft)] mt-0.5">
                        {doc.category} &middot; {doc.fileType}
                      </p>
                    </div>
                  </div>

                  {/* Satu tombol per brand, ditumpuk di sebelah kanan */}
                  <div
                    className="grid grid-cols-2 sm:grid-cols-1 gap-2 sm:w-44 shrink-0"
                    role="group"
                    aria-label={`Download ${doc.title}`}
                  >
                    {doc.files.map((file) => (
                      <a
                        key={file.brand}
                        href={file.url}
                        className="brand-download"
                        style={
                          {
                            "--brand":
                              downloadBrands.find((b) => b.id === file.brand)
                                ?.color ?? "var(--color-ink)",
                          } as CSSProperties
                        }
                        aria-label={`Download ${doc.title} ${file.brand}`}
                        download
                      >
                        <span
                          className="brand-download-dot"
                          aria-hidden="true"
                        />
                        {file.brand}
                        <Download className="w-3.5 h-3.5 ml-auto" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div
            className="mt-10 flex items-start gap-3 border border-dashed rounded-sm p-5"
            style={{ borderColor: "var(--color-line)" }}
          >
            <Info
              className="w-5 h-5 shrink-0 mt-0.5"
              style={{ color: "var(--color-secondary)" }}
            />
            <p className="text-sm text-[var(--color-ink-soft)]">
              File pada halaman ini masih berupa placeholder. Tautan unduhan
              resmi akan ditambahkan setelah dokumen tersedia dari PT Sinar
              Surabayasakti.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
