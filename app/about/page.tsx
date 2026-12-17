import type { Metadata } from "next";
import { ContactSection } from "@/components/about/contact-section";
import { Highlights } from "@/components/about/highlights";
import { PixelDivider } from "@/components/about/pixel-divider";

export const metadata: Metadata = { title: "Acerca de" };

export default function AboutPage() {
  return (
    <div className="about fade-in">
      <section className="about-hero">
        <div className="kicker pixel neon-yellow">▸ ACERCA DE</div>
        <h1 className="about-title">ACERCA DE ARCADE VAULT</h1>
        <p className="about-mission">
          ARCADE VAULT nació del amor por los videojuegos clásicos. Nuestra misión es preservar y
          celebrar los arcades que definieron una generación, haciéndolos accesibles para todos, en
          cualquier lugar y sin costo.
        </p>
        <Highlights />
      </section>

      <PixelDivider />

      <ContactSection />
    </div>
  );
}
