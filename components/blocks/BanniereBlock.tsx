import type { MappedBlock } from "@/types/page";
import { mapBanniere } from "@/lib/mappers/blocks/banniere.mapper";
import Image from "next/image";
import { BentoLink } from "@/components/blocks/BentoLink";

interface BlockProps {
  block: MappedBlock;
}

export function BanniereBlock({ block }: BlockProps) {
  const { items } = mapBanniere(block.data);
  const isSingle = items.length === 1;

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-col gap-2 md:flex-row">
          {items.map((item, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-lg ${
                isSingle
                  ? "h-[200px] w-full md:h-[160px]"
                  : "h-[200px] w-full md:h-[160px] md:w-1/2"
              }`}
            >
              {/* Mobile */}
              <BentoLink
                href={item.mobile.lien}
                select={item.mobile.type_de_clic}
                className="absolute inset-0 md:hidden"
              >
                {item.mobile.image && (
                  <Image
                    src={item.mobile.image}
                    alt={item.mobile.alt}
                    fill
                    sizes={isSingle ? "100vw" : "100vw"}
                    className="object-cover"
                  />
                )}
              </BentoLink>

              {/* Desktop */}
              <BentoLink
                href={item.desktop.lien}
                select={item.desktop.type_de_clic}
                className="absolute inset-0 hidden md:block"
              >
                {item.desktop.image && (
                  <Image
                    src={item.desktop.image}
                    alt={item.desktop.alt}
                    fill
                    sizes={isSingle ? "1350px" : "675px"}
                    className="object-cover"
                  />
                )}
              </BentoLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
