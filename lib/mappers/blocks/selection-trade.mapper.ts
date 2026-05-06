// ─── Interface applicative ──────────────────────────────────────────────

export interface SelectionTradeData {
  titre_ligne_1: string;
  titre_ligne_2: string;
  selectionEntry: Record<string, unknown> | null;
  tradeEntry: Record<string, unknown> | null;
}

// ─── Mapping ────────────────────────────────────────────────────────────

/** Extrait les titres propres au bloc et les entries imbriquées */
export function mapSelectionTrade(data: Record<string, unknown>): SelectionTradeData {
  const selectionRefs = data.selection as Record<string, unknown>[] | undefined;
  const tradeRefs = data.trade as Record<string, unknown>[] | undefined;

  return {
    titre_ligne_1: (data.titre_ligne_1 as string) ?? "",
    titre_ligne_2: (data.titre_ligne_2 as string) ?? "",
    selectionEntry: selectionRefs?.[0] ?? null,
    tradeEntry: tradeRefs?.[0] ?? null,
  };
}
