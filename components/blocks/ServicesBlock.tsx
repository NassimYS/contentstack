import type { MappedBlock } from "@/types/page";
import { mapServices } from "@/lib/mappers/blocks/services.mapper";
import Image from "next/image";
import { BentoLink } from "@/components/blocks/BentoLink";

interface BlockProps {
  block: MappedBlock;
}

export function ServicesBlock({ block }: BlockProps) {
  const { titre_1, titre_2, couleur_de_fond, items } = mapServices(block.data);

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto max-w-[1350px]">
        {/* Mobile: intro + scroll horizontal | Desktop: 4 tuiles identiques */}

        {/* Bloc intro (CTA) — full width mobile, intégré dans la grille desktop */}
        <div className="hidden md:grid md:grid-cols-4 md:gap-2">
          <div
            className="flex flex-col items-start justify-center rounded-lg p-8"
            style={{ backgroundColor: couleur_de_fond || "#f5f5f5" }}
          >
            {titre_1 && (
              <span className="text-3xl font-black uppercase leading-none tracking-tight text-white">
                {titre_1}
              </span>
            )}
            {titre_2 && (
              <span className="mt-1 text-xl font-light text-white">
                {titre_2}
              </span>
            )}
          </div>

          {items.map((item, i) => (
            <BentoLink
              key={i}
              href={item.lien}
              select={item.type_de_clic}
              className="group relative aspect-[3/4] overflow-hidden rounded-lg"
            >
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.alt || item.titre}
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              )}
              <div className="absolute bottom-4 left-4 flex flex-col items-start">
                {item.etiquette && (
                  <span className="mb-1 inline-block rounded bg-white/90 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-gray-900">
                    {item.etiquette}
                  </span>
                )}
                {item.titre && (
                  <span className="text-base font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                    {item.titre}
                  </span>
                )}
              </div>
            </BentoLink>
          ))}
        </div>

        {/* Mobile only */}
        <div className="md:hidden">
          <div
            className="mb-2 rounded-lg p-6"
            style={{ backgroundColor: couleur_de_fond || "#f5f5f5" }}
          >
            {titre_1 && (
              <span className="text-2xl font-black uppercase leading-none tracking-tight text-white">
                {titre_1}
              </span>
            )}
            {titre_2 && (
              <span className="mt-1 block text-lg font-light text-white">
                {titre_2}
              </span>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto">
            {items.map((item, i) => (
              <BentoLink
                key={i}
                href={item.lien}
                select={item.type_de_clic}
                className="group relative aspect-[3/4] w-[60vw] shrink-0 overflow-hidden rounded-lg"
              >
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.alt || item.titre}
                    fill
                    sizes="60vw"
                    className="object-cover"
                  />
                )}
                <div className="absolute bottom-4 left-4 flex flex-col items-start">
                  {item.etiquette && (
                    <span className="mb-1 inline-block rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gray-900">
                      {item.etiquette}
                    </span>
                  )}
                  {item.titre && (
                    <span className="text-sm font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                      {item.titre}
                    </span>
                  )}
                </div>
              </BentoLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
