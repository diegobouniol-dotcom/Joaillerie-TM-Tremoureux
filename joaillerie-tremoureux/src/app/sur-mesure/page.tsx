import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Sur-mesure — Création de bijoux uniques à Lorient",
  description:
    "Notre process de création sur-mesure : du premier rendez-vous à la livraison de votre bijou. Bague de fiançailles, alliance, transformation à l'atelier Trémoureux à Lorient.",
  alternates: { canonical: "/sur-mesure" },
};

const STEPS = [
  {
    n: "01",
    title: "Le rendez-vous",
    text: "On échange autour de votre projet, votre histoire, votre budget. Pas de jugement, pas d'urgence. Pierres préférées, formes, contraintes — tout est noté.",
  },
  {
    n: "02",
    title: "Le croquis",
    text: "Plusieurs propositions dessinées vous sont présentées. On affine ensemble jusqu'au tracé qui vous correspond vraiment.",
  },
  {
    n: "03",
    title: "La maquette",
    text: "Cire, plâtre ou impression 3D : une maquette à taille réelle vous permet d'essayer le volume avant la fonte du métal.",
  },
  {
    n: "04",
    title: "La création",
    text: "Métal coulé, pierres serties, finitions polies. Votre bijou prend vie à l'établi, dans la rue des Fontaines.",
  },
];

const SAMPLES = [
  {
    src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=85",
    alt: "Bague sur-mesure solitaire diamant",
  },
  {
    src: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1400&q=85",
    alt: "Esquisse d'alliance personnalisée",
  },
  {
    src: "https://images.unsplash.com/photo-1631982690223-8aa4be0a2497?auto=format&fit=crop&w=1400&q=85",
    alt: "Création contemporaine en or",
  },
];

export default function SurMesurePage() {
  return (
    <>
      <PageHero surtitle="Sur-mesure" title="Du rêve à la pièce.">
        <p>
          Vous avez une idée précise, ou simplement une envie. Nous vous
          accompagnons à chaque étape, jusqu&apos;au bijou que vous porterez
          toute une vie.
        </p>
      </PageHero>

      {/* TIMELINE */}
      <section className="bg-blanc-perle py-24 md:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              Le process
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-4 font-display italic font-bold text-charbon text-[40px] md:text-[56px] leading-[1.05] max-w-[18ch]">
              Quatre étapes, un bijou unique.
            </h2>
          </Reveal>

          {/* desktop horizontal */}
          <div className="mt-20 hidden lg:block">
            <div className="relative">
              <div className="absolute top-8 left-0 right-0 h-px bg-or-champagne/30" />
              <div className="grid grid-cols-4 gap-8">
                {STEPS.map((s, i) => (
                  <Reveal key={s.n} delayIndex={i}>
                    <div>
                      <div className="relative">
                        <span className="block w-16 h-16 rounded-full bg-blanc-perle border border-or-champagne flex items-center justify-center font-display italic text-or-champagne text-2xl">
                          {s.n}
                        </span>
                      </div>
                      <h3 className="mt-8 font-display font-bold text-charbon text-[22px]">
                        {s.title}
                      </h3>
                      <p className="mt-4 text-[15px] leading-relaxed text-charbon/75">
                        {s.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* mobile vertical */}
          <div className="mt-16 lg:hidden space-y-12">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delayIndex={i}>
                <div className="flex gap-6">
                  <span className="flex-shrink-0 w-14 h-14 rounded-full border border-or-champagne flex items-center justify-center font-display italic text-or-champagne text-xl">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-charbon text-[22px]">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-charbon/75">
                      {s.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXAMPLES */}
      <section className="charbon-bg py-24 md:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              Réalisations sur-mesure
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-4 font-display italic font-bold text-blanc-perle text-[36px] md:text-[52px] leading-tight max-w-[22ch]">
              Quelques exemples de pièces sur-mesure.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 justify-items-center">
            {SAMPLES.map((s, i) => (
              <Reveal key={s.src} delayIndex={i} className="w-full max-w-[380px]">
                <div className="relative aspect-[3/4] overflow-hidden border border-or-champagne/30">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    quality={90}
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blanc-perle py-24 md:py-32 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
            Et ensuite ?
          </p>
          <h2 className="mt-6 font-display italic font-bold text-charbon text-[36px] md:text-[56px] leading-tight">
            Parlons de votre projet.
          </h2>
          <p className="mt-6 text-charbon/75 text-[17px] max-w-xl mx-auto">
            Un premier rendez-vous est gratuit et sans engagement. C&apos;est le
            meilleur moyen de voir si on peut construire quelque chose ensemble.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-or-champagne text-charbon font-body font-medium text-[13px] uppercase tracking-[0.22em] hover:bg-or-clair transition-colors"
            >
              Prendre rendez-vous
            </Link>
            <a
              href="tel:+33297211602"
              className="px-8 py-4 border border-charbon text-charbon font-body font-medium text-[13px] uppercase tracking-[0.22em] hover:bg-charbon hover:text-blanc-perle transition-colors"
            >
              02 97 21 16 02
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
