import type { MappedBlock } from "@/types/page";
import { mapSelectionTrade } from "@/lib/mappers/blocks/selection-trade.mapper";
import { SelectionBlock } from "@/components/blocks/SelectionBlock";
import { TradeBlock } from "@/components/blocks/TradeBlock";

interface BlockProps {
  block: MappedBlock;
}

export function SelectionTradeBlock({ block }: BlockProps) {
  const { titre_ligne_1, titre_ligne_2, selectionEntry, tradeEntry } =
    mapSelectionTrade(block.data);

  const selectionBlock: MappedBlock | null = selectionEntry
    ? { type: "selection", category: block.category, data: selectionEntry }
    : null;

  const tradeBlock: MappedBlock | null = tradeEntry
    ? { type: "trade", category: block.category, data: tradeEntry }
    : null;

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto max-w-[1350px]">
        {/* Titres propres au bloc selection_trade */}
        {(titre_ligne_1 || titre_ligne_2) && (
          <div className="mb-3">
            {titre_ligne_1 && (
              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
                {titre_ligne_1}
              </h2>
            )}
            {titre_ligne_2 && (
              <p className="text-base text-gray-600 md:text-lg">
                {titre_ligne_2}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Blocs enfants sans leurs propres titres, padding réduit */}
      <div className="[&>section]:py-1">
        {selectionBlock && <SelectionBlock block={selectionBlock} hideTitle />}
        {tradeBlock && <TradeBlock block={tradeBlock} hideTitle />}
      </div>
    </section>
  );
}
