import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site Joaillerie TM — Atelier Trémoureux à Lorient.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function MentionsPage() {
  return (
    <>
      <PageHero surtitle="Informations légales" title="Mentions légales." />

      <section className="bg-blanc-perle py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-12 prose-content">
          <Section title="Éditeur du site">
            <p>Joaillerie TM — Atelier Trémoureux</p>
            <p>10 Rue des Fontaines, 56100 Lorient, France</p>
            <p>Téléphone : 02 97 21 16 02</p>
          </Section>

          <Section title="Directeur de la publication">
            <p>Le responsable de la publication est le gérant de la Joaillerie TM — Atelier Trémoureux.</p>
          </Section>

          <Section title="Hébergement">
            <p>
              Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133,
              Walnut, CA 91789, États-Unis. Site web :{" "}
              <a href="https://vercel.com" target="_blank" rel="noreferrer">
                vercel.com
              </a>
              .
            </p>
          </Section>

          <Section title="Propriété intellectuelle">
            <p>
              L&apos;ensemble du contenu de ce site (textes, images, graphismes,
              logo, photographies) est la propriété exclusive de la Joaillerie
              TM — Atelier Trémoureux ou de ses partenaires, et est protégé par
              le droit d&apos;auteur. Toute reproduction, totale ou partielle,
              est interdite sans autorisation écrite préalable.
            </p>
          </Section>

          <Section title="Conception & développement">
            <p>
              Site conçu et développé par{" "}
              <a
                href="https://kitello.fr"
                target="_blank"
                rel="noreferrer"
                className="hover:text-or-champagne"
              >
                Kitello
              </a>
              .
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Pour toute question relative au présent site, vous pouvez nous
              contacter par téléphone au 02 97 21 16 02 ou via la{" "}
              <a href="/contact" className="hover:text-or-champagne">
                page contact
              </a>
              .
            </p>
          </Section>
        </div>
      </section>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="font-display italic font-bold text-charbon text-[26px] mb-4">
        {title}
      </h2>
      <div className="space-y-3 text-[16px] leading-relaxed text-charbon/80">
        {children}
      </div>
    </div>
  );
}
