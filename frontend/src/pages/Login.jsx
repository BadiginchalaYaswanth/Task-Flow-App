import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email);

    if (!user) {
      alert("Email not registered! Please register first.");
      navigate("/register");
      return;
    }

    if (user.password === password) {
      // Save current user in localStorage for persistent login
      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("isLoggedIn", "true");
      onLogin(true);
      navigate("/tasks");
    } else {
      alert("Invalid password!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6 text-center">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <button
            type="submit"
            className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition"
          >
            Login
          </button>
        </form>

        <div className="mt-6 flex items-center justify-center space-x-4">
          <button className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-100 transition">
            <FcGoogle className="mr-2 text-lg" /> Google
          </button>
          <button className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-100 transition">
            <FaFacebook className="mr-2 text-blue-600" /> Facebook
          </button>
        </div>

        <p className="text-slate-600 mt-6 text-center">
          Don't have an account?{" "}
          <span
            className="text-indigo-500 cursor-pointer hover:underline"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;

// import { useState, useEffect } from "react";
// import { FcGoogle } from "react-icons/fc";
// import { FaFacebook } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// const Login = ({ onLogin }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [registeredUser, setRegisteredUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("registeredUser"));
//     setRegisteredUser(user);
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!registeredUser) {
//       alert("Please register first!");
//       navigate("/register");
//       return;
//     }

//     if (email === registeredUser.email && password === registeredUser.password) {
//       onLogin(true);
//       localStorage.setItem("isLoggedIn", "true"); // persist login
//       navigate("/tasks");
//     } else {
//       alert("Invalid credentials!");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
//       <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md">
//         <h2 className="text-2xl font-semibold text-slate-800 mb-6 text-center">
//           Login
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
//           />

//           <button
//             type="submit"
//             className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition"
//           >
//             Login
//           </button>
//         </form>

//         <div className="mt-6 flex items-center justify-center space-x-4">
//           <button className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-100 transition">
//             <FcGoogle className="mr-2 text-lg" /> Google
//           </button>
//           <button className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-100 transition">
//             <FaFacebook className="mr-2 text-blue-600" /> Facebook
//           </button>
//         </div>

//         <p className="text-slate-600 mt-6 text-center">
//           Don't have an account?{" "}
//           <span
//             className="text-indigo-500 cursor-pointer hover:underline"
//             onClick={() => navigate("/register")}
//           >
//             Register
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

