import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Stars from "@/components/Stars";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=2400&q=90";

const METIERS = [
  {
    n: "01",
    title: "Joaillerie sur-mesure",
    text: "Bagues de fiançailles, alliances, colliers, boucles. De l'esquisse à la pose des pierres, chaque création naît à l'atelier dans la rue des Fontaines, à Lorient.",
  },
  {
    n: "02",
    title: "Transformation & restauration",
    text: "Vos bijoux de famille méritent une seconde vie. Nous remontons, nettoyons, restaurons et adaptons vos pièces anciennes pour qu'elles soient à nouveau portées avec fierté.",
  },
  {
    n: "03",
    title: "Horlogerie",
    text: "Revendeur officiel Herbelin, marque française d'horlogerie depuis 1947. Conseil dans le choix, ajustement, changement de bracelet, réparation et entretien de montres.",
  },
];

const PROCESS = [
  {
    badge: "CROQUIS",
    title: "Le dessin",
    text: "Plusieurs propositions, jusqu'au tracé final qui vous correspond.",
    src: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85",
    alt: "Croquis de joaillerie au crayon",
  },
  {
    badge: "MAQUETTE",
    title: "La maquette",
    text: "Cire, plâtre, ou impression 3D : la pièce prend forme avant le métal.",
    src: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=85",
    alt: "Établi de joaillier, maquette en cire",
  },
  {
    badge: "LA PIÈCE",
    title: "La création",
    text: "Métal coulé, pierres serties, finitions polies. Votre bijou unique.",
    src: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1200&q=85",
    alt: "Bague diamant terminée sur écrin de velours",
  },
];

const GALLERY_PREVIEW = [
  {
    src: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=85",
    alt: "Alliance en or chaud",
  },
  {
    src: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1200&q=85",
    alt: "Collier diamant lumière chaude",
  },
  {
    src: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=1200&q=85",
    alt: "Boucles d'oreilles perles élégantes",
  },
];

const HERBELIN_GRID = [
  {
    src: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1200&q=85",
    alt: "Montre Herbelin classique cuir",
  },
  {
    src: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=1200&q=85",
    alt: "Montre élégante française",
  },
  {
    src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1200&q=85",
    alt: "Montre acier bracelet milanais",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Une vraie écoute, des conseils sincères, un travail méticuleux. La bague de fiançailles que mon mari m'a offerte vient de chez TM, et elle est parfaite.",
    name: "Camille L.",
  },
  {
    quote:
      "J'ai fait remonter le diamant de ma grand-mère sur une nouvelle monture, le résultat est magnifique. Travail soigné, prix juste, accueil chaleureux.",
    name: "Marie T.",
  },
  {
    quote:
      "Pour notre alliance, nous avons trouvé exactement ce qu'on cherchait. L'équipe prend le temps, conseille, adapte. Une vraie joaillerie de quartier comme on en fait peu.",
    name: "Antoine & Léa",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
        <Image
          src={HERO_IMAGE}
          alt="Bague en or — atelier Trémoureux Lorient"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charbon/90 via-charbon/65 to-charbon/15" />
        <div className="absolute inset-0">
          <div className="mx-auto max-w-[1480px] h-full px-6 lg:px-12 flex flex-col justify-center pt-20">
            <Reveal>
              <p className="font-body text-[11px] md:text-[12px] uppercase tracking-[0.32em] text-or-champagne">
                Joaillier à Lorient — Depuis plus de 20 ans
              </p>
            </Reveal>
            <Reveal delayIndex={1}>
              <h1 className="font-display italic font-bold text-blanc-perle leading-[1] text-[64px] sm:text-[84px] md:text-[100px] lg:text-[112px] mt-6 max-w-[16ch]">
                Le bijou qui<br />vous ressemble.
              </h1>
            </Reveal>
            <Reveal delayIndex={2}>
              <p className="mt-8 max-w-md text-[17px] md:text-[18px] text-ivoire/85 leading-relaxed">
                Créations sur-mesure, transformation de bijoux de famille,
                horlogerie. Un atelier rue des Fontaines, au cœur de Lorient.
              </p>
            </Reveal>
            <Reveal delayIndex={3}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/creations"
                  className="px-7 py-4 bg-or-champagne text-charbon font-body font-medium text-[12px] uppercase tracking-[0.22em] hover:bg-or-clair transition-colors"
                >
                  Découvrir nos créations
                </Link>
                <Link
                  href="/contact"
                  className="px-7 py-4 border border-or-champagne text-or-champagne font-body font-medium text-[12px] uppercase tracking-[0.22em] hover:bg-or-champagne hover:text-charbon transition-colors"
                >
                  Prendre rendez-vous
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="absolute bottom-8 left-6 lg:left-12 flex items-center gap-3">
          <Stars />
          <span className="font-body text-[12px] uppercase tracking-[0.22em] text-blanc-perle/80">
            4,6/5 — Avis Google clients
          </span>
        </div>
      </section>

      {/* CHIFFRES CLÉS */}
      <section className="charbon-bg border-y border-or-champagne/15">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            {[
              { num: "20+ ans", label: "au cœur de Lorient" },
              { num: "4,6/5", label: "sur Google" },
              { num: "100%", label: "sur-mesure" },
              { num: "Herbelin", label: "Revendeur officiel" },
            ].map((m, i) => (
              <div
                key={m.label}
                className={`text-center md:px-8 py-4 ${
                  i > 0 ? "md:border-l md:border-or-champagne/30" : ""
                }`}
              >
                <p className="font-display italic text-blanc-perle text-3xl md:text-4xl">
                  {m.num}
                </p>
                <p className="mt-2 font-body text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-or-champagne">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TROIS MÉTIERS */}
      <section className="bg-blanc-perle py-28 md:py-40">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              Nos métiers
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-4 font-display italic font-bold text-charbon text-[40px] sm:text-[52px] md:text-[64px] leading-[1.05] max-w-[18ch]">
              Trois métiers réunis sous un même toit.
            </h2>
          </Reveal>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {METIERS.map((m, i) => (
              <Reveal key={m.n} delayIndex={i}>
                <div>
                  <p className="font-display italic text-or-champagne text-2xl">
                    {m.n}.
                  </p>
                  <h3 className="mt-3 font-display font-bold text-charbon text-[26px] leading-snug">
                    {m.title}
                  </h3>
                  <div className="mt-6 h-px w-12 bg-or-champagne" />
                  <p className="mt-6 text-[16px] leading-relaxed text-charbon/75">
                    {m.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AVANT / APRÈS — PROCESS */}
      <section className="charbon-bg py-28 md:py-40">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              Du croquis à la pièce
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-4 font-display italic font-bold text-blanc-perle text-[40px] sm:text-[52px] md:text-[64px] leading-[1.05] max-w-[14ch]">
              Voir naître un bijou.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 justify-items-center">
            {PROCESS.map((step, i) => (
              <Reveal key={step.badge} delayIndex={i} className="w-full max-w-[380px]">
                <article className="group border border-or-champagne/30 bg-charbon/40 overflow-hidden">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={step.src}
                      alt={step.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                      quality={90}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-or-champagne text-charbon text-[10px] font-body uppercase tracking-[0.22em]">
                      {step.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display italic text-blanc-perle text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[14px] text-blanc-perle/75 leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link
              href="/creations"
              className="font-body text-[12px] uppercase tracking-[0.32em] text-or-champagne hover:text-or-clair transition-colors link-underline"
            >
              Voir nos créations →
            </Link>
          </div>
        </div>
      </section>

      {/* GALERIE PREVIEW */}
      <section className="bg-blanc-perle py-28 md:py-40">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              Créations
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-4 font-display italic font-bold text-charbon text-[40px] sm:text-[48px] md:text-[56px] leading-[1.05] max-w-[20ch]">
              Quelques bijoux passés à l&apos;atelier.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 justify-items-center">
            {GALLERY_PREVIEW.map((item, i) => (
              <Reveal key={item.src} delayIndex={i} className="w-full max-w-[380px]">
                <div className="group overflow-hidden bg-ivoire">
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
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link
              href="/creations"
              className="font-body text-[12px] uppercase tracking-[0.32em] text-charbon hover:text-or-champagne transition-colors link-underline"
            >
              Voir toute la galerie →
            </Link>
          </div>
        </div>
      </section>

      {/* L'ATELIER — SPLIT */}
      <section id="atelier" className="charbon-bg">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          <div className="relative aspect-[4/5] lg:aspect-auto">
            <Image
              src="https://images.unsplash.com/photo-1591211127275-91eaa9e3a8a5?auto=format&fit=crop&w=1600&q=90"
              alt="Mains du joaillier au travail à l'établi"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={90}
              className="object-cover"
            />
          </div>
          <div className="flex items-center px-6 lg:px-16 py-20 lg:py-32">
            <div className="max-w-xl">
              <Reveal>
                <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
                  L&apos;atelier
                </p>
              </Reveal>
              <Reveal delayIndex={1}>
                <h2 className="mt-4 font-display italic font-bold text-blanc-perle text-[40px] sm:text-[48px] md:text-[56px] leading-[1.05]">
                  Au cœur de Lorient depuis plus de 20 ans.
                </h2>
              </Reveal>
              <Reveal delayIndex={2}>
                <div className="mt-8 space-y-6 text-[17px] leading-relaxed text-blanc-perle/85">
                  <p>
                    Installé rue des Fontaines, l&apos;atelier Trémoureux est devenu
                    une adresse de confiance pour les Lorientais. Nous concevons,
                    nous fabriquons, nous réparons. Trois gestes, un seul lieu.
                  </p>
                  <p>
                    Nos clients viennent pour une pièce particulière, repartent
                    souvent avec une histoire à raconter. Un mariage, un
                    anniversaire, une transmission — chaque bijou est lié à un
                    moment.
                  </p>
                </div>
              </Reveal>
              <Reveal delayIndex={3}>
                <p className="mt-10 font-display italic text-or-champagne text-[24px] md:text-[26px] leading-snug max-w-md">
                  « On ne fabrique pas un bijou, on accompagne un instant. »
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* HERBELIN */}
      <section className="bg-blanc-perle py-28 md:py-40">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
                  Horlogerie
                </p>
              </Reveal>
              <Reveal delayIndex={1}>
                <h2 className="mt-4 font-display italic font-bold text-charbon text-[40px] sm:text-[48px] md:text-[56px] leading-[1.05]">
                  Revendeur officiel Herbelin.
                </h2>
              </Reveal>
              <Reveal delayIndex={2}>
                <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-charbon/75">
                  <p>
                    Maison française d&apos;horlogerie depuis 1947, Herbelin
                    incarne l&apos;élégance discrète de l&apos;horlogerie française.
                    Nous sommes l&apos;un des points de vente officiels de la marque
                    à Lorient.
                  </p>
                  <p>
                    Vous trouverez en boutique la collection complète, et nous
                    nous occupons des réparations, ajustements et changements de
                    bracelet.
                  </p>
                </div>
              </Reveal>
              <Reveal delayIndex={3}>
                <Link
                  href="/horlogerie"
                  className="inline-block mt-10 font-body text-[12px] uppercase tracking-[0.32em] text-charbon hover:text-or-champagne transition-colors link-underline"
                >
                  Découvrir l&apos;horlogerie →
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {HERBELIN_GRID.map((item, i) => (
                  <Reveal key={item.src} delayIndex={i}>
                    <div className="relative aspect-[3/4] overflow-hidden bg-ivoire">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 240px"
                        quality={90}
                        className="object-cover"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section className="charbon-bg py-28 md:py-40">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              Avis clients
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-4 font-display italic font-bold text-blanc-perle text-[40px] sm:text-[52px] md:text-[64px] leading-[1.05] max-w-[18ch]">
              Ce que disent nos clients.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delayIndex={i}>
                <article className="border border-or-champagne/40 bg-ivoire/[0.04] p-8 md:p-10 h-full flex flex-col">
                  <Stars />
                  <blockquote className="mt-6 font-display italic text-blanc-perle text-[20px] md:text-[22px] leading-snug">
                    « {t.quote} »
                  </blockquote>
                  <p className="mt-auto pt-8 font-body text-[12px] uppercase tracking-[0.22em] text-or-champagne">
                    — {t.name}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINALE */}
      <section className="bg-charbon-deep py-32 md:py-44">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
              Un projet, une question ?
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <h2 className="mt-6 font-display italic font-bold text-blanc-perle text-[52px] sm:text-[68px] md:text-[80px] leading-[1]">
              Poussez la porte.
            </h2>
          </Reveal>
          <Reveal delayIndex={2}>
            <p className="mt-8 max-w-2xl mx-auto text-[18px] md:text-[20px] text-ivoire/70 leading-relaxed">
              Nous vous attendons rue des Fontaines. Pas de rendez-vous obligatoire,
              mais c&apos;est mieux pour les projets sur-mesure.
            </p>
          </Reveal>
          <Reveal delayIndex={3}>
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+33297211602"
                className="px-8 py-4 bg-or-champagne text-charbon font-body font-medium text-[14px] uppercase tracking-[0.22em] hover:bg-or-clair transition-colors"
              >
                02 97 21 16 02
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 border border-or-champagne text-or-champagne font-body font-medium text-[14px] uppercase tracking-[0.22em] hover:bg-or-champagne hover:text-charbon transition-colors"
              >
                Nous écrire
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
