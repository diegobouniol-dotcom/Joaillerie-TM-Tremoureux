import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Lightbox from "@/components/Lightbox";

export const metadata: Metadata = {
  title: "Créations — Bagues, alliances, colliers",
  description:
    "Galerie de créations joaillières réalisées à l'atelier Trémoureux à Lorient : bagues de fiançailles, alliances, colliers, boucles d'oreilles, transformations.",
  alternates: { canonical: "/creations" },
};

const GALLERY = [
  {
    src: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1400&q=85",
    alt: "Alliance en or chaud",
  },
  {
    src: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1400&q=85",
    alt: "Collier diamant lumière chaude",
  },
  {
    src: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=1400&q=85",
    alt: "Boucles d'oreilles perles élégantes",
  },
  {
    src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=85",
    alt: "Bague solitaire diamant",
  },
  {
    src: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1400&q=85",
    alt: "Pendentif fin or jaune",
  },
  {
    src: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1400&q=85",
    alt: "Bague pierre précieuse colorée",
  },
  {
    src: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=1400&q=85",
    alt: "Bracelet maille fine en or",
  },
  {
    src: "https://images.unsplash.com/photo-1631982690223-8aa4be0a2497?auto=format&fit=crop&w=1400&q=85",
    alt: "Bague design contemporaine",
  },
  {
    src: "https://images.unsplash.com/photo-1620656798932-902a3a73a268?auto=format&fit=crop&w=1400&q=85",
    alt: "Boucles d'oreilles pendantes",
  },
  {
    src: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1400&q=85",
    alt: "Collier raffiné chaîne dorée",
  },
  {
    src: "https://images.unsplash.com/photo-1584811644165-33078f50cd75?auto=format&fit=crop&w=1400&q=85",
    alt: "Alliance gravée à la main",
  },
  {
    src: "https://images.unsplash.com/photo-1602752250015-52934bc45613?auto=format&fit=crop&w=1400&q=85",
    alt: "Bague de fiançailles éclat doré",
  },
];

export default function CreationsPage() {
  return (
    <>
      <PageHero surtitle="Galerie" title="Créations.">
        <p className="font-display italic text-ivoire text-[22px] md:text-[26px] leading-snug">
          Une sélection de pièces récentes. Pour les voir en vrai, poussez la
          porte du 10 rue des Fontaines.
        </p>
      </PageHero>

      <section className="bg-blanc-perle py-20 md:py-28">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
          <Lightbox items={GALLERY} />
        </div>
      </section>
    </>
  );
}
