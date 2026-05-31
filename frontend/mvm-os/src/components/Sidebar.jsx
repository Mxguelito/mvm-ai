function Sidebar({
  setProyectoSeleccionado
}) {
  return (
    <div className="sidebar">
      <h2>MVM OS</h2>

      <ul>

        <li
          onClick={() =>
            setProyectoSeleccionado(null)
          }
        >
          🏠 Dashboard
        </li>

        <li
          onClick={() =>
            setProyectoSeleccionado(
              "MiniLoop"
            )
          }
        >
          🚀 MiniLoop
        </li>

        <li
          onClick={() =>
            setProyectoSeleccionado(
              "MVM AI"
            )
          }
        >
          🤖 MVM AI
        </li>

        <li
          onClick={() =>
            setProyectoSeleccionado(
              "Temple"
            )
          }
        >
          ⚔ Temple
        </li>

        <li
          onClick={() =>
            setProyectoSeleccionado(
              "APP Training"
            )
          }
        >
          💪 APP Training
        </li>

        <li>
          ⚙ Configuración
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;