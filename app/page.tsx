import { GameLibrary } from "@/components/game-library";

// Server Component: el hero es estático y no envía JS al cliente.
// Solo la búsqueda y el filtro (con estado) viven en un Client Component.
export default function Home() {
  return (
    <div className="fade-in">
      <section className="av-hero">
        <h1 className="flicker">ARCADE VAULT</h1>
        <div className="sub">
          INSERTA UNA MONEDA PARA JUGAR <span className="blink">_</span>
        </div>
      </section>
      <GameLibrary />
    </div>
  );
}
