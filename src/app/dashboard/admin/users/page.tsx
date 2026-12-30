
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";

interface User {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: "donor" | "volunteer" | "admin";
  status: "active" | "blocked";
}

export default function ManageUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const fetchUsers = async () => {
      try {
        const response = await api.get("/users");

        if (active) {
          setUsers(response.data.data);
        }
      } catch {
        if (active) {
          toast.error("Failed to load users.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      active = false;
    };
  }, []);

  const updateUser = async (
    id: string,
    updates: { role?: User["role"]; status?: User["status"] }
  ) => {
    try {
      setUpdatingId(id);

      await api.patch(`/users/${id}`, updates);

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user._id === id ? { ...user, ...updates } : user
        )
      );

      toast.success("User updated successfully.");
    } catch {
      toast.error("Failed to update user.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredUsers =
    filter === "all"
      ? users
      : users.filter((user) => user.status === filter);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Manage Users
            </h1>
            <p className="mt-2 text-gray-600">
              View users and manage their roles and account statuses.
            </p>
          </div>

          <div className="rounded-lg bg-white px-5 py-3 shadow-sm">
            <span className="text-sm text-gray-500">Total Users</span>
            <p className="text-2xl font-bold text-gray-900">
              {users.length}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <label htmlFor="user-filter" className="font-medium text-gray-700">
            Filter by status:
          </label>

          <select
            id="user-filter"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 outline-none focus:border-red-500"
          >
            <option value="all">All Users</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border bg-white shadow-sm">
          {loading ? (
            <p className="p-10 text-center text-gray-500">
              Loading users...
            </p>
          ) : filteredUsers.length === 0 ? (
            <p className="p-10 text-center text-gray-500">
              No users found.
            </p>
          ) : (
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-100 text-sm text-gray-600">
                <tr>
                  <th className="px-5 py-4">User</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user) => (
                  <tr key={user._id}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {user.image ? (
                          <img
                            src={user.image}
                            alt={user.name}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
                            {user.name?.charAt(0).toUpperCase() || "U"}
                          </div>
                        )}

                        <span className="font-semibold text-gray-900">
                          {user.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {user.email}
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={user.role}
                        disabled={updatingId === user._id}
                        onChange={(event) =>
                          updateUser(user._id, {
                            role: event.target.value as User["role"],
                          })
                        }
                        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm disabled:opacity-50"
                      >
                        <option value="donor">Donor</option>
                        <option value="volunteer">Volunteer</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          user.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() =>
                          updateUser(user._id, {
                            status:
                              user.status === "active" ? "blocked" : "active",
                          })
                        }
                        disabled={updatingId === user._id}
                        className={`rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 ${
                          user.status === "active"
                            ? "bg-red-600 hover:bg-red-700"
                            : "bg-green-600 hover:bg-green-700"
                        }`}
                      >
                        {updatingId === user._id
                          ? "Updating..."
                          : user.status === "active"
                            ? "Block"
                            : "Unblock"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </main>
  );
}
