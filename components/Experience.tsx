export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="section-head">
          <span className="fig">Experiencia</span>
          <h2>Experiencia y formación</h2>
        </div>
        <div className="split">
          <div>
            <div className="timeline-item">
              <div className="when mono">2026 — Presente</div>
              <h3>
                Colaboradora en{" "}
                <a
                  href="https://www.starttweb.com/"
                  target="_blank"
                  rel="noopener"
                  style={{ color: "var(--teal)", textDecoration: "underline" }}
                >
                  StartWeb
                </a>
              </h3>
              <p>
                Participo en el desarrollo de proyectos de la agencia uruguaya
                StartWeb, entre ellos Bioestimulación (web corporativa y de
                cursos para centro de medicina estética) y TallerSmart,
                aportando en frontend y conexión con bases de datos.
              </p>
            </div>
            <div className="timeline-item">
              <div className="when mono">2025 — Presente</div>
              <h3>Desarrolladora Full Stack Junior · Freelance</h3>
              <p>
                Desarrollo de proyectos propios y a pedido, trabajando el ciclo
                completo: interfaz, lógica de servidor y base de datos, con
                React, Angular, Node.js, Java y distintos motores SQL y NoSQL.
              </p>
            </div>
          </div>
          <div>
            <div className="edu-card">
              <div className="when mono">2026</div>
              <h3>Técnica Universitaria en Programación</h3>
            </div>
            <div className="edu-card">
              <div className="when mono">2007</div>
              <h3>Licenciada en Organización Industrial</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
