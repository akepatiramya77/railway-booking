import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username || !form.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const user = await login({
        username: form.username,
        password: form.password,
      });

      navigate(`/${user.role.toLowerCase()}`);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-blue-600 to-indigo-700">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded shadow w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Sign In
        </h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          className="w-full p-3 mb-4 border rounded"
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          className="w-full p-3 mb-4 border rounded"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
