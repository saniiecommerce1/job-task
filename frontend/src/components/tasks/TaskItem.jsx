import { useState } from "react";

function TaskItem({
  task,
  editTask,
  removeTask,
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const saveEdit = async () => {
    await editTask(task._id, {
      title,
    });

    setEditing(false);
  };

  return (
    <div className="flex justify-between items-center border p-3 rounded mb-2">
      <div className="flex items-center gap-3">

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() =>
            editTask(task._id, {
              completed: !task.completed,
            })
          }
        />

        {editing ? (
          <input
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="border p-1"
          />
        ) : (
          <span
            className={
              task.completed
                ? "line-through text-gray-500"
                : ""
            }
          >
            {task.title}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        {editing ? (
          <button
            onClick={saveEdit}
            className="bg-green-500 text-white px-2 py-1 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() =>
              setEditing(true)
            }
            className="bg-yellow-500 text-white px-2 py-1 rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() =>
            removeTask(task._id)
          }
          className="bg-red-500 text-white px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;