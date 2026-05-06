import type { MappedBlock } from "@/types/page";
import { mapSeoHp } from "@/lib/mappers/blocks/TexteSeo.mapper";

interface BlockProps {
  block: MappedBlock;
}

export function TexteSeoBlock({ block }: BlockProps) {
  const { titre, description } = mapSeoHp(block.data);

  return (
    <section className="w-full px-4 py-8 md:py-12">
      <div className="mx-auto max-w-[1350px] md:max-w-3xl md:text-center">
        {titre && (
          <div
            className="mb-4 text-xl font-bold text-gray-900 md:text-2xl"
            dangerouslySetInnerHTML={{ __html: titre }}
          />
        )}
        {description && (
          <div
            className="prose prose-sm text-gray-600 md:prose-base md:mx-auto"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}
      </div>
    </section>
  );
}
