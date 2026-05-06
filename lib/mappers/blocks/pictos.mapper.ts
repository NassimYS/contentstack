// ─── Interfaces applicatives ────────────────────────────────────────────

export interface PictoItemData {
  titre: string;
  image: string;
  alt: string;
  lien: string;
  lien_title: string;
  legende: string;
}

export interface PictoCtaData {
  title: string;
  lien: string;
  lien_title: string;
  couleur_de_fond: string;
  type_de_clic: string;
}

export interface PictosData {
  titre: string;
  titre_ligne_2: string;
  description: string;
  aplat_de_fond: string;
  aplat_de_fond_de_coeur: string;
  items: PictoItemData[];
  cta: PictoCtaData | null;
}

// ─── Mapping ────────────────────────────────────────────────────────────

function mapItem(raw: Record<string, unknown>): PictoItemData {
  const imageGf = raw.image as Record<string, unknown> | undefined;
  const imageFile = imageGf?.image as Record<string, unknown> | undefined;
  const lien = raw.lien as Record<string, unknown> | undefined;

  return {
    titre: (raw.titre_picto as string) ?? "",
    image: (imageFile?.url as string) ?? "",
    alt: (imageGf?.alt as string) ?? "",
    lien: (lien?.href as string) ?? "#",
    lien_title: (lien?.title as string) ?? "",
    legende: (raw.legende as string) ?? "",
  };
}

function mapCta(raw: Record<string, unknown> | undefined): PictoCtaData | null {
  if (!raw) return null;

  const clic = raw.clic as Record<string, unknown> | undefined;
  const clicLien = clic?.lien as Record<string, unknown> | undefined;
  const link = raw.link as Record<string, unknown> | undefined;

  const title = (raw.title as string) || (link?.title as string) || (clicLien?.title as string) || "";
  if (!title && !link?.href && !clicLien?.href) return null;

  return {
    title,
    lien: (clicLien?.href as string) ?? (link?.href as string) ?? "#",
    lien_title: (clicLien?.title as string) ?? (link?.title as string) ?? "",
    couleur_de_fond: (raw.couleur_de_fond as string) ?? "",
    type_de_clic: (clic?.type_de_clic as string) ?? "_self",
  };
}

export function mapPictos(data: Record<string, unknown>): PictosData {
  const rawItems = (data.picto_item as Record<string, unknown>[]) ?? [];

  return {
    titre: (data.titre as string) ?? "",
    titre_ligne_2: (data.titre_ligne_2 as string) ?? "",
    description: (data.description as string) ?? "",
    aplat_de_fond: (data.aplat_de_fond as string) ?? "",
    aplat_de_fond_de_coeur: (data.aplat_de_fond_de_coeur as string) ?? "",
    items: rawItems.map(mapItem),
    cta: mapCta(data.cta as Record<string, unknown> | undefined),
  };
}
