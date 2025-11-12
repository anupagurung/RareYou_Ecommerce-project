'use client';

import { useEffect, useState } from "react";
import { getUsers, updateUserRole } from "@/api/users"; 
import { Pencil, Check, X } from "lucide-react";

export default function UsersTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalUser, setModalUser] = useState(null); 
  const [role, setRole] = useState(""); 
  const [toast, setToast] = useState(null);

  // Fetch users
  const fetchUsers = async () => {
    setLoading(true);
    const res = await getUsers();
    if (res.success) {
      setUsers(res.data);
    } else {
      setToast({ message: "Failed to fetch users", type: "error" });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const openModal = (user) => {
    setModalUser(user);
    setRole(user.role); // set current role
  };

  const closeModal = () => {
    setModalUser(null);
    setRole("");
  };

  const handleRoleChange = (e) => {
    setRole(e.target.value);
  };

  const handleUpdate = async () => {
    if (!modalUser) return;
    const res = await updateUserRole(modalUser._id, role);
    if (res.success) {
      setToast({ message: "User role updated successfully", type: "success" });
      fetchUsers(); // refresh table
      closeModal();
    } else {
      setToast({ message: "Failed to update role", type: "error" });
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">User Management</h2>

      {/* Edit Modal */}
      {modalUser && (
        <div className="bg-gray-100 p-4 rounded-lg mb-4 border shadow-md">
          <h3 className="font-semibold text-gray-800 mb-2">
            Edit Role: {modalUser.firstName} {modalUser.lastName}
          </h3>

          <div className="flex items-center gap-4 mb-2">
            {["user", "admin", "seller"].map((r) => (
              <label key={r} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  value={r}
                  checked={role === r}
                  onChange={handleRoleChange}
                />
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </label>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700 flex items-center gap-1"
            >
              <Check size={16} /> Update
            </button>
            <button
              onClick={closeModal}
              className="bg-gray-300 px-4 py-1 rounded hover:bg-gray-400 flex items-center gap-1"
            >
              <X size={16} /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-2 px-4">#</th>
              <th className="py-2 px-4">Full Name</th>
              <th className="py-2 px-4">Email</th>
              <th className="py-2 px-4">Role</th>
              <th className="py-2 px-4">Created At</th>
              <th className="py-2 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
            {users.map((user, idx) => (
              <tr key={user._id} className="border-b hover:bg-gray-50 transition">
                <td className="py-2 px-4">{idx + 1}</td>
                <td className="py-2 px-4">{user.firstName} {user.lastName}</td>
                <td className="py-2 px-4">{user.email}</td>
                <td className="py-2 px-4 capitalize">{user.role}</td>
                <td className="py-2 px-4">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="py-2 px-4 text-right">
                  <button
                    onClick={() => openModal(user)}
                    className="text-purple-600 hover:text-purple-800"
                  >
                    <Pencil size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Toast Message */}
      {toast && (
        <div
          className={`mt-4 p-2 rounded ${
            toast.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
