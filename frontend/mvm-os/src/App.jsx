import { useEffect, useState } from "react";
import "./App.css";
import ProyectoCard from "./components/ProyectoCard";
import Dashboard from "./components/Dashboard";
import Sidebar from "./components/Sidebar";
import ProyectoDetalle from "./components/ProyectoDetalle";



function App() {
  const [proyectos, setProyectos] = useState([]);
  const [checkpoint, setCheckpoint] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null);

  const [checkpointGuardado, setCheckpointGuardado] = useState("");
  useEffect(() => {
    fetch("http://localhost:5000/proyectos")
      .then((response) => response.json())
      .then((data) => {
        setProyectos(data);
      });
  }, []);

  useEffect(() => {
    const checkpoint = localStorage.getItem("checkpointMiniLoop");

    if (checkpoint) {
      setCheckpointGuardado(checkpoint);
    }
  }, []);

  const continuarProyecto = () => {
    setMensaje("🚀 Abriendo MiniLoop...");
  };
  const guardarCheckpoint = () => {
    localStorage.setItem("checkpointMiniLoop", checkpoint);

    setMensaje("✅ Checkpoint guardado");
  };

  const cantidadProyectos = proyectos.length;
  const proyectosAlta = proyectos.filter((p) => p.prioridad === "Alta").length;

  const proyectosMedia = proyectos.filter(
    (p) => p.prioridad === "Media",
  ).length;

  const proyectosBaja = proyectos.filter((p) => p.prioridad === "Baja").length;
  const proyectosCriticos = proyectos.filter(
    (p) => p.prioridad === "Alta" && p.progreso < 50,
  ).length;

  return (
    <div className="app-layout">
      <Sidebar setProyectoSeleccionado={setProyectoSeleccionado} />

      <div className="container">
        <h1 className="title">MVM OS</h1>

        <p className="subtitle">Sistema Operativo Personal</p>

        <Dashboard
          total={cantidadProyectos}
          alta={proyectosAlta}
          media={proyectosMedia}
          baja={proyectosBaja}
          criticos={proyectosCriticos}
        />

        {proyectoSeleccionado ? (
          <ProyectoDetalle
            proyecto={proyectos.find((p) => p.nombre === proyectoSeleccionado)}
          />
        ) : (
          <div className="cards-container">
            {proyectos.map((proyecto) => (
              <ProyectoCard key={proyecto.id} proyecto={proyecto} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
