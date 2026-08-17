const skillGroups = [
  {
    title: "Frontend",
    subtitle: "Interfaces y experiencia de usuario",
    tags: ["HTML", "JavaScript", "TypeScript", "React", "Next.js", "Angular"],
  },
  {
    title: "Backend",
    subtitle: "Lógica de servidor y APIs",
    tags: ["Node.js", "Express", "Java"],
  },
  {
    title: "Bases de datos",
    subtitle: "Modelado y persistencia",
    tags: ["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "Mongoose"],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head">
          <span className="fig">Tecnologías</span>
          <h2>Herramientas de trabajo</h2>
          <p>
            Lo que uso hoy para llevar una idea de la pantalla a un servidor
            funcionando.
          </p>
        </div>
        <div className="skills-grid ticked">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="sub">{group.subtitle}</div>
              <div className="tag-row">
                {group.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
