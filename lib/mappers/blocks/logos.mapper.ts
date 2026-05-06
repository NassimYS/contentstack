// ─── Interfaces applicatives ────────────────────────────────────────────

export interface LogoItemData {
  image: string;
  alt: string;
}

export interface LogosData {
  titre: string;
  items: LogoItemData[];
}

// ─── Mapping ────────────────────────────────────────────────────────────

function mapItem(raw: Record<string, unknown>): LogoItemData {
  const photo = raw.photo as Record<string, unknown> | undefined;
  const imageFile = photo?.image as Record<string, unknown> | undefined;

  return {
    image: (imageFile?.url as string) ?? "",
    alt: (photo?.alt as string) ?? "",
  };
}

export function mapLogos(data: Record<string, unknown>): LogosData {
  const rawItems = (data.logo_item as Record<string, unknown>[]) ?? [];

  return {
    titre: (data.titre_ligne_2 as string) ?? "",
    items: rawItems.map(mapItem),
  };
}
