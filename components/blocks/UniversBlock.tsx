import type { MappedBlock } from "@/types/page";
import { mapUnivers } from "@/lib/mappers/blocks/univers.mapper";
import Image from "next/image";
import { BentoLink } from "@/components/blocks/BentoLink";

interface BlockProps {
  block: MappedBlock;
}

export function UniversBlock({ block }: BlockProps) {
  const { titre, items, couleur_de_fond } = mapUnivers(block.data);

  return (
    <section
      className="w-full py-6"
      style={couleur_de_fond ? { backgroundColor: couleur_de_fond } : undefined}
    >
      <div className="mx-auto max-w-[1440px] overflow-hidden px-4">
        {/* Titre de section */}
        {titre && (
          <h2 className="mb-4 text-lg font-medium text-gray-800">
            {titre}
          </h2>
        )}

        {/* Grille horizontale — fixe à gauche, coupure à droite si dépassement */}
        <div className="flex gap-1 overflow-x-auto scrollbar-none md:overflow-hidden">
          {items.map((item, i) => (
            <BentoLink
              key={i}
              href={item.lien}
              select={item.type_de_clic}
              className="group relative shrink-0 overflow-hidden rounded-lg"
            >
              {/* Rectangle vertical : ~200×280 mobile, ~240×340 desktop */}
              <div className="relative h-[280px] w-[200px] md:h-[340px] md:w-[240px]">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.alt || item.titre}
                    fill
                    sizes="240px"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                )}

                {/* Dégradé bas pour lisibilité du titre */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Titre en bas à gauche */}
                {item.titre && (
                  <span className="absolute bottom-4 left-4 text-lg font-bold uppercase tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                    {item.titre}
                  </span>
                )}
              </div>
            </BentoLink>
          ))}
        </div>
      </div>
    </section>
  );
}
