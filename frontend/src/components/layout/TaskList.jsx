import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  editTask,
  removeTask,
}) {
  if (!tasks.length) {
    return (
      <p className="text-center">
        No Tasks Found
      </p>
    );
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          editTask={editTask}
          removeTask={removeTask}
        />
      ))}
    </div>
  );
}

export default TaskList;