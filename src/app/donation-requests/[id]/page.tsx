
"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import api from "@/lib/api";
import toast from "react-hot-toast";

type DonationRequest = {
  _id: string;
  requesterId: string;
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
};

function DonationDetails() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: session, isPending } = authClient.useSession();

  const [request, setRequest] = useState<DonationRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [donating, setDonating] = useState(false);

  const user = session?.user as
    | { id: string; name: string; email: string; role?: string }
    | undefined;

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.push("/login");
      return;
    }

    const fetchRequest = async () => {
      try {
        const response = await api.get(`/donation-requests/${id}`);
        setRequest(response.data.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load donation request.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id, session, isPending, router]);

  const handleDonate = async () => {
  if (!request) return;

  try {
    setDonating(true);

    await api.patch(`/donation-requests/${id}/status`, {
      status: "inprogress",
    });

    setRequest({ ...request, status: "inprogress" });
    setShowModal(false);
    toast.success("You have successfully accepted this donation request!");
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to accept donation request.";

    toast.error(message);
  } finally {
    setDonating(false);
  }
};

  if (isPending || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        Loading request details...
      </div>
    );
  }

  if (!session) return null;

  if (!request) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Request not found</h2>
        <button
          onClick={() => router.push("/donation-requests")}
          className="mt-5 rounded-lg bg-red-600 px-5 py-3 text-white"
        >
          Back to Donation Requests
        </button>
      </div>
    );
  }

  const isOwner = request.requesterId === user?.id;
  const canDonate =
    user?.role === "donor" && !isOwner && request.status === "pending";

  const details = [
    ["Recipient Name", request.recipientName],
    ["Blood Group", request.bloodGroup],
    ["District", request.recipientDistrict],
    ["Upazila", request.recipientUpazila],
    ["Hospital", request.hospitalName],
    ["Full Address", request.fullAddress],
    ["Donation Date", request.donationDate],
    ["Donation Time", request.donationTime],
    ["Requester Name", request.requesterName],
    ["Requester Email", request.requesterEmail],
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => router.back()}
          className="mb-6 text-sm font-semibold text-red-600 hover:underline"
        >
          ← Back
        </button>

        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-red-600">
                Blood Donation Request
              </p>
              <h1 className="mt-2 text-3xl font-bold text-gray-900">
                Request Details
              </h1>
            </div>

            <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold capitalize text-yellow-800">
              {request.status}
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="rounded-lg bg-gray-50 p-4">
                <p className="text-sm text-gray-500">{label}</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {value || "Not provided"}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Request Message</p>
            <p className="mt-2 whitespace-pre-wrap text-gray-900">
              {request.requestMessage || "No message provided"}
            </p>
          </div>

          {canDonate && (
            <button
              onClick={() => setShowModal(true)}
              className="mt-8 w-full rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
            >
              Donate Now
            </button>
          )}

          {isOwner && (
            <p className="mt-6 text-center text-sm text-gray-500">
              This is your own donation request.
            </p>
          )}

          {request.status !== "pending" && (
            <p className="mt-6 text-center text-sm text-gray-500">
              This request is no longer accepting donors.
            </p>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold text-gray-900">
              Confirm Your Donation
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Please confirm your information before accepting this request.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Donor Name
                </label>
                <input
                  value={user?.name || ""}
                  readOnly
                  className="mt-1 w-full rounded-lg border bg-gray-100 px-4 py-3 text-gray-700"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Donor Email
                </label>
                <input
                  value={user?.email || ""}
                  readOnly
                  className="mt-1 w-full rounded-lg border bg-gray-100 px-4 py-3 text-gray-700"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                disabled={donating}
                className="flex-1 rounded-lg border px-4 py-3 font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDonate}
                disabled={donating}
                className="flex-1 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {donating ? "Confirming..." : "Confirm Donation"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function DonationDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          Loading...
        </div>
      }
    >
      <DonationDetails />
    </Suspense>
  );
}
