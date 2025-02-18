/* eslint-disable react/prop-types */
const TaskAction = ({ handleOpenModal, handleDeleteAll }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-2xl font-semibold mb-4">Your Tasks</h2>
        <div className="flex items-center space-x-5">
          <button
            onClick={handleOpenModal}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Add Task
          </button>
          <button
            onClick={handleDeleteAll}
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Delete All
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskAction;
