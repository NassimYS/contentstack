"use client";

import { useEffect } from "react";
import { initLivePreview } from "@/lib/live-preview";

/**
 * Composant client qui initialise le Live Preview une seule fois.
 * Inclus dans le layout racine.
 */
export function LivePreviewInitializer() {
  useEffect(() => {
    initLivePreview();
  }, []);

  return null;
}
