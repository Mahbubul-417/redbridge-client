
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import toast from "react-hot-toast";

interface DonationRequest {
  _id: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: string;
}

export default function AllBloodDonationRequestsPage() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    api
      .get("/donation-requests/all")
      .then((response) => {
        if (active) {
          setRequests(response.data.data || []);
        }
      })
      .catch(() => {
        if (active) {
          toast.error("Failed to load donation requests");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this request?")) {
      return;
    }

    try {
      await api.delete(`/donation-requests/${id}`);

      setRequests((previous) =>
        previous.filter((request) => request._id !== id)
      );

      toast.success("Donation request deleted successfully");
    } catch {
      toast.error("Failed to delete donation request");
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await api.patch(`/donation-requests/${id}/status`, { status });

      setRequests((previous) =>
        previous.map((request) =>
          request._id === id ? { ...request, status } : request
        )
      );

      toast.success("Donation status updated");
    } catch {
      toast.error("Failed to update donation status");
    }
  };

  const filteredRequests =
    filter === "all"
      ? requests
      : requests.filter((request) => request.status === filter);

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-600">
        Loading donation requests...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            All Blood Donation Requests
          </h1>
          <p className="mt-2 text-gray-600">
            Manage donation requests from all users.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-medium text-gray-700">
            Total Requests: {requests.length}
          </p>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2"
          >
            <option value="all">All Requests</option>
            <option value="pending">Pending</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
            <option value="canceled">Canceled</option>
          </select>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center text-gray-500 shadow">
            No donation requests found.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-4">Recipient</th>
                  <th className="p-4">Requester</th>
                  <th className="p-4">Blood Group</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredRequests.map((request) => (
                  <tr key={request._id} className="border-t">
                    <td className="p-4 font-medium">
                      {request.recipientName}
                    </td>

                    <td className="p-4">
                      <p>{request.requesterName}</p>
                      <p className="text-xs text-gray-500">
                        {request.requesterEmail}
                      </p>
                    </td>

                    <td className="p-4 font-bold text-red-600">
                      {request.bloodGroup}
                    </td>

                    <td className="p-4">
                      {request.recipientUpazila},{" "}
                      {request.recipientDistrict}
                    </td>

                    <td className="p-4">{request.donationDate}</td>

                    <td className="p-4">
                      <select
                        value={request.status}
                        onChange={(e) =>
                          handleStatusChange(request._id, e.target.value)
                        }
                        className="rounded border border-gray-300 px-2 py-1"
                      >
                        <option value="pending">Pending</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                        <option value="canceled">Canceled</option>
                      </select>
                    </td>

                    <td className="p-4">
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={`/donation-requests/${request._id}`}
                          className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                        >
                          View
                        </Link>

                        <Link
                          href={`/dashboard/my-requests/${request._id}/edit`}
                          className="rounded bg-amber-500 px-3 py-1 text-white hover:bg-amber-600"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => handleDelete(request._id)}
                          className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </div>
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
