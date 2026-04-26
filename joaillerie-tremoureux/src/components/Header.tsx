"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/creations", label: "Créations" },
  { href: "/horlogerie", label: "Horlogerie" },
  { href: "/sur-mesure", label: "Sur-mesure" },
  { href: "/#atelier", label: "Atelier" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-charbon/95 backdrop-blur-md border-b border-or-champagne/15"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 md:h-24">
          <Link
            href="/"
            className="group flex flex-col leading-none"
            aria-label="Accueil — Joaillerie TM"
          >
            <span className="font-display font-black text-blanc-perle text-[28px] md:text-[34px] tracking-[0.18em]">
              TM
            </span>
            <span className="font-body text-[9px] md:text-[10px] uppercase tracking-[0.32em] text-or-champagne mt-0.5">
              Atelier Trémoureux · Joaillier Lorient
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-[13px] uppercase tracking-[0.22em] text-blanc-perle/85 hover:text-or-champagne transition-colors link-underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-or-champagne text-charbon font-body font-medium text-[12px] uppercase tracking-[0.22em] hover:bg-or-clair transition-colors"
            >
              Prendre rendez-vous
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden flex flex-col justify-center w-10 h-10 -mr-2"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            <span
              className={`block h-px w-7 bg-blanc-perle mx-auto transition-transform duration-300 ${
                open ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-7 bg-blanc-perle mx-auto mt-[10px] transition-transform duration-300 ${
                open ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-or-champagne/15 py-8">
            <nav className="flex flex-col gap-6">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-body text-base uppercase tracking-[0.22em] text-blanc-perle/85 hover:text-or-champagne"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex w-fit items-center justify-center px-6 py-3 bg-or-champagne text-charbon font-body font-medium text-[12px] uppercase tracking-[0.22em]"
              >
                Prendre rendez-vous
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
