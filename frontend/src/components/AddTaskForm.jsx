import { useState, useEffect } from "react";

const AddTaskForm = ({ onAddTask, editingTask, onUpdateTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setStatus(editingTask.status);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    if (editingTask) {
      onUpdateTask({ ...editingTask, title, description, status });
    } else {
      onAddTask({ id: Date.now(), title, description, status });
    }

    setTitle("");
    setDescription("");
    setStatus("Pending");
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 mb-8">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">
        {editingTask ? "Edit Task" : "Add New Task"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task Title"
          className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
          placeholder="Task Description"
          className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button
          type="submit"
          className="px-6 py-2 rounded-lg font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition"
        >
          {editingTask ? "Update Task" : "Add Task"}
        </button>
      </form>
    </div>
  );
};

export default AddTaskForm;

// import { useEffect, useState } from "react";

// const AddTaskForm = ({ onAddTask, editingTask, onUpdateTask }) => {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [status, setStatus] = useState("Pending");

//   useEffect(() => {
//     if (editingTask) {
//       setTitle(editingTask.title);
//       setDescription(editingTask.description);
//       setStatus(editingTask.status);
//     }
//   }, [editingTask]);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!title || !description) return;

//     if (editingTask) {
//       onUpdateTask({
//         ...editingTask,
//         title,
//         description,
//         status,
//       });
//     } else {
//       onAddTask({
//         id: Date.now(),
//         title,
//         description,
//         status,
//       });
//     }

//     setTitle("");
//     setDescription("");
//     setStatus("Pending");
//   };

//   return (
//     <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
//       <h3 className="text-lg font-semibold text-slate-700 mb-4">
//         {editingTask ? "Edit Task" : "Add New Task"}
//       </h3>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           className="w-full border rounded-lg px-4 py-2"
//           placeholder="Task Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />

//         <textarea
//           className="w-full border rounded-lg px-4 py-2"
//           placeholder="Task Description"
//           rows="3"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />

//         <select
//           className="w-full border rounded-lg px-4 py-2"
//           value={status}
//           onChange={(e) => setStatus(e.target.value)}
//         >
//           <option>Pending</option>
//           <option>In Progress</option>
//           <option>Completed</option>
//         </select>

//         <button
//           className="bg-indigo-500 text-white px-6 py-2 rounded-lg hover:bg-indigo-600"
//         >
//           {editingTask ? "Update Task" : "Add Task"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AddTaskForm;
