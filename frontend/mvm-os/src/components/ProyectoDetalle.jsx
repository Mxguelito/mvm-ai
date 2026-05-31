import { useState } from "react";

function ProyectoDetalle({ proyecto }) {
  const [seccion, setSeccion] = useState("roadmap");
  return (
    <div className={`card ${proyecto.salud}`}>
      <h1>🚀 {proyecto.nombre}</h1>

      <p>Estado: {proyecto.estado}</p>

      <p>Checkpoint: {proyecto.checkpoint}</p>

      <p>Próximo paso: {proyecto.proximoPaso}</p>

      <p>Progreso: {proyecto.progreso}%</p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${proyecto.progreso}%`,
          }}
        ></div>
      </div>

      <button className="btn" onClick={() => setSeccion("roadmap")}>
        📋 Ver Roadmap
      </button>

      <button className="btn" onClick={() => setSeccion("database")}>
        🗄 Base de Datos
      </button>

      <button className="btn" onClick={() => setSeccion("backend")}>
        ⚙ Backend Flask
      </button>

      <button className="btn" onClick={() => setSeccion("docs")}>
        📄 Documentación
      </button>
      <button
        className="btn"
        onClick={() => window.open(proyecto.link, "_blank")}
      >
        🌐 GitHub
      </button>
      

      <hr />

      {seccion === "roadmap" && (
        <div>
          <h3>🚀 Roadmap</h3>

          <p>✅ CU01 Registro</p>

          <p>✅ CU02 Login</p>

          <p>🔄 CU11 Crear Comercio</p>

          <p>⬜ CU12 Aprobar Comercio</p>
        </div>
      )}

      {seccion === "database" && (
        <div>
          <h3>🗄 Base de Datos</h3>

          <p>PERSONAS</p>
          <p>USUARIOS_AUTH</p>
          <p>ENTIDADES</p>
          <p>AUDITORIA</p>
        </div>
      )}

      {seccion === "backend" && (
        <div>
          <h3>⚙ Backend Flask</h3>

          <p>Controllers</p>
          <p>Services</p>
          <p>Routes</p>
          <p>Models</p>
        </div>
      )}

      {seccion === "docs" && (
        <div>
          <h3>📄 Documentación</h3>

          <p>SRS</p>
          <p>DER</p>
          <p>MER</p>
          <p>Casos de Uso</p>
        </div>
      )}
    </div>
  );
}

export default ProyectoDetalle;
