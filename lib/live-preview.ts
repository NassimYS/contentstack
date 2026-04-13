"use client";

import ContentstackLivePreview from "@contentstack/live-preview-utils";

/**
 * Initialisation du Live Preview côté client.
 * Appelé une seule fois dans le layout racine.
 */
export function initLivePreview() {
  const isEnabled =
    process.env.NEXT_PUBLIC_LIVE_PREVIEW_ENABLED === "true";

  if (!isEnabled) return;

  // En v4, init() ne prend aucun paramètre.
  // La config est lue depuis les variables NEXT_PUBLIC_* automatiquement.
  ContentstackLivePreview.init();
}

/**
 * Retourne les attributs data-cslp pour un champ donné.
 * À utiliser dans les composants blocs pour l'Edit Button.
 *
 * @param cslp - Objet $ retourné par le mapper (raw.$)
 * @param fieldName - Nom du champ dans le content type
 * @returns Objet d'attributs à spreader sur un élément HTML, ou {}
 */
export function getEditAttributes(
  cslp: Record<string, unknown> | undefined,
  fieldName: string
): Record<string, string> {
  const isEnabled =
    process.env.NEXT_PUBLIC_LIVE_PREVIEW_ENABLED === "true";

  if (!isEnabled || !cslp || !cslp[fieldName]) return {};

  const value = cslp[fieldName];
  if (typeof value === "object" && value !== null && "data-cslp" in value) {
    return { "data-cslp": (value as { "data-cslp": string })["data-cslp"] };
  }

  return {};
}
