import type { MappedBlock } from "@/types/page";
import { mapHeroBanner } from "@/lib/mappers/blocks/hero-banner.mapper";
import Image from "next/image";
import { BentoLink } from "@/components/blocks/BentoLink";

interface BlockProps {
  block: MappedBlock;
}

export function HeroBannerBlock({ block }: BlockProps) {
  const { mobile, desktop, cta, pre_bento } = mapHeroBanner(block.data);

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto max-w-[1350px]">
        {pre_bento && (
          <div
            className="py-2 text-center text-sm font-medium"
            style={{ backgroundColor: pre_bento.couleur_de_fond }}
          >
            <span dangerouslySetInnerHTML={{ __html: pre_bento.texte }} />
          </div>
        )}

        <div className="relative h-[300px] w-full overflow-hidden rounded-lg md:h-[500px]">
          {/* Mobile image */}
          <BentoLink
            href={mobile.lien}
            select={mobile.type_de_clic}
            className="absolute inset-0 md:hidden"
          >
            <Image
              src={mobile.image_ou_video}
              alt={mobile.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </BentoLink>

          {/* Desktop image */}
          <BentoLink
            href={desktop.lien}
            select={desktop.type_de_clic}
            className="absolute inset-0 hidden md:block"
          >
            <Image
              src={desktop.image_ou_video}
              alt={desktop.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </BentoLink>

          {/* Overlay : titres + CTA */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-4">
            {/* Mobile titles */}
            <div className="flex flex-col items-center leading-tight md:hidden">
              <span className="text-3xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                {mobile.titre_ligne_1}
              </span>
              <span className="text-3xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                {mobile.titre_ligne_2}
              </span>
            </div>

            {/* Desktop titles */}
            <div className="hidden flex-col items-center leading-tight md:flex">
              <span className="text-6xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                {desktop.titre_ligne_1}
              </span>
              <span className="text-6xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                {desktop.titre_ligne_2}
              </span>
            </div>

            {cta && (
              <BentoLink
                href={cta.lien}
                select={cta.type_de_clic}
                className="pointer-events-auto rounded-md px-6 py-3 text-sm font-bold uppercase text-white shadow-lg transition-colors hover:opacity-90 md:px-8 md:py-4 md:text-base"
                style={{ backgroundColor: cta.couleur_de_fond }}
              >
                {cta.title || cta.lien_title}
              </BentoLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
