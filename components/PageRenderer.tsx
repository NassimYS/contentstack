import type { Page, MappedBlock } from "@/types/page";
import { ExampleBlock } from "@/components/blocks/ExampleBlock";

/**
 * Dispatch les blocs modulaires vers le composant React correspondant.
 * Ajouter un case par type de bloc créé dans Contentstack.
 */

/** Registre des composants blocs — ajouter ici chaque nouveau bloc */
const BLOCK_COMPONENTS: Record<
  string,
  React.ComponentType<{ block: MappedBlock }>
> = {
  example_block: ExampleBlock,
  // Ajouter ici les futurs blocs :
  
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
