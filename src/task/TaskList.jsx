/* eslint-disable react/prop-types */
import { FaStar } from "react-icons/fa";

const TaskList = ({ tasks, editTask, deleteTask }) => {
  return (
    <div className="rounded-md border px-8 py-16">
      <div className="overflow-auto">
        <table className="table-fixed overflow-auto w-full">
          <thead>
            <tr>
              <th className="p-4 pb-8 text-sm font-semibold capitalize w-[48px]">
                Favorite
              </th>
              <th className="p-4 pb-8 text-sm font-semibold capitalize w-[300px]">
                Title
              </th>
              <th className="p-4 pb-8 text-sm font-semibold capitalize w-full">
                Description
              </th>
              <th className="p-4 pb-8 text-sm font-semibold capitalize md:w-[350px]">
                Tags
              </th>
              <th className="p-4 pb-8 text-sm font-semibold capitalize md:w-[100px]">
                Priority
              </th>
              <th className="p-4 pb-8 text-sm font-semibold capitalize md:w-[100px]">
                Options
              </th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-b text-center">
                <td className="py-3">
                  {task.isFavorite ? (
                    <FaStar className="text-yellow-500 text-xl" />
                  ) : (
                    <FaStar className="text-gray-400 text-xl" />
                  )}
                </td>
                <td className="py-3">{task.title}</td>
                <td className="py-3">{task.description}</td>
                <td className="py-3">
                  <ul className="flex justify-center gap-1 flex-wrap">
                    {task.tags.map((tag) => (
                      <li key={tag.id}>
                        <span className="bg-green-600 px-3 py-1 rounded-full text-sm capitalize text-white">
                          {tag}
                        </span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="py-3 text-center">High</td>
                <td className="py-3">
                  <div className="flex items-center justify-center space-x-3">
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => editTask(task)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskList;
