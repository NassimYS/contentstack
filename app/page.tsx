import type { Metadata } from "next";
import { getPageByUrl } from "@/lib/queries/page.queries";
import { PageRenderer } from "@/components/PageRenderer";

/**
 * Homepage — Server Component.
 * Récupère la page dont l'URL est "/" dans Contentstack.
 */
export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageByUrl("/");
  if (!page) return {};

  return {
    title: page.seo.title,
    description: page.seo.description,
  };
}

export default async function HomePage() {
  const page = await getPageByUrl("/");

  if (!page) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Aucun contenu trouvé pour la homepage.</p>
      </main>
    );
  }

  return (
    <main>
      <PageRenderer page={page} />
    </main>
  );
}
