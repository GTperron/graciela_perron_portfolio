const projects = [
  {
    year: "2026",
    title: "mundo_dev",
    description:
      "Página para la comercialización de cursos y contenidos digitales. Aplicación full stack construida con React en el frontend y una API en Node.js/Express conectada a MongoDB para la persistencia de datos.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    year: "2026",
    title: "empresa_cs",
    status: "En desarrollo",
    description:
      "Sistema de gestión con frontend en Angular y backend en Java, apoyado en PostgreSQL como base de datos relacional.",
    stack: ["Java", "Angular", "PostgreSQL"],
  },
  {
    year: "2025",
    title: "pagina_bazar",
    description:
      "Sitio de e-commerce desarrollado en equipo, con maquetado y lógica de compra en HTML y JavaScript.",
    stack: ["HTML", "JavaScript"],
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="section-head">
          <span className="fig">Proyectos</span>
          <h2>Trabajo reciente</h2>
          <p>
            Proyectos donde apliqué el stack completo, de la interfaz a la base
            de datos.
          </p>
        </div>

        {projects.map((project) => (
          <div className="project" key={project.title}>
            <div className="yr mono">{project.year}</div>
            <div>
              <h3>
                {project.title}
                {project.status && (
                  <span className="status">{project.status}</span>
                )}
              </h3>
              <p>{project.description}</p>
              <div className="stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
