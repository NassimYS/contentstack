import type { MappedBlock } from "@/types/page";
import { mapTrade } from "@/lib/mappers/blocks/trade.mapper";
import Image from "next/image";
import { BentoLink } from "@/components/blocks/BentoLink";

interface BlockProps {
  block: MappedBlock;
  hideTitle?: boolean;
}

export function TradeBlock({ block, hideTitle }: BlockProps) {
  const { titre_ligne_1_bloc, titre_ligne_2_bloc, items } = mapTrade(block.data);

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto max-w-[1350px]">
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

        {/* Mobile: 2 fiches côte à côte + bannière full | Desktop: 3 colonnes (1fr 1fr 2fr) */}
        <div className="grid grid-cols-2 gap-2 md:grid-cols-[1fr_1fr_2fr]">
          {items.map((item, i) => (
            <BentoLink
              key={i}
              href={item.lien}
              select={item.type_de_clic}
              className={`group relative overflow-hidden rounded-lg ${
                i === 2
                  ? "col-span-2 h-[200px] md:col-span-1 md:h-[350px]"
                  : "h-[200px] md:h-[350px]"
              }`}
            >
              {item.image_ou_video && (
                <Image
                  src={item.image_ou_video}
                  alt={item.alt}
                  fill
                  sizes={i === 2 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                  className="object-cover"
                />
              )}
              {(item.titre_ligne_1 || item.titre_ligne_2) && (
                <div className={`absolute left-4 flex flex-col leading-tight ${
                  i === 2 ? "bottom-4" : "top-4"
                }`}>
                  {item.titre_ligne_1 && (
                    <span className="text-lg font-extrabold uppercase tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] md:text-2xl">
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
