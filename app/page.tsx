import { Suspense } from "react";
import { GameLibrary } from "@/components/game-library";
import { parseCategory } from "@/lib/games";

// El hero es estático y entra en el shell prerenderizado. La biblioteca lee
// `searchParams` (filtros en la URL), así que va dentro de <Suspense>.
export default function Home({ searchParams }: PageProps<"/">) {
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
    <div
      className="pixel px-4 py-20 text-center text-[11px] tracking-[0.18em] text-ink-faint"
      aria-busy="true"
    >
      CARGANDO<span className="blink">_</span>
    </div>
  );
}

async function Library({
  searchParams,
}: {
  readonly searchParams: PageProps<"/">["searchParams"];
}) {
  const { q, cat } = await searchParams;
  return (
    <GameLibrary
      query={typeof q === "string" ? q : ""}
      category={parseCategory(typeof cat === "string" ? cat : undefined)}
    />
  );
}
