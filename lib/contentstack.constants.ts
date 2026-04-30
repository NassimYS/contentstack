/**
 * Constantes des UIDs content types Contentstack.
 * Centraliser ici pour éviter les strings magiques partout.
 */

export const CONTENT_TYPES = {
  PAGE: "page",

  // --- Bento HP ---
  BENTO_3: "bento_3",
  BENTO_5: "bento_5",
  BENTO_7: "bento_7",
  TRADE: "trade",
  SELECTION: "selection",
  SELECTION_TRADE: "selection_trade",

  // --- Texte / Editorial ---
  TEXTE_SIMPLE: "texte_simple",
  SEO_HP: "seo_hp",
  SEO: "seo",
  EDITO: "edito",
  COLONNES: "colonnes",
  BLOC_CONTENUS: "bloc_contenus",
  BLOC_CONTENUS_FOND: "bloc_contenus_fond",
  BENTO_IMAGE_TEXTE: "bento_image_texte",

  // --- Marques / Services ---
  TIMELINE: "timeline",
  SERVICES: "services",
  PROFILS: "profils",
  PICTOS: "pictos",
  LOGOS: "logos",
  DATAS: "datas",

  // --- Média / Visuels ---
  VISUEL_FULL: "visuel_full",
  SOCIAL: "social",
  MEDIA_TITRE: "media_titre",
  INSPIRATION: "inspiration",
  IMMERSIF: "immersif",
  HERO_BANNER: "hero_banner",
  CARROUSEL: "carrousel",
  BENTO_VISUELS: "bento_visuels",
  BANNIERE: "banniere",
  QUATRE_VISUELS: "4_visuels",

  // --- Cartes / Navigation ---
  UNIVERS: "univers",
  SLIDER_CARTE: "slider_carte",
  SLIDER: "slider",
  MEA_CARTE: "mea_carte",
  GELULE: "gelule",
  CATEGORIES: "categories",

  // --- Reco / Blocs externes ---
  RECO: "reco",
  OCTIPAS: "octipas",
} as const;

export type ContentTypeUid = (typeof CONTENT_TYPES)[keyof typeof CONTENT_TYPES];

/**
 * Les 6 catégories de modular blocks et les chemins de référence
 * à inclure dans les requêtes Contentstack.
 */
export const MODULAR_BLOCK_REFERENCE_PATHS = [
  "modular_blocks.bento_hp.reference",
  "modular_blocks.texte_editorial.reference",
  "modular_blocks.marques_services.reference",
  "modular_blocks.media_visuels.reference",
  "modular_blocks.cartes_navigation.reference",
  "modular_blocks.reco_blocs_externes.reference",
] as const;
