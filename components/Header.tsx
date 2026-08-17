export default function Header() {
  return (
    <header>
      <nav className="wrap">
        <div className="logo">
          <span className="logo-mark">GP</span> Graciela Perrón
        </div>
        <div className="navlinks">
          <a href="#skills">Tecnologías</a>
          <a href="#projects">Proyectos</a>
          <a href="#experience">Experiencia</a>
          <a href="#about">Sobre mí</a>
        </div>
        <a className="navcta" href="#contact">
          Contacto →
        </a>
      </nav>
    </header>
  );
}
