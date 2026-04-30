
// ─── Interfaces applicatives (consommées par le composant) ──────────────

export interface BentoItemData {
  titre_ligne_1: string;
  titre_ligne_2: string;
  image_ou_video: string;
  auto_play: boolean;
  alt: string;
  image_de_couverture: string;
  lien: string;
  lien_title: string;
  type_de_clic: string;
}

export interface BentoPreBannerData {
  couleur_de_fond: string;
  texte: string;
}

export interface BentoData {
  bento: BentoItemData[];
  pre_bento: BentoPreBannerData | null;
}

// ─── Mapping (noms CS → noms applicatifs) ───────────────────────────────

/**
 * Nouveau GF `visuel` : structure blocks
 * bento[] = GF visuel, chaque instance contient :
 *   visuel: [{ image: { titre_ligne_1, titre_ligne_2, clic: { lien, type_de_clic }, image: { image, alt } } }]
 *   ou
 *   visuel: [{ video: { titre_ligne_1, titre_ligne_2, clic: { lien, type_de_clic }, video: { video, alt, auto_play, image_de_couverture } } }]
 */
function mapItem(raw: Record<string, unknown>): BentoItemData {
  // Le GF visuel contient un champ "visuel" qui est un modular block (array)
  const visuelBlocks = raw.visuel as Record<string, unknown>[] | undefined;
  const block = visuelBlocks?.[0] ?? {};

  // Déterminer si c'est un bloc image ou video
  const imageBlock = block.image as Record<string, unknown> | undefined;
  const videoBlock = block.video as Record<string, unknown> | undefined;
  const content = imageBlock ?? videoBlock ?? {};

  // Extraire clic GF
  const clic = content.clic as Record<string, unknown> | undefined;
  const lien = clic?.lien as Record<string, unknown> | undefined;

  // Extraire media (image GF ou video GF)
  const imageGf = content.image as Record<string, unknown> | undefined;
  const videoGf = content.video as Record<string, unknown> | undefined;

  // Image : imageGf.image.url | Video : videoGf.video.url
  const imageFile = imageGf?.image as Record<string, unknown> | undefined;
  const videoFile = videoGf?.video as Record<string, unknown> | undefined;
  const coverFile = videoGf?.image_de_couverture as Record<string, unknown> | undefined;

  return {
    titre_ligne_1: (content.titre_ligne_1 as string) ?? "",
    titre_ligne_2: (content.titre_ligne_2 as string) ?? "",
    image_ou_video: (imageFile?.url as string) ?? (videoFile?.url as string) ?? "",
    auto_play: (videoGf?.auto_play as boolean) ?? false,
    alt: (imageGf?.alt as string) ?? (videoGf?.alt as string) ?? "",
    image_de_couverture: (coverFile?.url as string) ?? "",
    lien: (lien?.href as string) ?? "#",
    lien_title: (lien?.title as string) ?? "",
    type_de_clic: (clic?.type_de_clic as string) ?? "_self",
  };
}

function mapPreBanner(raw: Record<string, unknown>): BentoPreBannerData | null {
  const preBento = raw.pre_bento as Record<string, unknown> | undefined;
  if (!preBento?.texte) return null;

  return {
    couleur_de_fond: (preBento.couleur_de_fond as string) ?? "",
    texte: preBento.texte as string,
  };
}

/** Point d'entrée — transforme les données brutes CS en BentoData */
export function mapBento(data: Record<string, unknown>): BentoData {
  const rawItems = (data.bento as Record<string, unknown>[]) ?? [];

  return {
    bento: rawItems.map(mapItem),
    pre_bento: mapPreBanner(data),
  };
}
