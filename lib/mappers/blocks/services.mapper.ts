// ─── Interfaces applicatives ────────────────────────────────────────────

export interface ServiceItemData {
  titre: string;
  etiquette: string;
  image: string;
  alt: string;
  lien: string;
  lien_title: string;
  type_de_clic: string;
}

export interface ServicesData {
  titre_1: string;
  titre_2: string;
  couleur_de_fond: string;
  items: ServiceItemData[];
}

// ─── Mapping ────────────────────────────────────────────────────────────

function mapItem(raw: Record<string, unknown>): ServiceItemData {
  const visuel = raw.visuel as Record<string, unknown> | undefined;
  const imageFile = visuel?.image as Record<string, unknown> | undefined;
  const clic = raw.clic as Record<string, unknown> | undefined;
  const lien = clic?.lien as Record<string, unknown> | undefined;

  return {
    titre: (raw.titre as string) ?? "",
    etiquette: (raw.etiquette as string) ?? "",
    image: (imageFile?.url as string) ?? "",
    alt: (visuel?.alt as string) ?? "",
    lien: (lien?.href as string) ?? "#",
    lien_title: (lien?.title as string) ?? "",
    type_de_clic: (clic?.type_de_clic as string) ?? "_self",
  };
}

export function mapServices(data: Record<string, unknown>): ServicesData {
  const rawItems = (data.visuels as Record<string, unknown>[]) ?? [];

  return {
    titre_1: (data.titre_1 as string) ?? "",
    titre_2: (data.titre_2 as string) ?? "",
    couleur_de_fond: (data.couleur_de_fond as string) ?? "",
    items: rawItems.map(mapItem),
  };
}
