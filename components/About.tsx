import Image from "next/image";

const pillars = [
  {
    key: "01",
    title: "Aprendizaje constante",
    description:
      "Cada proyecto nuevo es una excusa para incorporar una herramienta o una práctica que no manejaba antes.",
  },
  {
    key: "02",
    title: "Visión sistémica",
    description:
      "Pienso el software de forma integral, conectando de manera lógica el frontend, el backend y la gestión de datos.",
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
        <div className="about-layout">
          <div className="about-intro">
            <span className="fig">Sobre mí</span>
            <h2>Desarrolladora Full Stack</h2>
            <p>
              Soy Graciela Perrón, desarrolladora Full Stack junior apasionada por
              crear soluciones tecnológicas funcionales y bien estructuradas.
            </p>
            <p>
              Hoy busco activamente sumar experiencia real: cada proyecto es una
              oportunidad para profundizar en frontend, backend y bases de datos,
              aportando dedicación y ganas de seguir aprendiendo.
            </p>
          </div>
          <div className="about-photo ticked">
            <Image
              className="about-img"
              src="/graciela.webp"
              alt="Graciela Perrón"
              fill
              sizes="(max-width: 720px) 100vw, 45vw"
              priority
            />
          </div>
        </div>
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
    </section>
  );
}
