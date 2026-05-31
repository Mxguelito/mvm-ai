function Dashboard({
  total,
  alta,
  media,
  baja,
  criticos
}) {
  return (
    <div className="dashboard">
      <h2>📊 Dashboard</h2>

      <p>
        Total proyectos: {total}
      </p>

      <p>
        🔴 Alta: {alta}
      </p>

      <p>
        🟡 Media: {media}
      </p>

      <p>
        🟢 Baja: {baja}
      </p>
      <p>
  ⚠️ Críticos: {criticos}
</p>
    </div>
  );
}

export default Dashboard;