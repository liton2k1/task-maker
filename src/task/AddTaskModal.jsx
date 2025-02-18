import { useState } from "react";

/* eslint-disable react/prop-types */
const AddTaskModal = ({ onClose, onSave, updateTask }) => {
  const [task, setTask] = useState(
    updateTask || {
      id: crypto.randomUUID(),
      title: "",
      description: "",
      tags: [],
      priority: "",
      isFavorite: true,
    }
  );

  const [isAdd, ] = useState(Object.is(updateTask, null));

  const handleChange = (e) => {
    const name = e.target.name;
    let value = e.target.value;
    if (name === "tags") {
      value = value.split(",");
    }
    setTask({ ...task, [name]: value });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-8 shadow-md rounded-md max-w-md w-full border">
        {/* Title */}
        <h2 className="text-xl font-semibold text-center mb-4">
          {isAdd ? "Add Task" : "Edit Task"}
        </h2>

        {/* Description */}
        <div className="mb-4">
          <label htmlFor="title" className="block mb-1">
            Title
          </label>
          <input
            type="text"
            name="title"
            id="title"
            value={task.title}
            onChange={handleChange}
            className="w-full p-2 rounded-md border focus:outline-none"
            placeholder="Title"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="description" className="block mb-1">
            Description
          </label>
          <textarea
            type="text"
            name="description"
            id="description"
            value={task.description}
            onChange={handleChange}
            className="w-full p-2 rounded-md border focus:outline-none"
            placeholder="Description"
            required
            rows={4}
          ></textarea>
        </div>

        {/* Priority */}
        <div className="mb-4">
          <label htmlFor="priority" className="block mb-1">
            Priority
          </label>
          <select
            className="w-full p-2 rounded-md border focus:outline-none"
            type="text"
            name="priority"
            id="priority"
            value={task.priority}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Tags */}
        <div className="mb-4">
          <label htmlFor="tags" className="block mb-1">
            Tags
          </label>
          <input
            type="text"
            name="tags"
            id="tags"
            value={task.tags}
            onChange={handleChange}
            required
            className="w-full p-2 rounded-md border focus:outline-none"
            placeholder="Tags"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-2 mt-4">
          <button
            onClick={onClose}
            className="bg-red-600 px-4 py-2 text-white rounded-md"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(task, isAdd)}
            className="bg-blue-600 px-4 py-2 text-white rounded-md"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTaskModal;
