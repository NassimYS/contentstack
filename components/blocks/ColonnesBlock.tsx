import type { MappedBlock } from "@/types/page";
import { mapColonnes } from "@/lib/mappers/blocks/colonnes.mapper";

interface BlockProps {
  block: MappedBlock;
}

export function ColonnesBlock({ block }: BlockProps) {
  const { titre_ligne_1_bloc, titre_ligne_2_bloc, colonnes } = mapColonnes(block.data);

  return (
    <section className="w-full px-4 py-8 md:py-12">
      <div className="mx-auto max-w-[1350px]">
        {(titre_ligne_1_bloc || titre_ligne_2_bloc) && (
          <div className="mb-4 md:mb-6">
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

        {/* Mobile: colonne unique | Desktop: grille selon le nombre de colonnes */}
        <div className="flex flex-col gap-6 md:grid md:gap-8" style={{ gridTemplateColumns: `repeat(${colonnes.length}, 1fr)` }}>
          {colonnes.map((col, i) => (
            <div key={i}>
              {col.titre && (
                <h3 className="mb-2 text-base font-bold text-gray-900 md:text-lg">
                  {col.titre}
                </h3>
              )}
              {col.description && (
                <div
                  className="prose prose-sm text-gray-600"
                  dangerouslySetInnerHTML={{ __html: col.description }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
