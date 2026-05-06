import type { MappedBlock } from "@/types/page";
import { mapPictos } from "@/lib/mappers/blocks/pictos.mapper";
import Image from "next/image";

interface BlockProps {
  block: MappedBlock;
}

function HeartShape({
  bgColor = "#D1E4E9",
  children,
}: {
  bgColor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto h-[80px] w-[80px] md:h-[100px] md:w-[100px]">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-0 top-0 h-[65%] w-[65%] rounded-full"
          style={{ backgroundColor: bgColor }}
        />
        <div
          className="absolute right-0 top-[22%] h-[60%] w-[60%] rounded-full"
          style={{ backgroundColor: bgColor }}
        />
        <div
          className="absolute bottom-0 left-0 h-[72%] w-[70%] rounded-br-[40px]"
          style={{ backgroundColor: bgColor }}
        />
      </div>
      <div className="relative z-10 flex h-full w-full items-center justify-center p-4 md:p-5">
        {children}
      </div>
    </div>
  );
}
export function PictosBlock({ block }: BlockProps) {
  const { titre, titre_ligne_2, description, aplat_de_fond, aplat_de_fond_de_coeur, items, cta } =
    mapPictos(block.data);

  return (
    <section
      className="w-full px-4 py-8"
      style={aplat_de_fond ? { backgroundColor: aplat_de_fond } : undefined}
    >
      <div className="mx-auto max-w-[1350px] text-center">
        {/* Titres */}
        {(titre || titre_ligne_2) && (
          <div className="mb-2">
            {titre && (
              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
                {titre}
              </h2>
            )}
            {titre_ligne_2 && (
              <p className="text-base font-semibold text-gray-700 md:text-lg">
                {titre_ligne_2}
              </p>
            )}
          </div>
        )}

        {/* Description (masquée mobile) */}
        {description && (
          <div
            className="mx-auto mb-6 hidden max-w-3xl text-sm text-gray-600 md:block"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}

        {/* Grille pictos — Mobile: 3 visibles / Desktop: 5 colonnes */}
        <div className="flex gap-4 overflow-x-auto md:justify-center md:gap-6 md:overflow-visible">
          {items.map((item, i) => (
            <a
              key={i}
              href={item.lien || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-[100px] shrink-0 flex-col items-center text-center md:w-0 md:min-w-0 md:flex-1 md:shrink"
            >
              <HeartShape bgColor={aplat_de_fond_de_coeur}>
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.alt || item.titre}
                    width={101}
                    height={101}
                    className="h-[50px] w-[50px] object-contain md:h-[60px] md:w-[60px]"
                  />
                )}
              </HeartShape>

              <span className="mt-2 text-xs font-bold text-gray-900 md:text-sm">
                {item.titre}
              </span>

              {/* Légende : masquée sur mobile */}
              {item.legende && (
                <span className="mt-1 hidden text-xs leading-tight text-gray-500 md:block">
                  {item.legende}
                </span>
              )}
            </a>
          ))}
        </div>

        {/* CTA */}
        {cta && (
          <a
            href={cta.lien || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-md px-6 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:opacity-90 md:text-base"
            style={{
              backgroundColor: cta.couleur_de_fond || "#1a1a1a",
            }}
          >
            {cta.title || cta.lien_title}
          </a>
        )}
      </div>
    </section>
  );
}
