import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { getUserContent, getAdminContent } from "../api/auth";
import { getRole, getName, logout } from "../utils/auth";

export default function Dashboard() {
  const navigate = useNavigate();
  const role = getRole();
  const name = getName();

  const userQuery = useQuery({
    queryKey: ["userContent"],
    queryFn: getUserContent,
  });

  const adminQuery = useQuery({
    queryKey: ["adminContent"],
    queryFn: getAdminContent,
    enabled: role === "ADMIN",
  });

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        <p className="text-gray-600 mb-6">
          Welcome, <span className="font-semibold">{name}</span>! Your role is{" "}
          <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-medium">{role}</span>
        </p>

        {/* User Content Card - visible to USER and ADMIN */}
        <div className="bg-white rounded-lg shadow p-6 mb-4">
          <h2 className="text-xl font-semibold mb-2 text-blue-600">👤 User Content</h2>
          {userQuery.isLoading && <p className="text-gray-400">Loading...</p>}
          {userQuery.isError && <p className="text-red-400">Failed to load user content</p>}
          {userQuery.isSuccess && <p className="text-gray-700">{userQuery.data}</p>}
        </div>

        {/* Admin Content Card - only visible to ADMIN */}
        {role === "ADMIN" && (
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-400">
            <h2 className="text-xl font-semibold mb-2 text-yellow-600">🛡️ Admin Content</h2>
            {adminQuery.isLoading && <p className="text-gray-400">Loading...</p>}
            {adminQuery.isError && <p className="text-red-400">Failed to load admin content</p>}
            {adminQuery.isSuccess && <p className="text-gray-700">{adminQuery.data}</p>}
          </div>
        )}
      </div>
    </div>
  );
}