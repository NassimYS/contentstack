import type { Page, MappedBlock } from "@/types/page";
import { BentoBlock } from "@/components/blocks/BentoBlock";
import { CategoriesBlock } from "@/components/blocks/CategoriesBlock";
import { HeroBannerBlock } from "@/components/blocks/HeroBannerBlock";
import { BanniereBlock } from "@/components/blocks/BanniereBlock";
import { UniversBlock } from "@/components/blocks/UniversBlock";
import { SelectionBlock } from "@/components/blocks/SelectionBlock";
import { TradeBlock } from "@/components/blocks/TradeBlock";
import { SelectionTradeBlock } from "@/components/blocks/SelectionTradeBlock";
import { InspirationBlock } from "@/components/blocks/InspirationBlock";
import { PictosBlock } from "@/components/blocks/PictosBlock";
import { ServicesBlock } from "@/components/blocks/ServicesBlock";
import { TexteSeoBlock } from "@/components/blocks/TexteSeoBlock";
import { ColonnesBlock } from "@/components/blocks/ColonnesBlock";
import { LogosBlock } from "@/components/blocks/LogosBlock";

/**
 * Registre des composants blocs.
 * La clé = _content_type_uid retourné par Contentstack.
 */
const BLOCK_COMPONENTS: Record<
  string,
  React.ComponentType<{ block: MappedBlock }>
> = {
  bento_3: BentoBlock,
  bento_5: BentoBlock,
  bento_7: BentoBlock,
  categories: CategoriesBlock,
  hero_banner: HeroBannerBlock,
  banniere: BanniereBlock,
  univers: UniversBlock,
  selection: SelectionBlock,
  trade: TradeBlock,
  selection_trade: SelectionTradeBlock,
  inspiration: InspirationBlock,
  pictos: PictosBlock,
  services: ServicesBlock,
  seo_hp : TexteSeoBlock,
  colonnes: ColonnesBlock,
  logos: LogosBlock,
};

interface PageRendererProps {
  page: Page;
}

export function PageRenderer({ page }: PageRendererProps) {
  if (!page.blocks || page.blocks.length === 0) {
    return (
      <div className="py-12 text-center text-gray-400">
        Aucun bloc sur cette page.
      </div>
    );
  }

  return (
    <div>
      {page.blocks.map((block, index) => {
        const BlockComponent = BLOCK_COMPONENTS[block.type];

        if (!BlockComponent) {
          return (
            <div
              key={index}
              className="border border-dashed border-yellow-400 bg-yellow-50 p-4 text-sm text-yellow-700"
            >
              Bloc non supporté : <code>{block.type}</code>
            </div>
          );
        }

        return <BlockComponent key={index} block={block} />;
      })}
    </div>
  );
}
