/**
 * Types génériques pour le content type "Page".
 * Chaque content type aura son propre fichier dans types/.
 */

// --- Données brutes Contentstack (raw) ---

/** Représentation brute d'un bloc Contentstack dans la modular_blocks */
export interface CsRawBlock {
  [blockType: string]: Record<string, unknown>;
}

/** Représentation brute d'une page Contentstack */
export interface CsRawPage {
  uid: string;
  title: string;
  url: string;
  seo?: {
    title?: string;
    description?: string;
  };
  modular_blocks?: CsRawBlock[];
  /** Métadonnées cslp pour l'Edit Button */
  $?: Record<string, unknown>;
  [key: string]: unknown;
}

// --- Données mappées (consommées par React) ---

/** Métadonnées SEO d'une page */
export interface PageSeo {
  title: string;
  description: string;
}

/** Bloc générique après mapping */
export interface MappedBlock {
  /** Type du bloc (correspond à la clé dans modular_blocks) */
  type: string;
  /** Données du bloc, spécifiques à chaque type */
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
  /** Attributs cslp racine pour l'Edit Button */
  cslp?: Record<string, unknown>;
}
