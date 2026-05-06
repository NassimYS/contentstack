import { BentoLink } from "@/components/blocks/BentoLink";
import { mapInspiration } from "@/lib/mappers/blocks/inspiration.mapper";
import type { MappedBlock } from "@/types/page";
import Image from "next/image";

interface BlockProps {
  block: MappedBlock;
}

export function InspirationBlock({ block }: BlockProps) {
  const { titre_ligne_1_bloc, titre_ligne_2_bloc, items } = mapInspiration(block.data);

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto max-w-[1350px]">
        {(titre_ligne_1_bloc || titre_ligne_2_bloc) && (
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

        <div className="grid grid-cols-2 overflow-hidden rounded-lg">
          {items.map((item, index) => (
            <BentoLink
              key={index}
              href={item.lien}
              select={item.type_de_clic}
              className="group relative aspect-square overflow-hidden"
            >
              {item.image_ou_video && (
                <Image
                  src={item.image_ou_video}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              )}

              {(item.titre_ligne_1 || item.titre_ligne_2) && (
                <div className="absolute bottom-4 right-4 flex max-w-[75%] flex-col items-end text-right leading-tight">
                  {item.titre_ligne_1 && (
                    <span className="text-base font-extrabold uppercase tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] md:text-2xl">
                      {item.titre_ligne_1}
                    </span>
                  )}
                  {item.titre_ligne_2 && (
                    <span className="text-sm font-bold uppercase tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] md:text-lg">
                      {item.titre_ligne_2}
                    </span>
                  )}
                </div>
              )}
            </BentoLink>
          ))}
        </div>
      </div>
    </section>
  );
}