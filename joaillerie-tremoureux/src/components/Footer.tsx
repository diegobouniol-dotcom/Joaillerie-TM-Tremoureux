import Link from "next/link";

const NAV = [
  { href: "/creations", label: "Créations" },
  { href: "/horlogerie", label: "Horlogerie" },
  { href: "/sur-mesure", label: "Sur-mesure" },
  { href: "/#atelier", label: "Atelier" },
  { href: "/contact", label: "Contact" },
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-confidentialite", label: "Politique de confidentialité" },
];

export default function Footer() {
  return (
    <footer className="bg-charbon-deep text-blanc-perle/80">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          <div>
            <p className="font-display font-black text-or-champagne text-[26px] tracking-[0.18em]">
              TM
            </p>
            <p className="font-display font-black text-or-champagne text-[14px] tracking-[0.32em] mt-1 uppercase">
              Atelier Trémoureux
            </p>
            <div className="mt-8 space-y-3 text-[14px] leading-relaxed">
              <p>
                10 Rue des Fontaines
                <br />
                56100 Lorient
              </p>
              <p>
                <a
                  href="tel:+33297211602"
                  className="hover:text-or-champagne transition-colors link-underline"
                >
                  02 97 21 16 02
                </a>
              </p>
              <p>
                <a
                  href="https://www.instagram.com/joaillerie_tremoureux/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-or-champagne transition-colors link-underline"
                >
                  @joaillerie_tremoureux
                </a>
              </p>
            </div>
          </div>

          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne mb-6">
              Navigation
            </p>
            <ul className="space-y-3 text-[14px]">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-or-champagne transition-colors link-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne mb-6">
              Horaires
            </p>
            <ul className="space-y-3 text-[14px] leading-relaxed">
              <li>Mardi — Samedi : 9h30-12h / 14h-19h</li>
              <li>Mercredi : 9h30-19h non-stop</li>
              <li>Lundi & Dimanche : fermé</li>
            </ul>
            <p className="mt-8 font-display italic text-or-champagne text-[15px]">
              « Poussez la porte du 10 rue des Fontaines. »
            </p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-or-champagne/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[12px] text-blanc-perle/55">
          <p>© {new Date().getFullYear()} Joaillerie TM — Atelier Trémoureux. Tous droits réservés.</p>
          <p>
            Site par{" "}
            <a
              href="https://kitello.fr"
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-or-champagne transition-colors"
            >
              Kitello
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
