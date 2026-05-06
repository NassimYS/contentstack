// ─── Interfaces applicatives ────────────────────────────────────────────

export interface ColonneItemData {
  titre: string;
  description: string;
}

export interface ColonnesData {
  titre_ligne_1_bloc: string;
  titre_ligne_2_bloc: string;
  colonnes: ColonneItemData[];
}

// ─── Mapping ────────────────────────────────────────────────────────────

function mapColonne(raw: Record<string, unknown>): ColonneItemData {
  return {
    titre: (raw.titre as string) ?? "",
    description: (raw.description as string) ?? "",
  };
}

export function mapColonnes(data: Record<string, unknown>): ColonnesData {
  const rawItems = (data.colonne as Record<string, unknown>[]) ?? [];

  return {
    titre_ligne_1_bloc: (data.titre_ligne_1_bloc as string) ?? "",
    titre_ligne_2_bloc: (data.titre_ligne_2_bloc as string) ?? "",
    colonnes: rawItems.map(mapColonne),
  };
}
