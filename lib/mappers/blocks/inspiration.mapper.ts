export interface InspirationItemData {
  titre_ligne_1: string;
  titre_ligne_2: string;
  image_ou_video: string;
  alt: string;
  lien: string;
  lien_title: string;
  type_de_clic: string;
}

export interface InspirationData {
  titre_ligne_1_bloc: string;
  titre_ligne_2_bloc: string;
  items: InspirationItemData[];
}

function mapItem(raw: Record<string, unknown>): InspirationItemData {
  const imageBlock = raw.image as Record<string, unknown> | undefined;
  const videoBlock = raw.video as Record<string, unknown> | undefined;
  const content = imageBlock ?? videoBlock ?? {};

  const clic = content.clic as Record<string, unknown> | undefined;
  const lien = clic?.lien as Record<string, unknown> | undefined;

  const imageGf = content.image as Record<string, unknown> | undefined;
  const videoGf = content.video as Record<string, unknown> | undefined;

  const imageFile = imageGf?.image as Record<string, unknown> | undefined;
  const videoFile = videoGf?.video as Record<string, unknown> | undefined;

  return {
    titre_ligne_1: (content.titre_ligne_1 as string) ?? "",
    titre_ligne_2: (content.titre_ligne_2 as string) ?? "",
    image_ou_video: (imageFile?.url as string) ?? (videoFile?.url as string) ?? "",
    alt: (imageGf?.alt as string) ?? (videoGf?.alt as string) ?? "",
    lien: (lien?.href as string) ?? "#",
    lien_title: (lien?.title as string) ?? "",
    type_de_clic: (clic?.type_de_clic as string) ?? "_self",
  };
}

export function mapInspiration(data: Record<string, unknown>): InspirationData {
  const visuelGfs = (data.visuel as Record<string, unknown>[]) ?? [];

  // Chaque élément est un GF visuel { visuel: [{ image: {...} }] }
  const items = visuelGfs.slice(0, 4).map((gf) => {
    const blocks = (gf.visuel as Record<string, unknown>[]) ?? [];
    return mapItem(blocks[0] ?? {});
  });

  return {
    titre_ligne_1_bloc: (data.titre_ligne_1 as string) ?? "",
    titre_ligne_2_bloc: (data.titre_ligne_2 as string) ?? "",
    items,
  };
}