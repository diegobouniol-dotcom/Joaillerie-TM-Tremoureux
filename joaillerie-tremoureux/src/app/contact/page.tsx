import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — 10 rue des Fontaines à Lorient",
  description:
    "Joaillerie TM — Atelier Trémoureux. 10 rue des Fontaines, 56100 Lorient. Tél : 02 97 21 16 02. Demande de rendez-vous, devis sur-mesure, horlogerie.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero surtitle="Contact" title="Écrivez-nous.">
        <p>
          Une question, un projet, un rendez-vous : remplissez le formulaire ou
          appelez-nous directement. Nous répondons sous 48h ouvrées.
        </p>
      </PageHero>

      <section className="bg-blanc-perle py-20 md:py-28">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            <aside className="lg:col-span-2">
              <div className="bg-charbon text-blanc-perle p-10 md:p-12">
                <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
                  Joaillerie TM
                </p>
                <p className="mt-3 font-display italic font-bold text-[28px] leading-tight">
                  Atelier Trémoureux
                </p>

                <div className="mt-8 space-y-2 text-[15px] leading-relaxed">
                  <p>10 Rue des Fontaines</p>
                  <p>56100 Lorient</p>
                </div>

                <div className="mt-8">
                  <a
                    href="tel:+33297211602"
                    className="font-display italic text-or-champagne text-[26px] hover:text-or-clair transition-colors"
                  >
                    02 97 21 16 02
                  </a>
                </div>

                <div className="mt-10 pt-8 border-t border-or-champagne/30">
                  <p className="font-body text-[11px] uppercase tracking-[0.22em] text-or-champagne mb-4">
                    Horaires
                  </p>
                  <ul className="space-y-2 text-[14px] text-blanc-perle/85">
                    <li>Mardi — Samedi : 9h30-12h / 14h-19h</li>
                    <li>Mercredi : 9h30-19h non-stop</li>
                    <li>Lundi & Dimanche : fermé</li>
                  </ul>
                </div>

                <div className="mt-10 pt-8 border-t border-or-champagne/30">
                  <p className="font-body text-[11px] uppercase tracking-[0.22em] text-or-champagne mb-4">
                    Suivez-nous
                  </p>
                  <a
                    href="https://www.instagram.com/joaillerie_tremoureux/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[14px] hover:text-or-champagne transition-colors link-underline"
                  >
                    @joaillerie_tremoureux
                  </a>
                </div>
              </div>

              <div className="mt-8 aspect-[4/3] w-full overflow-hidden">
                <iframe
                  title="Plan d'accès — 10 rue des Fontaines, Lorient"
                  src="https://www.google.com/maps?q=10+Rue+des+Fontaines,+56100+Lorient&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 grayscale-[20%]"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
