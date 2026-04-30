/**
 * Mapper pour le bloc Hero Banner.
 *
 * Isole tous les noms de champs Contentstack.
 * Structure CS : visuel_desktop (GF visuel) / visuel_mobile (GF visuel)
 *                cta (GF cta → title, couleur_de_fond, link, clic GF)
 *                pre_bento (GF bandeau_pre_bento)
 */

// ─── Interfaces applicatives (consommées par le composant) ──────────────

export interface HeroMediaData {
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

export interface HeroCtaData {
  title: string;
  lien: string;
  lien_title: string;
  couleur_de_fond: string;
  type_de_clic: string;
}

export interface HeroPreBannerData {
  couleur_de_fond: string;
  texte: string;
}

export interface HeroBannerData {
  mobile: HeroMediaData;
  desktop: HeroMediaData;
  cta: HeroCtaData | null;
  pre_bento: HeroPreBannerData | null;
}

// ─── Mapping (noms CS → noms applicatifs) ───────────────────────────────

/**
 * GF visuel = { visuel: [{ image: {...} }] } ou { visuel: [{ video: {...} }] }
 */
function mapMedia(raw: Record<string, unknown> | undefined): HeroMediaData {
  if (!raw) {
    return {
      titre_ligne_1: "",
      titre_ligne_2: "",
      image_ou_video: "",
      auto_play: false,
      alt: "",
      image_de_couverture: "",
      lien: "#",
      lien_title: "",
      type_de_clic: "_self",
    };
  }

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

/**
 * GF cta = { title, couleur_de_fond, link, clic: { lien, type_de_clic } }
 */
function mapCta(raw: Record<string, unknown> | undefined): HeroCtaData | null {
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

function mapPreBanner(raw: Record<string, unknown> | undefined): HeroPreBannerData | null {
  if (!raw?.texte) return null;

  return {
    couleur_de_fond: (raw.couleur_de_fond as string) ?? "#FCF9F9",
    texte: raw.texte as string,
  };
}

/** Point d'entrée — transforme les données brutes CS en HeroBannerData */
export function mapHeroBanner(data: Record<string, unknown>): HeroBannerData {
  return {
    mobile: mapMedia(data.visuel_mobile as Record<string, unknown> | undefined),
    desktop: mapMedia(data.visuel_desktop as Record<string, unknown> | undefined),
    cta: mapCta(data.cta as Record<string, unknown> | undefined),
    pre_bento: mapPreBanner(data.pre_bento as Record<string, unknown> | undefined),
  };
}
