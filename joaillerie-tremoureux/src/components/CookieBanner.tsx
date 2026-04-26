"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "tm-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) setVisible(true);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handle = (value: "accepted" | "refused") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 md:inset-x-auto md:right-6 md:bottom-6 md:max-w-md z-[60] bg-charbon text-blanc-perle border border-or-champagne/30 shadow-2xl">
      <div className="p-6">
        <p className="font-display italic text-or-champagne text-[18px] mb-3">
          Cookies & confidentialité
        </p>
        <p className="text-[13px] leading-relaxed text-blanc-perle/80">
          Ce site utilise uniquement des cookies essentiels à son bon fonctionnement.
          Aucune donnée n&apos;est partagée avec un tiers à des fins publicitaires.
          En savoir plus dans notre{" "}
          <Link
            href="/politique-confidentialite"
            className="text-or-champagne hover:text-or-clair underline underline-offset-4"
          >
            politique de confidentialité
          </Link>
          .
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={() => handle("accepted")}
            className="px-5 py-2.5 bg-or-champagne text-charbon font-body text-[12px] uppercase tracking-[0.18em] hover:bg-or-clair transition-colors"
          >
            J&apos;accepte
          </button>
          <button
            type="button"
            onClick={() => handle("refused")}
            className="px-5 py-2.5 border border-or-champagne/50 text-blanc-perle font-body text-[12px] uppercase tracking-[0.18em] hover:border-or-champagne hover:text-or-champagne transition-colors"
          >
            Refuser
          </button>
        </div>
      </div>
    </div>
  );
}
