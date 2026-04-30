"use client";

import { useAsideLayer } from "@/components/AsideLayer";
import type { ReactNode } from "react";

interface BentoLinkProps {
  href: string;
  select: string;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}


export function BentoLink({ href, select, className, style, children }: BentoLinkProps) {
  const { open } = useAsideLayer();

  if (select === "aside") {
    return (
      <button
        type="button"
        onClick={() => open(href)}
        className={className}
        style={style}
      >
        {children}
      </button>
    );
  }

  const isNewTab = select === "_blank";

  return (
    <a
      href={href}
      target={isNewTab ? "_blank" : undefined}
      rel={isNewTab ? "noopener noreferrer" : undefined}
      className={className}
      style={style}
    >
      {children}
    </a>
  );
}
