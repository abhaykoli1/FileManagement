import React, { useState, useEffect } from "react";
import SearchBar from "../../components/SearchBar";
import axiosInstance from "../../utils/axiosInstance";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  console.log(users);
  const colors = [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-orange-500",
  ];

  const fetchUsers = async () => {
    try {
      const res = await axiosInstance.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.log("Error fetching users", err);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle activate/deactivate
  const toggleUserStatus = async (username, isActive) => {
    try {
      if (isActive) {
        await axiosInstance.post(`/users/${username}/deactivate`);
      } else {
        await axiosInstance.post(`/users/${username}/activate`);
      }
      fetchUsers(); // refresh list
    } catch (err) {
      console.log("Error updating user status", err);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.role !== "admin" &&
      u.username?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-10 min-h-screen">
      <div className="text-2xl text-slate-800 font-bold mb-4">Users List</div>

      <div className="flex w-full mb-7">
        <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-600 text-sm font-medium">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Avatar</th>
              <th className="p-3">User Name</th>
              <th className="p-3">Role</th>
              <th className="p-3">Created At</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user, idx) => {
                const color = colors[idx % colors.length];
                return (
                  <tr
                    key={user.id}
                    className="border-t border-gray-200 hover:bg-gray-50 transition"
                  >
                    <td className="p-3">{idx + 1}</td>

                    {/* Avatar */}
                    <td className="p-3">
                      <div
                        className={`h-9 w-9 rounded-full flex items-center justify-center text-white font-semibold ${color}`}
                      >
                        {user.username.charAt(0).toUpperCase()}
                      </div>
                    </td>

                    <td className="p-3 font-medium">{user.username}</td>
                    <td className="p-3 capitalize">{user.role}</td>
                    <td className="p-3 text-gray-500">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>

                    <td className="p-3 flex gap-2">
                      <div
                        onClick={() =>
                          toggleUserStatus(user.username, user.is_active)
                        }
                        className={`px-3 py-1 rounded-full cursor-pointer text-xs font-medium transition ${
                          !user.is_active
                            ? "bg-red-100 text-red-700 hover:bg-red-200"
                            : "bg-green-100 text-green-700 hover:bg-green-200"
                        }`}
                      >
                        {user.is_active ? "Activate" : "Deactivate"}
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className="text-center p-4 text-gray-400">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
