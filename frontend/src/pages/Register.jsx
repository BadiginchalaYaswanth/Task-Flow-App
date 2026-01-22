import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      alert("Please fill all fields.");
      return;
    }

    // Load existing users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already registered
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      alert("This email is already registered! Please login.");
      navigate("/login");
      return;
    }

    // Add new user
    const newUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6 text-center">
          Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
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
            Register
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
          Already have an account?{" "}
          <span
            className="text-indigo-500 cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;

// import { useState, useEffect } from "react";
// import { FcGoogle } from "react-icons/fc";
// import { FaFacebook } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// const Register = () => {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const navigate = useNavigate();
//   const [registeredUser, setRegisteredUser] = useState(null);

//   // Check if user already registered
//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("registeredUser"));
//     if (user) {
//       setRegisteredUser(user);
//     }
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (registeredUser) {
//       alert("You are already registered! Please login.");
//       navigate("/login");
//       return;
//     }

//     if (!username || !email || !password) {
//       alert("Please fill all fields.");
//       return;
//     }

//     const user = { username, email, password };
//     localStorage.setItem("registeredUser", JSON.stringify(user));
//     alert("Registration successful! Please login.");
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
//       <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md">
//         <h2 className="text-2xl font-semibold text-slate-800 mb-6 text-center">
//           Register
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
//           />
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
//             Register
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
//           Already have an account?{" "}
//           <span
//             className="text-indigo-500 cursor-pointer hover:underline"
//             onClick={() => navigate("/login")}
//           >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Register;

