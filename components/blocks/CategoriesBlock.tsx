import type { MappedBlock } from "@/types/page";
import { mapCategories } from "@/lib/mappers/blocks/categories.mapper";
import Image from "next/image";
import { BentoLink } from "@/components/blocks/BentoLink";

interface BlockProps {
  block: MappedBlock;
}

export function CategoriesBlock({ block }: BlockProps) {
  const { items, couleur_de_fond } = mapCategories(block.data);
  const highlightedItems = items.filter((item) => item.highlight);
  const normalItems = items.filter((item) => !item.highlight);
  const sortedItems = [...highlightedItems, ...normalItems];

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto max-w-[1350px]">
        <div
          className="flex gap-3 overflow-x-auto pb-2 scrollbar-none md:flex-wrap md:justify-center md:overflow-x-visible md:pb-0"
         
        >
          {sortedItems.map((item, i) => (
            <BentoLink
              key={i}
              href={item.lien}
              select={item.type_de_clic}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 transition-shadow hover:shadow-md md:shrink ${item.highlight ? "ring-2 ring-black" : ""}`}
              style={{ backgroundColor: couleur_de_fond }}
            >
              
              {item.image && (
                <div className="relative h-10 w-10 shrink-0 md:h-12 md:w-12">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
              )}
              <span className="whitespace-nowrap text-sm font-medium text-gray-800 md:text-base">
                {item.texte}
              </span>
            </BentoLink>
          ))}
        </div>
      </div>
    </section>
  );
}
