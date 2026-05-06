import { cache } from "react";
import stack from "@/lib/contentstack";
import { CONTENT_TYPES } from "@/lib/contentstack.constants";
import { mapPage } from "@/lib/mappers";
import type { Page, CsRawPage, CsRawBlock, CsRawBlockCategory } from "@/types/page";

/**
 * Queries pour le content type "Page".
 *
 * Les modular blocks contiennent des références multi-content-type
 * que includeReference() ne résout pas automatiquement.
 * On fait donc un 2nd pass pour fetch chaque entry référencée.
 */

/** Clés internes Contentstack à ignorer */
const INTERNAL_KEYS = new Set(["$", "_metadata"]);

/**
 * Récupère une entry par son uid et content_type_uid.
 * Utilisé pour résoudre les références non résolues.
 */
async function fetchEntry(
  contentTypeUid: string,
  entryUid: string,
  locale: string
): Promise<Record<string, unknown> | null> {
  try {
    const result = await stack
      .contentType(contentTypeUid)
      .entry(entryUid)
      .locale(locale)
      .includeEmbeddedItems()
      .fetch();

    return result as unknown as Record<string, unknown>;
  } catch (error) {
    console.error(`[fetchEntry] Erreur pour ${contentTypeUid}/${entryUid}:`, error);
    return null;
  }
}

/**
 * Vérifie si une référence est non résolue (contient seulement uid + _content_type_uid).
 */
function isUnresolved(ref: Record<string, unknown>): boolean {
  const keys = Object.keys(ref).filter((k) => !k.startsWith("_") && k !== "uid");
  return keys.length === 0;
}

/**
 * Résout toutes les références non résolues dans les modular_blocks.
 * Modifie les blocs en place.
 */
async function resolveReferences(
  rawBlocks: CsRawBlock[] | undefined,
  locale: string
): Promise<void> {
  if (!rawBlocks || !Array.isArray(rawBlocks)) return;

  const fetches: Promise<void>[] = [];

  for (const block of rawBlocks) {
    const categoryKey = Object.keys(block).find((k) => !INTERNAL_KEYS.has(k));
    if (!categoryKey) continue;

    const categoryData = block[categoryKey] as CsRawBlockCategory;
    const references = categoryData?.reference;
    if (!Array.isArray(references)) continue;

    for (let i = 0; i < references.length; i++) {
      const ref = references[i] as Record<string, unknown>;
      const ctUid = ref._content_type_uid as string | undefined;
      const entryUid = ref.uid as string | undefined;

      if (!ctUid || !entryUid) continue;

      // Si la référence n'a que uid + _content_type_uid, elle n'est pas résolue
      if (isUnresolved(ref)) {
        const idx = i;
        fetches.push(
          fetchEntry(ctUid, entryUid, locale).then((resolved) => {
            if (resolved) {
              // Conserver _content_type_uid sur l'objet résolu
              resolved._content_type_uid = ctUid;
              references[idx] = resolved as typeof references[number];
            }
          })
        );
      }
    }
  }

  // Fetch toutes les entries en parallèle
  await Promise.all(fetches);

  // 2nd pass : résoudre les références imbriquées dans les entries résolues
  // (ex. selection_trade contient des refs vers selection et trade)
  await resolveNestedReferences(rawBlocks, locale);
}

/**
 * Parcourt les entries résolues et résout les références imbriquées
 * (tableaux contenant des objets {uid, _content_type_uid} non résolus).
 */
async function resolveNestedReferences(
  rawBlocks: CsRawBlock[],
  locale: string
): Promise<void> {
  const fetches: Promise<void>[] = [];

  for (const block of rawBlocks) {
    const categoryKey = Object.keys(block).find((k) => !INTERNAL_KEYS.has(k));
    if (!categoryKey) continue;

    const categoryData = block[categoryKey] as CsRawBlockCategory;
    const references = categoryData?.reference;
    if (!Array.isArray(references)) continue;

    for (const ref of references) {
      const entry = ref as Record<string, unknown>;

      // Parcourir chaque champ de l'entry résolue
      for (const key of Object.keys(entry)) {
        if (key.startsWith("_") || key === "$" || key === "uid" || key === "title" || key === "tags" || key === "locale") continue;

        const value = entry[key];
        if (!Array.isArray(value)) continue;

        // Vérifier si c'est un tableau de refs non résolues
        for (let i = 0; i < value.length; i++) {
          const item = value[i];
          if (typeof item !== "object" || item === null) continue;

          const nestedRef = item as Record<string, unknown>;
          const ctUid = nestedRef._content_type_uid as string | undefined;
          const entryUid = nestedRef.uid as string | undefined;

          if (ctUid && entryUid && isUnresolved(nestedRef)) {
            const idx = i;
            const arr = value;
            fetches.push(
              fetchEntry(ctUid, entryUid, locale).then((resolved) => {
                if (resolved) {
                  resolved._content_type_uid = ctUid;
                  arr[idx] = resolved;
                }
              })
            );
          }
        }
      }
    }
  }

  await Promise.all(fetches);
}

/** Récupère une page par son URL (dédupliqué par React.cache) */
export const getPageByUrl = cache(async (url: string): Promise<Page | null> => {
  const locale = process.env.CONTENTSTACK_LOCALE ?? "fr-fr";

  try {
    const result = await stack
      .contentType(CONTENT_TYPES.PAGE)
      .entry()
      .includeEmbeddedItems()
      .locale(locale)
      .query()
      .equalTo("global_field.url", url)
      .find();

    const entries = (result as unknown as { entries: CsRawPage[] }).entries;
    if (!entries || entries.length === 0) return null;

    const raw = entries[0];

    // Résoudre les références non résolues (2nd pass)
    await resolveReferences(raw.modular_blocks, locale);

    return mapPage(raw);
  } catch (error) {
    console.error(`[getPageByUrl] Erreur pour url="${url}":`, error);
    return null;
  }
});
