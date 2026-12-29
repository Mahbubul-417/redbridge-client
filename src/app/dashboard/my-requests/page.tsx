
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import toast from "react-hot-toast";

interface DonationRequest {
    _id: string;
    recipientName: string;
    bloodGroup: string;
    hospitalName: string;
    recipientDistrict: string;
    recipientUpazila: string;
    donationDate: string;
    status: string;
}

export default function MyRequestsPage() {
    const [requests, setRequests] = useState<DonationRequest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const response = await api.get("/donation-requests/my");
                setRequests(response.data.data);
            } catch {
                toast.error("Failed to load your requests.");
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, []);

    const handleDelete = async (id: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this donation request?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`/donation-requests/${id}`);

            setRequests((previous) =>
                previous.filter((request) => request._id !== id)
            );

            toast.success("Request deleted successfully.");
        } catch {
            toast.error("Failed to delete request.");
        }
    };

    const handleStatusChange = async (
        id: string,
        status: "done" | "canceled"
    ) => {
        try {
            await api.patch(`/donation-requests/${id}/status`, { status });

            setRequests((previous) =>
                previous.map((request) =>
                    request._id === id ? { ...request, status } : request
                )
            );

            toast.success(`Request marked as ${status}.`);
        } catch {
            toast.error("Failed to update request status.");
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-3xl font-bold text-gray-900">
                        My Donation Requests
                    </h1>

                    <Link
                        href="/donation-requests/create"
                        className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white"
                    >
                        Create Request
                    </Link>
                </div>

                {loading ? (
                    <p className="mt-10 text-center">Loading requests...</p>
                ) : requests.length === 0 ? (
                    <p className="mt-10 text-center text-gray-600">
                        You have not created any donation requests yet.
                    </p>
                ) : (
                    <div className="mt-8 overflow-x-auto rounded-xl border bg-white">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-4">Patient</th>
                                    <th className="p-4">Blood Group</th>
                                    <th className="p-4">Hospital</th>
                                    <th className="p-4">Location</th>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {requests.map((request) => (
                                    <tr key={request._id} className="border-t">
                                        <td className="p-4">{request.recipientName}</td>

                                        <td className="p-4 font-semibold text-red-600">
                                            {request.bloodGroup}
                                        </td>

                                        <td className="p-4">{request.hospitalName}</td>

                                        <td className="p-4">
                                            {request.recipientUpazila}, {request.recipientDistrict}
                                        </td>

                                        <td className="p-4">{request.donationDate}</td>

                                        <td className="p-4 capitalize">{request.status}</td>

                                        <td className="space-x-3 p-4">
                                            <Link
                                                href={`/donation-requests/${request._id}`}
                                                className="font-semibold text-red-600"
                                            >
                                                View
                                            </Link>

                                            {request.status === "pending" && (
                                                <>
                                                    <Link
                                                        href={`/dashboard/my-requests/${request._id}/edit`}
                                                        className="font-semibold text-blue-600"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        onClick={() => handleDelete(request._id)}
                                                        className="font-semibold text-red-700"
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            )}

                                            {request.status === "inprogress" && (
                                                <>
                                                    <button
                                                        onClick={() =>
                                                            handleStatusChange(request._id, "done")
                                                        }
                                                        className="font-semibold text-green-600"
                                                    >
                                                        Done
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleStatusChange(request._id, "canceled")
                                                        }
                                                        className="font-semibold text-red-700"
                                                    >
                                                        Cancel
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </main>
    );
}
