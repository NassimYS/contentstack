import type { BentoItemData } from "./bento.mapper";

// ─── Interfaces applicatives ────────────────────────────────────────────

export interface TradeData {
  titre_ligne_1_bloc: string;
  titre_ligne_2_bloc: string;
  items: BentoItemData[];
}

// ─── Mapping ────────────────────────────────────────────────────────────

function mapItem(raw: Record<string, unknown>): BentoItemData {
  const visuelBlocks = raw.visuel as Record<string, unknown>[] | undefined;
  const block = visuelBlocks?.[0] ?? {};

  const imageBlock = block.image as Record<string, unknown> | undefined;
  const videoBlock = block.video as Record<string, unknown> | undefined;
  const content = imageBlock ?? videoBlock ?? {};

  const clic = content.clic as Record<string, unknown> | undefined;
  const lien = clic?.lien as Record<string, unknown> | undefined;

  const imageGf = content.image as Record<string, unknown> | undefined;
  const videoGf = content.video as Record<string, unknown> | undefined;

  const imageFile = imageGf?.image as Record<string, unknown> | undefined;
  const videoFile = videoGf?.video as Record<string, unknown> | undefined;
  const coverFile = videoGf?.image_de_couverture as Record<string, unknown> | undefined;

  return {
    titre_ligne_1: (content.titre_ligne_1 as string) ?? "",
    titre_ligne_2: (content.titre_ligne_2 as string) ?? "",
    image_ou_video: (imageFile?.url as string) ?? (videoFile?.url as string) ?? "",
    auto_play: (videoGf?.auto_play as boolean) ?? false,
    alt: (imageGf?.alt as string) ?? (videoGf?.alt as string) ?? "",
    image_de_couverture: (coverFile?.url as string) ?? "",
    lien: (lien?.href as string) ?? "#",
    lien_title: (lien?.title as string) ?? "",
    type_de_clic: (clic?.type_de_clic as string) ?? "_self",
  };
}

/** Point d'entrée — transforme les données brutes CS en TradeData */
export function mapTrade(data: Record<string, unknown>): TradeData {
  const rawItems = (data.visuel as Record<string, unknown>[]) ?? [];

  return {
    titre_ligne_1_bloc: (data.titre_ligne_1_bloc as string) ?? "",
    titre_ligne_2_bloc: (data.titre_ligne_2_bloc as string) ?? "",
    items: rawItems.map(mapItem),
  };
}
