import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Horlogerie — Revendeur officiel Herbelin à Lorient",
  description:
    "Joaillerie TM est revendeur officiel Herbelin à Lorient. Découvrez les collections, et profitez de notre service après-vente : réparation, ajustement, changement de bracelet.",
  alternates: { canonical: "/horlogerie" },
};

const WATCHES = [
  {
    src: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1400&q=85",
    alt: "Montre Herbelin classique cuir",
  },
  {
    src: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=1400&q=85",
    alt: "Montre française élégante",
  },
  {
    src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1400&q=85",
    alt: "Montre acier bracelet milanais",
  },
  {
    src: "https://images.unsplash.com/photo-1606859309711-1267e7c83ff5?auto=format&fit=crop&w=1400&q=85",
    alt: "Montre or bracelet acier",
  },
  {
    src: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1400&q=85",
    alt: "Montre cuir noir cadran blanc",
  },
  {
    src: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1400&q=85",
    alt: "Montre design chiffres romains",
  },
];

const SERVICES = [
  {
    title: "Conseil & vente",
    text: "Nous vous présentons la collection complète Herbelin et vous aidons à choisir un modèle adapté à votre poignet et à votre style.",
  },
  {
    title: "Ajustement & bracelets",
    text: "Mise à taille gratuite à l'achat, changement de bracelet (cuir, acier, milanais) et large choix de bracelets de remplacement.",
  },
  {
    title: "Réparation & entretien",
    text: "Changement de pile, étanchéité, révision complète du mouvement. Nous travaillons aussi sur les autres marques.",
  },
];

export default function HorlogeriePage() {
  return (
    <>
      <section className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=2400&q=90"
          alt="Montre Herbelin élégante"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charbon/85 via-charbon/55 to-charbon/15" />
        <div className="absolute inset-0">
          <div className="mx-auto max-w-[1480px] h-full px-6 lg:px-12 flex flex-col justify-end pb-16">
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              Horlogerie · Revendeur officiel
            </p>
            <h1 className="mt-6 font-display italic font-bold text-blanc-perle text-[44px] sm:text-[64px] md:text-[88px] leading-[1] max-w-[18ch]">
              Herbelin — l&apos;horlogerie française.
            </h1>
          </div>
        </div>
      </section>

      {/* HISTOIRE */}
      <section className="bg-blanc-perle py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne text-center">
              Maison Herbelin — depuis 1947
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-6 font-display italic font-bold text-charbon text-[36px] md:text-[48px] leading-tight text-center">
              Une élégance française et discrète.
            </h2>
          </Reveal>
          <Reveal delayIndex={2}>
            <div className="mt-12 space-y-6 text-[17px] leading-relaxed text-charbon/75">
              <p>
                Fondée en 1947 à Charquemont dans le Doubs, la Maison Herbelin
                est l&apos;une des dernières grandes manufactures horlogères
                françaises encore indépendantes. Trois générations s&apos;y sont
                succédé pour défendre une certaine idée de l&apos;élégance :
                sobre, lisible, durable.
              </p>
              <p>
                À l&apos;atelier Trémoureux, nous représentons Herbelin depuis de
                nombreuses années. C&apos;est l&apos;une des seules marques
                d&apos;horlogerie 100% française que vous trouverez à Lorient,
                avec un service complet pour entretenir vos montres dans la
                durée.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COLLECTIONS GRID */}
      <section className="charbon-bg py-24 md:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              En boutique
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-4 font-display italic font-bold text-blanc-perle text-[40px] md:text-[56px] leading-[1.05] max-w-[18ch]">
              Quelques pièces de la collection.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {WATCHES.map((w, i) => (
              <Reveal key={w.src} delayIndex={i % 3}>
                <div className="relative aspect-[3/4] overflow-hidden bg-charbon/40 border border-or-champagne/30">
                  <Image
                    src={w.src}
                    alt={w.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                    quality={90}
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-12 text-center text-[15px] text-blanc-perle/70 max-w-2xl mx-auto">
            La collection complète est présentée en boutique. Passez nous voir
            au 10 rue des Fontaines, ou appelez-nous au 02 97 21 16 02.
          </p>
        </div>
      </section>

      {/* SERVICES SAV */}
      <section className="bg-blanc-perle py-24 md:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              Service après-vente
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-4 font-display italic font-bold text-charbon text-[36px] md:text-[52px] leading-tight max-w-[20ch]">
              Pour que votre montre vous accompagne longtemps.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delayIndex={i}>
                <div>
                  <h3 className="font-display font-bold text-charbon text-[24px]">
                    {s.title}
                  </h3>
                  <div className="mt-5 h-px w-12 bg-or-champagne" />
                  <p className="mt-5 text-[16px] leading-relaxed text-charbon/75">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charbon-deep py-24 md:py-32 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display italic font-bold text-blanc-perle text-[36px] md:text-[52px] leading-tight">
            Une question sur une montre ?
          </h2>
          <p className="mt-6 text-ivoire/75 text-[17px]">
            Nous sommes à votre disposition en boutique ou par téléphone.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+33297211602"
              className="px-8 py-4 bg-or-champagne text-charbon font-body font-medium text-[13px] uppercase tracking-[0.22em] hover:bg-or-clair transition-colors"
            >
              02 97 21 16 02
            </a>
            <Link
              href="/contact"
              className="px-8 py-4 border border-or-champagne text-or-champagne font-body font-medium text-[13px] uppercase tracking-[0.22em] hover:bg-or-champagne hover:text-charbon transition-colors"
            >
              Nous écrire
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
