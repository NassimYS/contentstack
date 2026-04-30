// ─── Interfaces applicatives ────────────────────────────────────────────

export interface UniversItemData {
  titre: string;
  image: string;
  alt: string;
  lien: string;
  lien_title: string;
  type_de_clic: string;
}

export interface UniversData {
  titre: string;
  items: UniversItemData[];
  couleur_de_fond: string;
}

// ─── Mapping ────────────────────────────────────────────────────────────

/**
 * Nouveau schema :
 * univers_item[].visuel → GF image { image: { url }, alt }
 * univers_item[].clic → GF clic { lien: { href, title }, type_de_clic }
 * univers_item[].titre_ligne_1
 */
function mapItem(raw: Record<string, unknown>): UniversItemData {
  const visuel = raw.visuel as Record<string, unknown> | undefined;
  const imageFile = visuel?.image as Record<string, unknown> | undefined;
  const clic = raw.clic as Record<string, unknown> | undefined;
  const lien = clic?.lien as Record<string, unknown> | undefined;

  return {
    titre: (raw.titre_ligne_1 as string) ?? "",
    image: (imageFile?.url as string) ?? "",
    alt: (visuel?.alt as string) ?? "",
    lien: (lien?.href as string) ?? "#",
    lien_title: (lien?.title as string) ?? "",
    type_de_clic: (clic?.type_de_clic as string) ?? "_self",
  };
}

/** Point d'entrée — transforme les données brutes CS en UniversData */
export function mapUnivers(data: Record<string, unknown>): UniversData {
  const rawItems = (data.univers_item as Record<string, unknown>[]) ?? [];

  return {
    titre: (data.titre_ligne_2 as string) ?? "",
    items: rawItems.map(mapItem),
    couleur_de_fond: (data.couleur_de_fond as string) ?? "",
  };
}
