/**
 * Types pour le content type "Page".
 * Structure : page → modular_blocks → catégorie → reference[] → content type séparé
 */

// --- Données brutes Contentstack (raw) ---

/** Référence résolue dans un modular block */
export interface CsRawReference {
  uid: string;
  _content_type_uid: string;
  title: string;
  $?: Record<string, unknown>;
  [key: string]: unknown;
}

/** Catégorie de modular block (contient un champ reference) */
export interface CsRawBlockCategory {
  reference?: CsRawReference[];
  $?: Record<string, unknown>;
  [key: string]: unknown;
}

/** Un élément du tableau modular_blocks (une seule clé = la catégorie) */
export interface CsRawBlock {
  [categoryKey: string]: CsRawBlockCategory | Record<string, unknown>;
}

/** Représentation brute d'une page Contentstack */
export interface CsRawPage {
  uid: string;
  title: string;
  /** Le global field "metadonnees" a pour uid "global_field" dans le schéma CS */
  global_field?: {
    titre?: string;
    url?: string;
    description?: string;
    couleur_de_fond?: Record<string, unknown>;
    afficher_breadcrumb?: boolean;
  };
  modular_blocks?: CsRawBlock[];
  $?: Record<string, unknown>;
  [key: string]: unknown;
}

// --- Données mappées (consommées par React) ---

/** Métadonnées SEO d'une page */
export interface PageSeo {
  title: string;
  description: string;
}

/** Bloc après mapping — type = _content_type_uid du content type référencé */
export interface MappedBlock {
  /** _content_type_uid du content type référencé (hero_banner, bento_5, trade, etc.) */
  type: string;
  /** Catégorie modular block d'origine (bento_hp, media_visuels, etc.) */
  category: string;
  /** Données complètes du content type référencé */
  data: Record<string, unknown>;
  /** Attributs cslp pour l'Edit Button */
  cslp?: Record<string, unknown>;
}

/** Page après passage dans le mapper */
export interface Page {
  title: string;
  url: string;
  seo: PageSeo;
  blocks: MappedBlock[];
  cslp?: Record<string, unknown>;
}
