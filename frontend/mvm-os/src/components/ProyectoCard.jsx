function ProyectoCard({ proyecto }) {
  return (
    <div
  className={`card ${proyecto.salud}`}
>
      <h2>🚀 {proyecto.nombre}</h2>

      <p>Estado: {proyecto.estado}</p>

      <p>
        {proyecto.prioridad === "Alta" && "🔴 Prioridad Alta"}

        {proyecto.prioridad === "Media" && "🟡 Prioridad Media"}

        {proyecto.prioridad === "Baja" && "🟢 Prioridad Baja"}
      </p>
      <p>

  {proyecto.salud === "Verde" &&
    "🟢 Salud Excelente"}

  {proyecto.salud === "Amarillo" &&
    "🟡 Salud Regular"}

  {proyecto.salud === "Rojo" &&
    "🔴 Salud Crítica"}

</p>


      <p>Checkpoint: {proyecto.checkpoint}</p>


      <p>
  Progreso: {proyecto.progreso}%
</p>
{
  proyecto.prioridad === "Alta" &&
  proyecto.progreso < 50 && (
    <p>
      ⚠️ Requiere Atención
    </p>
  )
}

<div className="progress-bar">
  <div
    className="progress-fill"
    style={{
      width: `${proyecto.progreso}%`,
    }}
  ></div>
</div>


      <p>
        Próximo paso:
        {proyecto.proximoPaso}
      </p>
      <button
        className="btn"
        onClick={() => window.open(proyecto.link, "_blank")}
      >
        🚀 Abrir Proyecto
      </button>
    </div>
  );
}

export default ProyectoCard;
