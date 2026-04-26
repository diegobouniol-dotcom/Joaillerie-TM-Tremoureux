"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Item = { src: string; alt: string };

export default function Lightbox({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (openIndex === null) return;
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight")
        setOpenIndex((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setOpenIndex((i) =>
          i === null ? null : (i - 1 + items.length) % items.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, items.length]);

  useEffect(() => {
    document.body.style.overflow = openIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openIndex]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 justify-items-center">
        {items.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group block w-full max-w-[380px] overflow-hidden bg-ivoire focus:outline-none"
            aria-label={`Agrandir : ${item.alt}`}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                quality={90}
                className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.05]"
              />
            </div>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-charbon/95 flex items-center justify-center p-6"
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Fermer"
            className="absolute top-6 right-6 text-blanc-perle text-3xl leading-none p-2 hover:text-or-champagne"
          >
            ×
          </button>
          <button
            type="button"
            aria-label="Image précédente"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((i) =>
                i === null ? null : (i - 1 + items.length) % items.length
              );
            }}
            className="absolute left-4 md:left-8 text-blanc-perle text-3xl p-3 hover:text-or-champagne"
          >
            ‹
          </button>
          <div
            className="relative w-full max-w-5xl aspect-[3/4] md:aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={items[openIndex].src}
              alt={items[openIndex].alt}
              fill
              sizes="100vw"
              quality={92}
              className="object-contain"
            />
          </div>
          <button
            type="button"
            aria-label="Image suivante"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((i) =>
                i === null ? null : (i + 1) % items.length
              );
            }}
            className="absolute right-4 md:right-8 text-blanc-perle text-3xl p-3 hover:text-or-champagne"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
