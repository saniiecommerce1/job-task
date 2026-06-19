import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";
import useTasks from "../hooks/useTasks";

function Home() {
  const {
    tasks,
    loading,
    addTask,
    editTask,
    removeTask,
  } = useTasks();

  return (
    <div className="max-w-2xl mx-auto p-5">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Task Manager
      </h1>

      <TaskForm addTask={addTask} />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <TaskList
          tasks={tasks}
          editTask={editTask}
          removeTask={removeTask}
        />
      )}
    </div>
  );
}

export default Home;