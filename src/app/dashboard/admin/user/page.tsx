
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";
import Link from "next/link";

interface User {
    _id?: string;
    id?: string;
    name: string;
    email: string;
    role: string;
    status: string;
}

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        api.get("/users")
            .then((response) => {
                if (active) {
                    setUsers(response.data.data);
                }
            })
            .catch(() => {
                if (active) {
                    toast.error("Failed to load users.");
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    const handleUpdate = async (
        userId: string,
        field: "role" | "status",
        value: string
    ) => {
        try {
            await api.patch(`/users/${userId}`, { [field]: value });

            setUsers((previous) =>
                previous.map((user) =>
                    (user._id || user.id) === userId
                        ? { ...user, [field]: value }
                        : user
                )
            );

            toast.success("User updated successfully.");
        } catch {
            toast.error("Failed to update user.");
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Manage Users
                    </h1>

                    <Link
                        href="/dashboard"
                        className="font-semibold text-red-600"
                    >
                        Back to Dashboard
                    </Link>
                </div>

                {loading ? (
                    <p className="text-center">Loading users...</p>
                ) : users.length === 0 ? (
                    <p className="text-center text-gray-600">
                        No users found.
                    </p>
                ) : (
                    <div className="overflow-x-auto rounded-xl border bg-white">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Role</th>
                                    <th className="p-4">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.map((user) => {
                                    const userId = user._id || user.id;

                                    return (
                                        <tr key={userId} className="border-t">
                                            <td className="p-4">{user.name}</td>
                                            <td className="p-4">{user.email}</td>

                                            <td className="p-4">
                                                <select
                                                    value={user.role}
                                                    onChange={(e) =>
                                                        userId &&
                                                        handleUpdate(
                                                            userId,
                                                            "role",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="rounded-lg border px-3 py-2"
                                                >
                                                    <option value="donor">Donor</option>
                                                    <option value="volunteer">Volunteer</option>
                                                    <option value="admin">Admin</option>
                                                </select>
                                            </td>

                                            <td className="p-4">
                                                <select
                                                    value={user.status}
                                                    onChange={(e) =>
                                                        userId &&
                                                        handleUpdate(
                                                            userId,
                                                            "status",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="rounded-lg border px-3 py-2"
                                                >
                                                    <option value="active">Active</option>
                                                    <option value="blocked">Blocked</option>
                                                </select>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </main>
    );
}
