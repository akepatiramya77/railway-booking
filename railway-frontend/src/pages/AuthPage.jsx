import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "USER",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const user = await login({
          username: form.username,
          password: form.password,
        });

        navigate(`/${user.role.toLowerCase()}`);
      } else {
        const user = await register(form);
        navigate(`/${user.role.toLowerCase()}`);
      }
    } catch (err) {
      alert(err.message || "Something went wrong");
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center px-4">
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-2xl shadow-2xl w-full max-w-md transition-all duration-500 hover:shadow-blue-500/20">

      <h2 className="text-3xl font-bold text-center text-white mb-8 tracking-wide">
        {isLogin ? "Welcome Back" : "Create Account"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
          required
        />

        {!isLogin && (
          <>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <select
              className="w-full p-3 rounded-lg bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option value="USER">User</option>
              <option value="AGENT">Agent</option>
              <option value="ADMIN">Admin</option>
            </select>
          </>
        )}

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          required
        />

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
        >
          {isLogin ? "Login" : "Register"}
        </button>
      </form>

      <p className="text-center text-gray-300 mt-6 text-sm">
        {isLogin ? "New user?" : "Already have an account?"}
        <span
          onClick={() => setIsLogin(!isLogin)}
          className="text-blue-400 ml-2 cursor-pointer hover:underline"
        >
          {isLogin ? "Register here" : "Login here"}
        </span>
      </p>

    </div>
  </div>
);
}