"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Print } from "@/types/print";
import type { CategoryFilter, CategoryFilterOption } from "@/types/CategoryFilter";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { GallerySection } from "@/components/home/GallerySection";
import { PrintDetailModal } from "@/components/print/PrintDetailModal";

// Isolé dans son propre composant car `useSearchParams()` exige une
// limite <Suspense> autour de lui (sans quoi Next.js échoue au
// build/prerendering) — voir son usage dans HomeClient ci-dessous.
function TiragePreselectionne({
  tirages,
  onTirageTrouve,
}: {
  tirages: Print[];
  onTirageTrouve: (tirage: Print) => void;
}) {
  // Permet au portfolio d'ouvrir directement une fiche
  // (/?tirage=3). Voir PortfolioGrid.tsx.
  const parametres = useSearchParams();
  const idDemande = parametres.get("tirage");

  useEffect(() => {
    if (!idDemande) return;
    const trouve = tirages.find((tirage) => String(tirage.id) === idDemande);
    if (trouve) onTirageTrouve(trouve);
  }, [idDemande, onTirageTrouve, tirages]);

  return null;
}

// Received as props rather than imported directly from data/prints:
// the parent (app/(shop)/page.tsx, a Server Component) fetches the
// catalog from Payload — this client component only owns the
// interactive state (filter, open modal), not the data source.
export function HomeClient({
  filtres,
  tirages,
}: {
  filtres: CategoryFilterOption[];
  tirages: Print[];
}) {
  const [categorieActive, setCategorieActive] = useState<CategoryFilter>("tous");
  const [tirageOuvert, setTirageOuvert] = useState<Print | null>(null);

  const tiragesAffiches =
    categorieActive === "tous"
      ? tirages
      : tirages.filter((tirage) => tirage.category === categorieActive);

  return (
    <div className="flex flex-1 flex-col bg-fond font-sans text-encre">
      <Suspense fallback={null}>
        <TiragePreselectionne tirages={tirages} onTirageTrouve={setTirageOuvert} />
      </Suspense>
      <Header />
      <HeroSection />
      <GallerySection
        filtres={filtres}
        categorieActive={categorieActive}
        onChangementCategorie={setCategorieActive}
        tirages={tiragesAffiches}
        onOuvrirTirage={setTirageOuvert}
      />
      <Footer />
      {tirageOuvert && (
        <PrintDetailModal
          tirage={tirageOuvert}
          onFermer={() => setTirageOuvert(null)}
        />
      )}
    </div>
  );
}
