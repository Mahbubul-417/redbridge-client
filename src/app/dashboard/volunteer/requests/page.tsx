
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";
import Link from "next/link";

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

export default function VolunteerRequestsPage() {
    const [requests, setRequests] = useState<DonationRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        let active = true;

        api.get("/donation-requests/all")
            .then((response) => {
                if (active) {
                    setRequests(response.data.data);
                }
            })
            .catch(() => {
                if (active) {
                    toast.error("Failed to load donation requests.");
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

    const filteredRequests =
        filter === "all"
            ? requests
            : requests.filter((request) => request.status === filter);

    const handleStatusChange = async (
        id: string,
        status: "pending" | "inprogress" | "done" | "canceled"
    ) => {
        try {
            await api.patch(`/donation-requests/${id}/status`, { status });

            setRequests((previous) =>
                previous.map((request) =>
                    request._id === id ? { ...request, status } : request
                )
            );

            toast.success("Request status updated.");
        } catch {
            toast.error("Failed to update request status.");
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">
                        Manage Donation Requests
                    </h1>

                    <Link
                        href="/dashboard"
                        className="font-semibold text-red-600"
                    >
                        Back to Dashboard
                    </Link>
                </div>

                <div className="mb-6 flex items-center gap-3">
                    <label htmlFor="status-filter" className="font-semibold">
                        Filter by status:
                    </label>

                    <select
                        id="status-filter"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="rounded-lg border bg-white px-4 py-2"
                    >
                        <option value="all">All</option>
                        <option value="pending">Pending</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                        <option value="canceled">Canceled</option>
                    </select>
                </div>

                {loading ? (
                    <p className="text-center">Loading requests...</p>
                ) : requests.length === 0 ? (
                    <p className="text-center text-gray-600">
                        No donation requests found.
                    </p>
                ) : filteredRequests.length === 0 ? (
                    <p className="text-center text-gray-600">
                        No requests found with this status.
                    </p>
                ) : (
                    <div className="overflow-x-auto rounded-xl border bg-white">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-4">Patient</th>
                                    <th className="p-4">Blood</th>
                                    <th className="p-4">Hospital</th>
                                    <th className="p-4">Location</th>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Update Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredRequests.map((request) => (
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
                                        <td className="p-4">
                                            <select
                                                value={request.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        request._id,
                                                        e.target.value as
                                                            | "pending"
                                                            | "inprogress"
                                                            | "done"
                                                            | "canceled"
                                                    )
                                                }
                                                className="rounded-lg border px-3 py-2"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="inprogress">In Progress</option>
                                                <option value="done">Done</option>
                                                <option value="canceled">Canceled</option>
                                            </select>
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
