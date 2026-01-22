import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import TaskPage from "./pages/TaskPage";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn");
    if (loginStatus === "true") setIsLoggedIn(true);
  }, []);

  return (
    <Router>
      <Header />
      <div className="min-h-screen bg-slate-50 px-4">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login onLogin={setIsLoggedIn} />} />
          <Route
            path="/tasks"
            element={isLoggedIn ? <TaskPage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="*"
            element={<Navigate to={isLoggedIn ? "/tasks" : "/login"} replace />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

// import { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// import Header from "./components/Header";
// import TaskPage from "./pages/TaskPage";
// import Login from "./pages/Login";
// import Register from "./pages/Register";

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Load login status from localStorage
//   useEffect(() => {
//     const loginStatus = localStorage.getItem("isLoggedIn");
//     if (loginStatus === "true") setIsLoggedIn(true);
//   }, []);

//   return (
//     <Router>
//       <Header />
//       <div className="min-h-screen bg-slate-50 px-4">
//         <Routes>
//           <Route path="/register" element={<Register />} />
//           <Route path="/login" element={<Login onLogin={setIsLoggedIn} />} />
//           <Route
//             path="/tasks"
//             element={isLoggedIn ? <TaskPage /> : <Navigate to="/login" replace />}
//           />
//           <Route
//             path="*"
//             element={<Navigate to={isLoggedIn ? "/tasks" : "/login"} replace />}
//           />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

