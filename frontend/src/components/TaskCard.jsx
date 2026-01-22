const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 border border-slate-200 hover:shadow-lg transition duration-300">
      {/* Task Title */}
      <h3 className="text-lg font-semibold text-slate-800">{task.title}</h3>

      {/* Task Description */}
      <p className="text-slate-600 mt-2">{task.description}</p>

      {/* Task Status and Buttons */}
      <div className="mt-4 flex justify-between items-center">
        {/* Status Badge */}
        <span
          className={`text-sm px-3 py-1 rounded-full ${
            task.status === "Completed"
              ? "bg-green-100 text-green-700"
              : task.status === "In Progress"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-indigo-100 text-indigo-700"
          }`}
        >
          {task.status}
        </span>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="px-3 py-1 text-sm font-medium bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(task.id)}
            className="px-3 py-1 text-sm font-medium bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

// const TaskCard = ({ task }) => {
//   return (
//     <div className="bg-white rounded-xl shadow-sm p-5 border border-slate-200">
//       <h3 className="text-lg font-semibold text-slate-800">
//         {task.title}
//       </h3>

//       <p className="text-slate-500 mt-1">
//         {task.description}
//       </p>

//       <div className="mt-4 flex justify-between items-center">
//         <span className="text-sm px-3 py-1 rounded-full bg-indigo-100 text-indigo-600">
//           {task.status}
//         </span>

//         <div className="space-x-2">
//           <button className="text-sm text-indigo-600 hover:underline">
//             Edit
//           </button>
//           <button className="text-sm text-red-500 hover:underline">
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TaskCard;
