import type { CsRawPage, Page, MappedBlock, PageSeo } from "@/types/page";

/**
 * Pour ajouter un nouveau content type :
 * - Ajouter une fonction mapXxx() ici
 * - Le type correspondant dans types/
 */

/** Mappe les blocs modulaires bruts en blocs typés */
function mapBlocks(rawBlocks?: Record<string, unknown>[]): MappedBlock[] {
  if (!rawBlocks || !Array.isArray(rawBlocks)) return [];

  return rawBlocks.map((block) => {
    // Chaque bloc modular_blocks est un objet avec une seule clé = le type du bloc
    const blockType = Object.keys(block).find((key) => key !== "$" && key !== "_metadata");
    if (!blockType) {
      return { type: "unknown", data: {} };
    }

    const blockData = block[blockType] as Record<string, unknown>;

    return {
      type: blockType,
      data: blockData ?? {},
      // Conserver les métadonnées cslp du bloc pour l'Edit Button
      cslp: (block as Record<string, unknown>).$ as Record<string, unknown> | undefined,
    };
  });
}

/** Mappe les métadonnées SEO */
function mapSeo(raw: CsRawPage): PageSeo {
  return {
    title: raw.seo?.title ?? raw.title ?? "", 
    description: raw.seo?.description ?? "",
  };
}

/** Transforme une page brute Contentstack en interface Page typée */
export function mapPage(raw: CsRawPage): Page {
  return {
    title: raw.title ?? "",
    url: raw.url ?? "/",
    seo: mapSeo(raw),
    blocks: mapBlocks(raw.modular_blocks as Record<string, unknown>[]),
    // Conserver les métadonnées cslp racine pour l'Edit Button
    cslp: raw.$ as Record<string, unknown> | undefined,
  };
}
