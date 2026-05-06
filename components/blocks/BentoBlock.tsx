import type { MappedBlock } from "@/types/page";
import { mapBento } from "@/lib/mappers/blocks/bento.mapper";
import Image from "next/image";
import { BentoLink } from "@/components/blocks/BentoLink";

interface BlockProps {
  block: MappedBlock;
}

const GRID_CLASSES: Record<string, string> = {
  bento_3: "grid grid-cols-1 gap-2 md:grid-cols-3",
  bento_5: "grid grid-cols-2 gap-2 md:grid-cols-[490fr_220fr_220fr_406fr] md:grid-rows-2 md:h-[430px]",
  bento_7: "grid grid-cols-2 gap-2 md:grid-cols-[2fr_1fr_1fr_1fr_1fr] md:grid-rows-2 md:h-[430px]",
};

const ITEM_CLASSES: Record<string, string[]> = {
  bento_3: [
    "h-[200px] md:h-[400px]",
    "h-[200px] md:h-[400px]",
    "h-[200px] md:h-[400px]",
  ],
  bento_5: [
    "col-span-2 h-[200px] md:col-span-1 md:col-start-1 md:row-start-1 md:row-span-2 md:h-auto",
    "h-[160px] md:col-start-2 md:row-start-1 md:h-auto",
    "h-[160px] md:col-start-3 md:row-start-1 md:h-auto",
    "col-span-2 h-[160px] md:col-start-2 md:col-span-2 md:row-start-2 md:h-auto",
    "col-span-2 h-[200px] md:col-start-4 md:col-span-1 md:row-start-1 md:row-span-2 md:h-auto",
  ],
  bento_7: [
    "col-span-2 h-[200px] md:col-span-1 md:col-start-1 md:row-start-1 md:row-span-2 md:h-auto",
    "h-[160px] md:col-start-2 md:row-start-1 md:h-auto",
    "h-[160px] md:col-start-3 md:row-start-1 md:h-auto",
    "col-span-2 h-[160px] md:col-start-2 md:col-span-2 md:row-start-2 md:h-auto",
    "col-span-2 h-[200px] md:col-start-4 md:col-span-2 md:row-start-1 md:h-auto",
    "h-[160px] md:col-start-4 md:row-start-2 md:h-auto",
    "h-[160px] md:col-start-5 md:row-start-2 md:h-auto",
  ],
};

export function BentoBlock({ block }: BlockProps) {
  const { type } = block;
  const bento = mapBento(block.data);
  const gridClasses = GRID_CLASSES[type] ?? GRID_CLASSES.bento_7;
  const itemClasses = ITEM_CLASSES[type] ?? ITEM_CLASSES.bento_7;

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto max-w-[1350px]">
        {bento.pre_bento && (
          <div
            className="py-2 text-center text-sm font-medium"
            style={{ backgroundColor: bento.pre_bento.couleur_de_fond }}
          >
            <span dangerouslySetInnerHTML={{ __html: bento.pre_bento.texte }} />
          </div>
        )}

        <div className={gridClasses}>
          {bento.bento.map((item, i) => (
            <BentoLink
              key={i}
              href={item.lien}
              select={item.type_de_clic}
              className={`group relative overflow-hidden ${itemClasses[i] ?? ""}`}
            >
              {item.image_ou_video && (
                <Image
                  src={item.image_ou_video}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              {(item.titre_ligne_1 || item.titre_ligne_2) && (
                <div className="absolute top-4 left-4 flex flex-col leading-none">
                  {item.titre_ligne_1 && (
                    <span className="text-2xl font-extrabold uppercase tracking-tight text-white [font-stretch:condensed] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                      {item.titre_ligne_1}
                    </span>
                  )}
                  {item.titre_ligne_2 && (
                    <span className="text-base font-bold uppercase tracking-tight text-white [font-stretch:condensed] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] md:text-lg">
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

