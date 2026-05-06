export interface SeoHpData {
  titre: string;
  description: string;
}

export function mapSeoHp(data: Record<string, unknown>): SeoHpData {
  return {
    titre: (data.titre as string) ?? "",
    description: (data.description as string) ?? "",
  };
}