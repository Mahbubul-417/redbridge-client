"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import api from "@/lib/api";

interface DonationRequest {
  _id: string;
  requesterName: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: string;
}

export default function DonationRequestsPage() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await api.get("/donation-requests");
        setRequests(response.data.data);
      } catch {
        console.error("Failed to load donation requests");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Blood Donation Requests
              </h1>
              <p className="mt-2 text-gray-600">
                Find people who urgently need blood.
              </p>
            </div>

            <Link
              href="/dashboard"
              className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
            >
              Dashboard
            </Link>
          </div>

          {loading ? (
            <p className="mt-12 text-center text-gray-600">
              Loading requests...
            </p>
          ) : requests.length === 0 ? (
            <p className="mt-12 text-center text-gray-600">
              No pending donation requests found.
            </p>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {requests.map((request) => (
                <div
                  key={request._id}
                  className="rounded-xl border bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-red-600">
                      {request.bloodGroup}
                    </h2>
                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm text-yellow-800">
                      {request.status}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2 text-sm text-gray-700">
                    <p>
                      <strong>Patient:</strong> {request.recipientName}
                    </p>
                    <p>
                      <strong>Requested by:</strong> {request.requesterName}
                    </p>
                    <p>
                      <strong>Hospital:</strong> {request.hospitalName}
                    </p>
                    <p>
                      <strong>Location:</strong>{" "}
                      {request.recipientUpazila},{" "}
                      {request.recipientDistrict}
                    </p>
                    <p>
                      <strong>Date:</strong> {request.donationDate}
                    </p>
                    <p>
                      <strong>Time:</strong> {request.donationTime}
                    </p>
                  </div>

                  <Link
                    href={`/donation-requests/${request._id}`}
                    className="mt-6 block rounded-lg bg-red-600 py-3 text-center font-semibold text-white hover:bg-red-700"
                  >
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}