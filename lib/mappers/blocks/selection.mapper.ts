

// ─── Interfaces applicatives ────────────────────────────────────────────

export interface SelectionVisuelData {
  titre_ligne_1: string;
  titre_ligne_2: string;
  image_ou_video: string;
  alt: string;
  lien: string;
  lien_title: string;
  type_de_clic: string;
}

export interface SelectionCtaData {
  title: string;
  lien: string;
  lien_title: string;
  couleur_de_fond: string;
  type_de_clic: string;
}

export interface SelectionData {
  titre_ligne_1_bloc: string;
  titre_ligne_2_bloc: string;
  visuel: SelectionVisuelData;
  cta: SelectionCtaData | null;
}

// ─── Mapping ────────────────────────────────────────────────────────────

/**
 * GF visuel = { visuel: [{ image: { titre_ligne_1, titre_ligne_2, clic, image } }] }
 *          ou { visuel: [{ video: { titre_ligne_1, titre_ligne_2, clic, video } }] }
 */
function mapVisuel(raw: Record<string, unknown>): SelectionVisuelData {
  const visuelBlocks = raw.visuel as Record<string, unknown>[] | undefined;
  const block = visuelBlocks?.[0] ?? {};

  const imageBlock = block.image as Record<string, unknown> | undefined;
  const videoBlock = block.video as Record<string, unknown> | undefined;
  const content = imageBlock ?? videoBlock ?? {};

  const clic = content.clic as Record<string, unknown> | undefined;
  const lien = clic?.lien as Record<string, unknown> | undefined;

  const imageGf = content.image as Record<string, unknown> | undefined;
  const videoGf = content.video as Record<string, unknown> | undefined;

  const imageFile = imageGf?.image as Record<string, unknown> | undefined;
  const videoFile = videoGf?.video as Record<string, unknown> | undefined;

  return {
    titre_ligne_1: (content.titre_ligne_1 as string) ?? "",
    titre_ligne_2: (content.titre_ligne_2 as string) ?? "",
    image_ou_video: (imageFile?.url as string) ?? (videoFile?.url as string) ?? "",
    alt: (imageGf?.alt as string) ?? (videoGf?.alt as string) ?? "",
    lien: (lien?.href as string) ?? "#",
    lien_title: (lien?.title as string) ?? "",
    type_de_clic: (clic?.type_de_clic as string) ?? "_self",
  };
}

/**
 * GF cta = { title, couleur_de_fond, link, clic: { lien, type_de_clic } }
 */
function mapCta(raw: Record<string, unknown> | undefined): SelectionCtaData | null {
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

/** Point d'entrée — transforme les données brutes CS en SelectionData */
export function mapSelection(data: Record<string, unknown>): SelectionData {
  const visuel = data.visuel as Record<string, unknown>;

  return {
    titre_ligne_1_bloc: (data.titre_ligne_1_bloc as string) ?? "",
    titre_ligne_2_bloc: (data.titre_ligne_2_bloc as string) ?? "",
    visuel: mapVisuel(visuel),
    cta: mapCta(data.cta as Record<string, unknown> | undefined),
  };
}
