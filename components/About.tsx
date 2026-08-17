const pillars = [
  {
    key: "01",
    title: "Aprendizaje constante",
    description:
      "Cada proyecto nuevo es una excusa para incorporar una herramienta o una práctica que no manejaba antes.",
  },
  {
    key: "02",
    title: "Mirada de proceso",
    description:
      "Pienso el software como un sistema con entradas, salidas y puntos de control, herencia directa de mi formación en administración.",
  },
  {
    key: "03",
    title: "Compromiso con crecer",
    description:
      "Busco sumar experiencia real y feedback de equipos con más trayectoria para acelerar mi curva de aprendizaje.",
  },
];

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="section-head">
          <span className="fig">Fig. 04 — Sobre mí</span>
          <h2>De la administración al código</h2>
        </div>
        <div className="about-box ticked">
          <p>
            Soy Graciela Perrón. Vengo del mundo de la administración, y esa
            mirada de proceso, cómo se organizan y se conectan las partes de un
            sistema, la volqué al desarrollo de software cuando decidí formarme
            como programadora.
          </p>
          <p>
            Hoy estoy dando mis primeros pasos como desarrolladora full stack y
            busco activamente sumar experiencia real: cada proyecto es una
            oportunidad para profundizar en frontend, backend y bases de datos, y
            para seguir aprendiendo de quienes ya tienen el camino recorrido.
          </p>
          <div className="pillars">
            {pillars.map((pillar) => (
              <div className="pillar" key={pillar.key}>
                <div className="k">{pillar.key}</div>
                <h4>{pillar.title}</h4>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
