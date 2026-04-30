import type {
  CsRawPage,
  CsRawBlock,
  CsRawBlockCategory,
  CsRawReference,
  Page,
  MappedBlock,
  PageSeo,
} from "@/types/page";

/**
 * Mapper pour le content type "Page".
 *
 * Structure Contentstack :
 *   modular_blocks[i] → { catégorie: { reference: [ { _content_type_uid, ...data } ] } }
 *
 * Le mapper extrait chaque référence résolue et produit un MappedBlock
 * dont le `type` est le _content_type_uid du content type référencé.
 */

/** Clés internes Contentstack à ignorer dans les modular blocks */
const INTERNAL_KEYS = new Set(["$", "_metadata"]);

/**
 * Transforme le tableau brut modular_blocks en blocs typés.
 * Chaque catégorie (bento_hp, media_visuels, etc.) contient un champ `reference`
 * qui est un tableau de content types résolus par includeReference().
 */
function mapBlocks(rawBlocks?: CsRawBlock[]): MappedBlock[] {
  if (!rawBlocks || !Array.isArray(rawBlocks)) return [];

  const mapped: MappedBlock[] = [];

  for (const block of rawBlocks) {
    // 1. Trouver la clé de catégorie (bento_hp, media_visuels, etc.)
    const categoryKey = Object.keys(block).find(
      (key) => !INTERNAL_KEYS.has(key)
    );
    if (!categoryKey) continue;

    const categoryData = block[categoryKey] as CsRawBlockCategory;
    if (!categoryData) continue;

    // 2. Extraire les références résolues
    const references = categoryData.reference;
    if (!Array.isArray(references) || references.length === 0) continue;

    // 3. Chaque référence = un bloc à rendre
    for (const ref of references) {
      const refData = ref as CsRawReference;
      const contentTypeUid = refData._content_type_uid;

      if (!contentTypeUid) {
        console.warn(`[mapBlocks] Référence sans _content_type_uid dans "${categoryKey}"`);
        continue;
      }

      mapped.push({
        type: contentTypeUid,
        category: categoryKey,
        data: refData as unknown as Record<string, unknown>,
        cslp: refData.$ as Record<string, unknown> | undefined,
      });
    }
  }

  return mapped;
}

/** Mappe les métadonnées SEO */
function mapSeo(raw: CsRawPage): PageSeo {
  return {
    title: raw.global_field?.titre ?? raw.title ?? "",
    description: raw.global_field?.description ?? "",
  };
}

/** Transforme une page brute Contentstack en interface Page typée */
export function mapPage(raw: CsRawPage): Page {
  return {
    title: raw.title ?? "",
    url: raw.global_field?.url ?? "/",
    seo: mapSeo(raw),
    blocks: mapBlocks(raw.modular_blocks),
    cslp: raw.$ as Record<string, unknown> | undefined,
  };
}
