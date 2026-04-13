/**
 * Constantes des UIDs content types Contentstack.
 * Centraliser ici pour éviter les strings magiques partout.
 * Ajouter un UID par content type créé dans Contentstack.
 */

export const CONTENT_TYPES = {
  PAGE: "page",
  // Ajouter ici les futurs content types :
  
} as const;

export type ContentTypeUid = (typeof CONTENT_TYPES)[keyof typeof CONTENT_TYPES];
