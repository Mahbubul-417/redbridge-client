"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import api from "@/lib/api";

interface DonationRequest {
  _id: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: string;
}

function DonationRequestDetails() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [request, setRequest] = useState<DonationRequest | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const response = await api.get(`/donation-requests/${params.id}`);
        setRequest(response.data.data);
      } catch {
        setRequest(null);
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [params.id]);

  if (loading) {
    return <p className="mt-20 text-center">Loading request...</p>;
  }

  if (!request) {
    return (
      <p className="mt-20 text-center">
        Request not found or you need to log in.
      </p>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-3xl rounded-xl border bg-white p-8 shadow-sm">
        <Link
          href="/donation-requests"
          className="text-sm font-semibold text-red-600"
        >
          ← Back to Requests
        </Link>

        <div className="mt-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            Donation Request Details
          </h1>
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm text-yellow-800">
            {request.status}
          </span>
        </div>

        <div className="mt-8 space-y-5">
          <div>
            <p className="text-sm text-gray-500">Blood Group</p>
            <p className="text-3xl font-bold text-red-600">
              {request.bloodGroup}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Patient Name</p>
              <p className="font-semibold">{request.recipientName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Hospital</p>
              <p className="font-semibold">{request.hospitalName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">District</p>
              <p className="font-semibold">{request.recipientDistrict}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Upazila</p>
              <p className="font-semibold">{request.recipientUpazila}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Donation Date</p>
              <p className="font-semibold">{request.donationDate}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Donation Time</p>
              <p className="font-semibold">{request.donationTime}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-500">Full Address</p>
            <p className="font-semibold">{request.fullAddress}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Request Message</p>
            <p className="font-semibold">{request.requestMessage}</p>
          </div>

          <div className="border-t pt-5">
            <p className="text-sm text-gray-500">Requested By</p>
            <p className="font-semibold">{request.requesterName}</p>
            <p className="text-gray-600">{request.requesterEmail}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function DonationRequestDetailsPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<p className="mt-20 text-center">Loading...</p>}>
        <DonationRequestDetails />
      </Suspense>
    </>
  );
}