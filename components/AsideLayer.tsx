"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface AsideLayerContextType {
  open: (url: string) => void;
  close: () => void;
}

const AsideLayerContext = createContext<AsideLayerContextType | null>(null);

export function useAsideLayer() {
  const ctx = useContext(AsideLayerContext);
  if (!ctx) throw new Error("useAsideLayer must be used within AsideLayerProvider");
  return ctx;
}

export function AsideLayerProvider({ children }: { children: ReactNode }) {
  const [url, setUrl] = useState<string | null>(null);
  const isOpen = url !== null;

  const open = useCallback((href: string) => setUrl(href), []);
  const close = useCallback(() => setUrl(null), []);

  return (
    <AsideLayerContext.Provider value={{ open, close }}>
      {children}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 transition-opacity"
          onClick={close}
        />
      )}

      {/* Panel latéral droit */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-[500px] transform bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header avec bouton fermer */}
        <div className="flex items-center justify-end border-b p-3">
          <button
            onClick={close}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            aria-label="Fermer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Contenu iframe */}
        {url && (
          <iframe
            src={url}
            title="Aside layer"
            className="h-[calc(100%-49px)] w-full border-0"
          />
        )}
      </div>
    </AsideLayerContext.Provider>
  );
}
