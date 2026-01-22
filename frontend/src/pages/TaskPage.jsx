import { useState } from "react";
import TaskCard from "../components/TaskCard";
import AddTaskForm from "../components/AddTaskForm";

const TaskPage = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design UI",
      description: "Create clean and modern task UI",
      status: "In Progress",
    },
    {
      id: 2,
      title: "Connect Backend",
      description: "Integrate Spring Boot REST APIs",
      status: "Pending",
    },
    {
      id: 3,
      title: "Test Features",
      description: "Test add/edit/delete functionality",
      status: "Completed",
    },
  ]);

  const [editingTask, setEditingTask] = useState(null);

  // ADD
  const addTaskHandler = (newTask) => setTasks([newTask, ...tasks]);

  // DELETE
  const deleteTaskHandler = (id) =>
    setTasks(tasks.filter((task) => task.id !== id));

  // EDIT SELECT
  const editTaskHandler = (task) => setEditingTask(task);

  // UPDATE
  const updateTaskHandler = (updatedTask) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
    setEditingTask(null);
  };

  // Task counts
  const pendingCount = tasks.filter((t) => t.status === "Pending").length;
  const inProgressCount = tasks.filter((t) => t.status === "In Progress").length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;

  return (
    <div className="max-w-7xl mx-auto py-8">
      {/* Task Counts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-indigo-100 text-indigo-700 rounded-xl shadow-md p-4 text-center">
          <h3 className="text-lg font-semibold">Pending</h3>
          <p className="text-2xl font-bold">{pendingCount}</p>
        </div>

        <div className="bg-yellow-100 text-yellow-700 rounded-xl shadow-md p-4 text-center">
          <h3 className="text-lg font-semibold">In Progress</h3>
          <p className="text-2xl font-bold">{inProgressCount}</p>
        </div>

        <div className="bg-green-100 text-green-700 rounded-xl shadow-md p-4 text-center">
          <h3 className="text-lg font-semibold">Completed</h3>
          <p className="text-2xl font-bold">{completedCount}</p>
        </div>
      </div>

      {/* Add Task Form */}
      <AddTaskForm
        onAddTask={addTaskHandler}
        editingTask={editingTask}
        onUpdateTask={updateTaskHandler}
      />

      {/* Task List */}
      <h2 className="text-2xl font-semibold text-slate-800 mb-6">My Tasks</h2>

      {tasks.length === 0 ? (
        <p className="text-slate-500">No tasks available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={deleteTaskHandler}
              onEdit={editTaskHandler}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskPage;

// import { useState } from "react";
// import TaskCard from "../components/TaskCard";
// import AddTaskForm from "../components/AddTaskForm";

// const TaskPage = () => {
//   const [tasks, setTasks] = useState([
//     {
//       id: 1,
//       title: "Design UI",
//       description: "Create clean and modern task UI",
//       status: "In Progress",
//     },
//     {
//       id: 2,
//       title: "Connect Backend",
//       description: "Integrate Spring Boot REST APIs",
//       status: "Pending",
//     },
//   ]);

//   const [editingTask, setEditingTask] = useState(null);

//   // ADD
//   const addTaskHandler = (newTask) => setTasks([newTask, ...tasks]);

//   // DELETE
//   const deleteTaskHandler = (id) =>
//     setTasks(tasks.filter((task) => task.id !== id));

//   // EDIT SELECT
//   const editTaskHandler = (task) => setEditingTask(task);

//   // UPDATE
//   const updateTaskHandler = (updatedTask) => {
//     setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
//     setEditingTask(null);
//   };

//   return (
//     <div>
//       <AddTaskForm
//         onAddTask={addTaskHandler}
//         editingTask={editingTask}
//         onUpdateTask={updateTaskHandler}
//       />

//       <h2 className="text-2xl font-semibold text-slate-800 mb-6">My Tasks</h2>

//       {tasks.length === 0 ? (
//         <p className="text-slate-500">No tasks available.</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {tasks.map((task) => (
//             <TaskCard
//               key={task.id}
//               task={task}
//               onDelete={deleteTaskHandler}
//               onEdit={editTaskHandler}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default TaskPage;

