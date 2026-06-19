import { useMemo, useState } from "react";

import useTasks from "../hooks/useTasks";

import SearchBar from "../components/tasks/SearchBar.jsx";
import TaskFilter from "../components/tasks/TaskFilter";
import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";

import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";

function Dashboard() {
  const {
    tasks,
    loading,
    addTask,
    editTask,
    removeTask,
  } = useTasks();

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchSearch =
        task.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchFilter =
        filter === "all"
          ? true
          : filter === "completed"
          ? task.completed
          : !task.completed;

      return (
        matchSearch && matchFilter
      );
    });
  }, [tasks, search, filter]);

  return (
    <div className="max-w-3xl mx-auto p-5">

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="my-4">
        <TaskFilter
          filter={filter}
          setFilter={setFilter}
        />
      </div>

      <TaskForm addTask={addTask} />

      {loading ? (
        <Loader />
      ) : filteredTasks.length ? (
        <TaskList
          tasks={filteredTasks}
          editTask={editTask}
          removeTask={removeTask}
        />
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

export default Dashboard;