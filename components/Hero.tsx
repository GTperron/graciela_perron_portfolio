export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="eyebrow">
          Disponible para proyectos freelance y roles junior
        </div>
        <h1>
          Graciela Perrón
          <br />
          <span className="hero-role">
            Desarrolladora <span>Full Stack</span>.
          </span>
        </h1>
        <p className="lead">
          Vengo de la administración y ahora complementando y comenzando en la
          vida del código: hoy construyo interfaces con React y Angular, las
          conecto a APIs y bases de datos propias, y cada proyecto es un paso
          más en este camino de aprendizaje continuo.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            Ver proyectos
          </a>
          <a className="btn btn-ghost" href="#contact">
            Escribime
          </a>
        </div>

        <div className="specs">
          <div className="spec">
            <div className="num">3</div>
            <div className="lbl">PROYECTOS ENTREGADOS</div>
          </div>
          <div className="spec">
            <div className="num">2</div>
            <div className="lbl">TÍTULOS UNIVERSITARIOS</div>
          </div>
          <div className="spec">
            <div className="num">Front · Back · DB</div>
            <div className="lbl">STACK COMPLETO</div>
          </div>
          <div className="spec">
            <div className="num">100%</div>
            <div className="lbl">GANAS DE APRENDER</div>
          </div>
        </div>
      </div>
    </section>
  );
}
