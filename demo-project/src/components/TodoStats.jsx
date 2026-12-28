function TodoStats({ total, completed, pending }) {
  return (
    <div className="stats-container">

      <div className="stat-card">
        <h2>{total}</h2>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h2>{completed}</h2>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <h2>{pending}</h2>
        <p>Pending</p>
      </div>

    </div>
  );
}

export default TodoStats;