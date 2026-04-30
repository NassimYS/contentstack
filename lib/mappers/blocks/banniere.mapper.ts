/**
 * Mapper pour le bloc Bannière.
 *
 * Isole tous les noms de champs Contentstack.
 * Structure CS : visuels[] (1-2 items) → global_field (GF image_mobile_desktop)
 *   image_mobile_desktop = { image_mobile (GF image), clic_1 (GF clic), image_desktop (GF image), clic_2 (GF clic) }
 */

// ─── Interfaces applicatives ────────────────────────────────────────────

export interface BanniereImageData {
  image: string;
  alt: string;
  lien: string;
  lien_title: string;
  type_de_clic: string;
}

export interface BanniereItemData {
  mobile: BanniereImageData;
  desktop: BanniereImageData;
}

export interface BanniereData {
  items: BanniereItemData[];
}

// ─── Mapping ────────────────────────────────────────────────────────────

function mapImageWithClic(
  imageGf: Record<string, unknown> | undefined,
  clicGf: Record<string, unknown> | undefined
): BanniereImageData {
  const imageFile = imageGf?.image as Record<string, unknown> | undefined;
  const lien = clicGf?.lien as Record<string, unknown> | undefined;

  return {
    image: (imageFile?.url as string) ?? "",
    alt: (imageGf?.alt as string) ?? "",
    lien: (lien?.href as string) ?? "#",
    lien_title: (lien?.title as string) ?? "",
    type_de_clic: (clicGf?.type_de_clic as string) ?? "_self",
  };
}

function mapVisuel(raw: Record<string, unknown>): BanniereItemData {
  const gf = raw.global_field as Record<string, unknown> | undefined;

  return {
    mobile: mapImageWithClic(
      gf?.image_mobile as Record<string, unknown> | undefined,
      gf?.clic_1 as Record<string, unknown> | undefined
    ),
    desktop: mapImageWithClic(
      gf?.image_desktop as Record<string, unknown> | undefined,
      gf?.clic_2 as Record<string, unknown> | undefined
    ),
  };
}

/** Point d'entrée — transforme les données brutes CS en BanniereData */
export function mapBanniere(data: Record<string, unknown>): BanniereData {
  const rawVisuels = (data.visuels as Record<string, unknown>[]) ?? [];

  return {
    items: rawVisuels.map(mapVisuel),
  };
}
