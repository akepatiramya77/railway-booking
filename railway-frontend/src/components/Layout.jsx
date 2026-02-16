import { Outlet, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-6 flex flex-col justify-between">

        <div>
          <h1 className="text-2xl font-bold mb-8 tracking-wide">
            Railway System
          </h1>

          <nav className="space-y-4">

            {/* ADMIN MENU */}
            {user.role === "ADMIN" && (
              <>
                <button
                  onClick={() => navigate("/admin")}
                  className="w-full text-left hover:text-blue-400 transition"
                >
                  Dashboard
                </button>

                <Link
                  to="/admin/trains"
                  className="block hover:text-blue-400 transition"
                >
                  Train Management
                </Link>
              </>
            )}

            {/* AGENT MENU */}
            {user.role === "AGENT" && (
              <button
                onClick={() => navigate("/agent")}
                className="w-full text-left hover:text-blue-400 transition"
              >
                Agent Panel
              </button>
            )}

            {/* USER MENU */}
            {user.role === "USER" && (
              <button
                onClick={() => navigate("/user")}
                className="w-full text-left hover:text-blue-400 transition"
              >
                My Dashboard
              </button>
            )}

          </nav>
        </div>

        {/* User Section */}
        <div className="relative">
          <div
            onClick={() => setOpen(!open)}
            className="flex items-center justify-between cursor-pointer bg-gray-700 p-3 rounded-lg hover:bg-gray-600 transition"
          >
            <div>
              <p className="font-semibold">{user.username}</p>
              <p className="text-sm text-gray-300">{user.role}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
              {user.username.charAt(0).toUpperCase()}
            </div>
          </div>

          {open && (
            <div className="absolute bottom-14 left-0 w-full bg-gray-700 rounded-lg shadow-lg p-2">
              <button
                onClick={handleLogout}
                className="w-full text-left hover:text-red-400 transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-gradient-to-br from-gray-900 to-gray-800">
        <Outlet />
      </main>

    </div>
  );
}
