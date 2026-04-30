
export interface CategoryItemData {
  image: string;
  alt: string;
  lien: string;
  lien_title: string;
  type_de_clic: string;
  texte: string;
  highlight: boolean;
}

export interface CategoriesData {
  items: CategoryItemData[];
  couleur_de_fond: string;
}

// ─── Mapping (noms CS → noms applicatifs) ───────────────────────────────

/**
 * Nouveau schema :
 * categorie_item[].image → GF image { image: { url }, alt }
 * categorie_item[].clic → GF clic { lien: { href, title }, type_de_clic }
 * categorie_item[].texte (mandatory)
 * categorie_item[].highlight (boolean)
 */
function mapItem(raw: Record<string, unknown>): CategoryItemData {
  const imageGf = raw.image as Record<string, unknown> | undefined;
  const imageFile = imageGf?.image as Record<string, unknown> | undefined;
  const clic = raw.clic as Record<string, unknown> | undefined;
  const lien = clic?.lien as Record<string, unknown> | undefined;

  return {
    image: (imageFile?.url as string) ?? "",
    alt: (imageGf?.alt as string) ?? "",
    lien: (lien?.href as string) ?? "#",
    lien_title: (lien?.title as string) ?? "",
    type_de_clic: (clic?.type_de_clic as string) ?? "_self",
    texte: (raw.texte as string) ?? "",
    highlight: (raw.highlight as boolean) ?? false,
  };
}

/** Point d'entrée — transforme les données brutes CS en CategoriesData */
export function mapCategories(data: Record<string, unknown>): CategoriesData {
  const rawItems = (data.categorie_item as Record<string, unknown>[]) ?? [];

  return {
    items: rawItems.map(mapItem),
    couleur_de_fond: (data.couleur_de_fond as string),
  };
}
