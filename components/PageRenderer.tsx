import type { Page, MappedBlock } from "@/types/page";
import { BentoBlock } from "@/components/blocks/BentoBlock";
import { CategoriesBlock } from "@/components/blocks/CategoriesBlock";
import { HeroBannerBlock } from "@/components/blocks/HeroBannerBlock";
import { BanniereBlock } from "@/components/blocks/BanniereBlock";
import { UniversBlock } from "@/components/blocks/UniversBlock";
import { SelectionBlock } from "@/components/blocks/SelectionBlock";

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
          console.warn(`[PageRenderer] Bloc inconnu : "${block.type}"`);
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
