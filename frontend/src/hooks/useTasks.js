import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../api/taskApi";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (title) => {
    const res = await createTask({ title });

    setTasks((prev) => [res.data, ...prev]);
  };

  const editTask = async (id, data) => {
    const res = await updateTask(id, data);

    setTasks((prev) =>
      prev.map((task) =>
        task._id === id ? res.data : task
      )
    );
  };

  const removeTask = async (id) => {
    await deleteTask(id);

    setTasks((prev) =>
      prev.filter((task) => task._id !== id)
    );
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    loading,
    addTask,
    editTask,
    removeTask,
  };
}