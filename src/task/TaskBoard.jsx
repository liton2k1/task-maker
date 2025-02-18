import { useState } from "react";
import SearchTask from "./SearchTask";
import TaskAction from "./TaskAction";
import TaskList from "./TaskList";
import AddTaskModal from "./AddTaskModal";

const TaskBoard = () => {
  const [openModal, setOpenModal] = useState(false);

  const [updateTask, setUpdateTask] = useState(null);

  const [tasks, setTasks] = useState([
    {
      id: crypto.randomUUID(),
      title: "React",
      description: "I want to learn react",
      tags: ["JavaScript", "React"],
      priority: "Hight",
      isFavorite: true,
    },
  ]);

  const handleOpenModal = () => {
    setOpenModal(true);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleAddTask = (newTask, isAdd) => {
    if (isAdd) {
      setTasks([...tasks, newTask]);
    } else {
      setTasks(
        tasks.map((task) => {
          if (task.id === newTask.id) {
            return newTask;
          }
          return task;
        })
      );
    }
    setOpenModal(false);
  };

  const handleEditTask = (task) => {
    setUpdateTask(task);
    setOpenModal(true);
  };

  const handleDeleteTask = (taskId) => {
    const filter = tasks.filter((task) => task.id !== taskId);
    setTasks(filter);
  };

  const handleDeleteAll = () => {
    tasks.length = 0;
    setTasks([...tasks]);
  };

  return (
    <div className="bg-white p-5 shadow-md rounded-md">
      <section id="tasks">
        <div className="container">
          <div className="flex justify-end mb-5">
            <SearchTask />
          </div>
          <div className="border p-5 rounded-md">
            <TaskAction
              handleOpenModal={handleOpenModal}
              onSave={handleAddTask}
              handleDeleteAll={handleDeleteAll}
            />
            <TaskList
              tasks={tasks}
              editTask={handleEditTask}
              deleteTask={handleDeleteTask}
            />
          </div>
        </div>
      </section>
      {openModal && (
        <AddTaskModal
          onClose={handleCloseModal}
          onSave={handleAddTask}
          updateTask={updateTask}
        />
      )}
    </div>
  );
};

export default TaskBoard;
