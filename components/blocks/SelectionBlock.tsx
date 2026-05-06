import type { MappedBlock } from "@/types/page";
import { mapSelection } from "@/lib/mappers/blocks/selection.mapper";
import Image from "next/image";
import { BentoLink } from "@/components/blocks/BentoLink";

interface BlockProps {
  block: MappedBlock;
  hideTitle?: boolean;
}

export function SelectionBlock({ block, hideTitle }: BlockProps) {
  const { titre_ligne_1_bloc, titre_ligne_2_bloc, visuel, cta } = mapSelection(block.data);

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto max-w-[1350px]">
        {/* Titres du bloc au-dessus */}
        {!hideTitle && (titre_ligne_1_bloc || titre_ligne_2_bloc) && (
          <div className="mb-3">
            {titre_ligne_1_bloc && (
              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
                {titre_ligne_1_bloc}
              </h2>
            )}
            {titre_ligne_2_bloc && (
              <p className="text-base text-gray-600 md:text-lg">
                {titre_ligne_2_bloc}
              </p>
            )}
          </div>
        )}

        {/* Image + overlay */}
        <div className="group relative h-[250px] w-full overflow-hidden rounded-lg md:h-[400px]">
          {/* Image cliquable (couvre tout le bloc) */}
          <BentoLink
            href={visuel.lien}
            select={visuel.type_de_clic}
            className="absolute inset-0"
          >
            <Image
              src={visuel.image_ou_video}
              alt={visuel.alt}
              fill
              sizes="(max-width: 768px) 100vw, 1350px"
              className="object-cover"
            />
          </BentoLink>

          {/* Overlay : titres au milieu à gauche + CTA sous les titres */}
          <div className="pointer-events-none absolute inset-y-0 left-0 flex flex-col justify-center px-6 md:px-10">
            {visuel.titre_ligne_1 && (
              <span className="text-2xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] md:text-4xl">
                {visuel.titre_ligne_1}
              </span>
            )}
            {visuel.titre_ligne_2 && (
              <span className="text-lg font-bold uppercase tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] md:text-2xl">
                {visuel.titre_ligne_2}
              </span>
            )}
            {cta && (
              <BentoLink
                href={cta.lien}
                select={cta.type_de_clic}
                className="pointer-events-auto mt-4 inline-block w-fit rounded-md bg-white px-5 py-2 text-sm font-bold text-gray-900 shadow-md transition-colors hover:bg-gray-100 md:px-6 md:py-3 md:text-base"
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
