"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import type { MappedBlock } from "@/types/page";
import { mapLogos } from "@/lib/mappers/blocks/logos.mapper";

interface BlockProps {
  block: MappedBlock;
}

export function LogosBlock({ block }: BlockProps) {
  const { titre, items } = mapLogos(block.data);

  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      ro.disconnect();
    };
  }, [updateArrows]);

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 240 : -240, behavior: "smooth" });
  };

  if (!items.length) return null;

  return (
    <section className="w-full py-8">
      <div className="w-full px-4">
        {/* Header : titre + flèches */}
        <div className="mb-4 flex items-center justify-between">
          {titre && (
            <h2 className="text-lg font-bold text-gray-900">{titre}</h2>
          )}

          <div className="flex items-center gap-2">
            {/* Flèche gauche */}
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Précédent"
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors disabled:cursor-default"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12.5 15L7.5 10L12.5 5"
                  stroke={canScrollLeft ? "#111111" : "#C0C0C0"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Flèche droite */}
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Suivant"
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors disabled:cursor-default"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7.5 5L12.5 10L7.5 15"
                  stroke={canScrollRight ? "#111111" : "#C0C0C0"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Carrousel */}
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto scrollbar-none"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="flex shrink-0 items-center justify-center rounded border border-gray-200 bg-white"
              style={{
                width: 150,
                height: 88,
                scrollSnapAlign: "start",
              }}
            >
              {item.image && (
                <div className="relative h-full w-full">
                  <Image
                    src={item.image}
                    alt={item.alt || `Logo ${i + 1}`}
                    fill
                    sizes="150px"
                    className="object-contain p-3"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
