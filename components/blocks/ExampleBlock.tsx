"use client";

import type { MappedBlock } from "@/types/page";
import { getEditAttributes } from "@/lib/live-preview";

/**
 * Exemple de composant bloc avec support Edit Button.
 * Chaque bloc a accès à ses données mappées et aux attributs cslp.
 *
 * Pour créer un nouveau bloc :
 * 1. Créer le fichier dans components/blocks/
 * 2. L'enregistrer dans BLOCK_COMPONENTS de PageRenderer.tsx
 */

interface ExampleBlockProps {
  block: MappedBlock;
}

export function ExampleBlock({ block }: ExampleBlockProps) {
  const { data, cslp } = block;

  const title = (data.title as string) ?? "";
  const description = (data.description as string) ?? "";

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-3xl">
        {title && (
          <h2
            className="mb-4 text-3xl font-bold"
            {...getEditAttributes(cslp, "title")}
          >
            {title}
          </h2>
        )}
        {description && (
          <p
            className="text-lg text-gray-600"
            {...getEditAttributes(cslp, "description")}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
