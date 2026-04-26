import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité du site Joaillerie TM — Atelier Trémoureux. Données personnelles, cookies, droits RGPD.",
  alternates: { canonical: "/politique-confidentialite" },
  robots: { index: false, follow: true },
};

export default function PolitiquePage() {
  return (
    <>
      <PageHero surtitle="RGPD" title="Politique de confidentialité." />

      <section className="bg-blanc-perle py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <Section title="Qui collecte les données ?">
            <p>
              Les données collectées via ce site sont traitées par la Joaillerie
              TM — Atelier Trémoureux, dont le siège est situé 10 Rue des
              Fontaines, 56100 Lorient.
            </p>
          </Section>

          <Section title="Quelles données ?">
            <p>
              Lorsque vous utilisez notre formulaire de contact, nous collectons
              uniquement les informations strictement nécessaires au traitement
              de votre demande : nom, adresse e-mail, numéro de téléphone (si
              renseigné), type de projet et contenu du message.
            </p>
            <p>
              Aucune donnée n&apos;est collectée à des fins publicitaires. Aucun
              cookie de suivi tiers n&apos;est déposé sur votre appareil.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              Le site utilise un unique cookie technique stocké via le
              localStorage de votre navigateur, dont le seul rôle est de
              mémoriser votre choix concernant le bandeau de consentement.
            </p>
          </Section>

          <Section title="Combien de temps ?">
            <p>
              Les messages reçus par formulaire sont conservés au maximum 3 ans
              à compter du dernier échange, puis supprimés.
            </p>
          </Section>

          <Section title="Vos droits">
            <p>
              Conformément au Règlement Général sur la Protection des Données
              (RGPD), vous disposez d&apos;un droit d&apos;accès, de
              rectification, d&apos;effacement, de limitation, d&apos;opposition
              et de portabilité de vos données.
            </p>
            <p>
              Pour exercer ces droits, contactez-nous au 02 97 21 16 02 ou via
              la{" "}
              <a href="/contact" className="hover:text-or-champagne">
                page contact
              </a>
              .
            </p>
            <p>
              Vous avez également le droit d&apos;introduire une réclamation
              auprès de la CNIL (
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noreferrer"
                className="hover:text-or-champagne"
              >
                www.cnil.fr
              </a>
              ).
            </p>
          </Section>

          <Section title="Hébergement & sécurité">
            <p>
              Les données transitent par notre prestataire d&apos;hébergement
              Vercel Inc., et sont stockées de manière sécurisée. Aucune donnée
              n&apos;est transmise à des tiers en dehors des prestataires
              techniques nécessaires au fonctionnement du site.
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
