import { cache } from "react";
import stack from "@/lib/contentstack";
import { CONTENT_TYPES } from "@/lib/contentstack.constants";
import { mapPage } from "@/lib/mappers";
import type { Page, CsRawPage } from "@/types/page";

/**
 * Queries pour le content type "Page".
 * Chaque query appelle Contentstack, applique le mapper et retourne les données typées.
 */

/** Récupère une page par son URL (dédupliqué par React.cache) */
export const getPageByUrl = cache(async (url: string): Promise<Page | null> => {
  try {
    const result = await stack
      .contentType(CONTENT_TYPES.PAGE)
      .entry()
      .includeEmbeddedItems()
      .locale(process.env.CONTENTSTACK_LOCALE ?? "fr-fr")
      .query()
      .equalTo("url", url)
      .find();

    const entries = (result as unknown as { entries: CsRawPage[] }).entries;
    if (!entries || entries.length === 0) return null;

    return mapPage(entries[0]);
  } catch (error) {
    console.error(`[getPageByUrl] Erreur pour url="${url}":`, error);
    return null;
  }
});
