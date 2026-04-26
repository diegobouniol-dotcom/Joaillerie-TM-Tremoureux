import type { ReactNode } from "react";

export default function PageHero({
  surtitle,
  title,
  children,
}: {
  surtitle: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="charbon-bg pt-40 pb-20 md:pt-52 md:pb-28">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-12">
        <p className="font-body text-[11px] uppercase tracking-[0.32em] text-or-champagne">
          {surtitle}
        </p>
        <h1 className="mt-6 font-display italic font-bold text-blanc-perle text-[48px] sm:text-[64px] md:text-[88px] leading-[1] max-w-[18ch]">
          {title}
        </h1>
        {children && (
          <div className="mt-8 max-w-2xl text-[18px] leading-relaxed text-ivoire/80">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
