import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * Endpoint Live Preview.
 * Utilisé par Contentstack pour déclencher un re-render en mode Preview.
 * Invalide le cache Next.js via revalidatePath sur l'URL de l'entry modifiée.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const contentType = body?.content_type_uid;
    const url = body?.entry?.url;

    if (url) {
      revalidatePath(url);
      console.log(
        `[Live Preview] Revalidation url="${url}", content_type=${contentType}`
      );
    } else {
      // Fallback : revalider tout le site si pas d'URL
      revalidatePath("/", "layout");
      console.log(
        `[Live Preview] Revalidation globale (pas d'URL), content_type=${contentType}`
      );
    }

    return NextResponse.json({ revalidated: true });
  } catch (error) {
    console.error("[Live Preview] Erreur:", error);
    return NextResponse.json(
      { revalidated: false, error: "Erreur de revalidation" },
      { status: 500 }
    );
  }
}
