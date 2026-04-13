import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageByUrl } from "@/lib/queries/page.queries";
import { PageRenderer } from "@/components/PageRenderer";


//  Route dynamique catch-all
 

interface SlugPageProps {
  params: Promise<{ slug: string[] }>;
}

/** Génère les métadonnées SEO dynamiques */
export async function generateMetadata({
  params,
}: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const url = `/${slug.join("/")}`;
  const page = await getPageByUrl(url);

  if (!page) return {};

  return {
    title: page.seo.title,
    description: page.seo.description,
  };
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const url = `/${slug.join("/")}`;
  const page = await getPageByUrl(url);

  if (!page) {
    notFound();
  }

  return (
    <main>
      <PageRenderer page={page} />
    </main>
  );
}
