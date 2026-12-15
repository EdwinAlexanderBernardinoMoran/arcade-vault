// Esqueleto estático de <Nav> para el shell prerenderizado: mismo contenedor
// y logo, así la barra no "aparece de golpe" ni desplaza el contenido.
export function NavFallback() {
  return (
    <nav className="av-nav" aria-hidden="true">
      <div className="logo">
        <div className="logo-mark" />
        <div className="logo-text neon-cyan">
          ARCADE <span className="neon-magenta">VAULT</span>
        </div>
      </div>
    </nav>
  );
}
