import Contentstack, { Region } from "@contentstack/delivery-sdk";

/**
 * Initialisation du SDK Contentstack — côté serveur uniquement.
 * Les tokens ne sont jamais exposés côté client.
 */

const REGION_MAP: Record<string, Region> = {
  US: Region.US,
  NA: Region.US,
  EU: Region.EU,
  AZURE_NA: Region.AZURE_NA,
  AZURE_EU: Region.AZURE_EU,
};

function getRegion(): Region {
  const region = process.env.CONTENTSTACK_REGION ?? "NA";
  return REGION_MAP[region] ?? Region.US;
}

const isLivePreview =
  process.env.NEXT_PUBLIC_LIVE_PREVIEW_ENABLED === "true";

/** Stack Contentstack configuré pour le Delivery ou le Preview */
const stack = Contentstack.stack({
  apiKey: process.env.CONTENTSTACK_API_KEY!,
  deliveryToken: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
  environment: process.env.CONTENTSTACK_ENVIRONMENT!,
  branch: process.env.CONTENTSTACK_BRANCH ?? "main",
  region: getRegion(),
  live_preview: isLivePreview
    ? {
        enable: true,
        preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN!,
        host: process.env.NEXT_PUBLIC_CONTENTSTACK_API_HOST ?? "na-api.contentstack.com",
      }
    : { enable: false },
});

export default stack;
