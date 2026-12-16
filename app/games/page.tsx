import type { Metadata } from "next";
import { Suspense } from "react";
import { GameLibrary } from "@/components/game-library";
import { LoadingText } from "@/components/loading-text";
import { parseCategory } from "@/lib/games";

export const metadata: Metadata = { title: "Biblioteca" };

// El hero es estático y entra en el shell prerenderizado. La biblioteca lee
// `searchParams` (filtros en la URL), así que va dentro de <Suspense>.
export default function LibraryPage({ searchParams }: Readonly<PageProps<"/games">>) {
  return (
    <div className="fade-in">
      <section className="av-hero">
        <h1 className="flicker">ARCADE VAULT</h1>
        <div className="sub">
          INSERTA UNA MONEDA PARA JUGAR <span className="blink">_</span>
        </div>
      </section>
      <Suspense fallback={<LibraryFallback />}>
        <Library searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function LibraryFallback() {
  return (
    <div className="px-4 py-20 text-center" aria-busy="true">
      <LoadingText />
    </div>
  );
}

async function Library({
  searchParams,
}: {
  readonly searchParams: PageProps<"/games">["searchParams"];
}) {
  const { q, cat } = await searchParams;
  return (
    <GameLibrary
      query={typeof q === "string" ? q : ""}
      category={parseCategory(typeof cat === "string" ? cat : undefined)}
    />
  );
}
