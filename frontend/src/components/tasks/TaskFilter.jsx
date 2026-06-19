function TaskFilter({ filter, setFilter }) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => setFilter("all")}
        className={filter === "all" ? "font-bold" : ""}
      >
        All
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={filter === "completed" ? "font-bold" : ""}
      >
        Completed
      </button>

      <button
        onClick={() => setFilter("pending")}
        className={filter === "pending" ? "font-bold" : ""}
      >
        Pending
      </button>
    </div>
  );
}

export default TaskFilter;