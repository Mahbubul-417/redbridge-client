
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import toast from "react-hot-toast";
import Link from "next/link";

function EditDonationRequest() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    recipientName: "",
    recipientDistrict: "",
    recipientUpazila: "",
    hospitalName: "",
    fullAddress: "",
    bloodGroup: "A+",
    donationDate: "",
    donationTime: "",
    requestMessage: "",
  });

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const response = await api.get(`/donation-requests/${params.id}`);
        const request = response.data.data;

        setForm({
          recipientName: request.recipientName,
          recipientDistrict: request.recipientDistrict,
          recipientUpazila: request.recipientUpazila,
          hospitalName: request.hospitalName,
          fullAddress: request.fullAddress,
          bloodGroup: request.bloodGroup,
          donationDate: request.donationDate,
          donationTime: request.donationTime,
          requestMessage: request.requestMessage,
        });
      } catch {
        toast.error("Failed to load request.");
        router.push("/dashboard/my-requests");
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [params.id, router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);

    try {
      await api.patch(`/donation-requests/${params.id}`, form);
      toast.success("Request updated successfully!");
      router.push("/dashboard/my-requests");
    } catch {
      toast.error("Failed to update request.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="mt-20 text-center">Loading request...</p>;
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">
        <Link
          href="/dashboard/my-requests"
          className="text-sm font-semibold text-red-600"
        >
          ← Back to My Requests
        </Link>

        <h1 className="mt-5 text-3xl font-bold">Edit Donation Request</h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input required name="recipientName" placeholder="Patient Name" value={form.recipientName} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" />

          <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} className="w-full rounded-lg border px-4 py-3">
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
              <option key={group} value={group}>{group}</option>
            ))}
          </select>

          <input required name="recipientDistrict" placeholder="District" value={form.recipientDistrict} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" />

          <input required name="recipientUpazila" placeholder="Upazila" value={form.recipientUpazila} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" />

          <input required name="hospitalName" placeholder="Hospital Name" value={form.hospitalName} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" />

          <textarea required name="fullAddress" placeholder="Full Address" value={form.fullAddress} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" />

          <div className="grid gap-4 sm:grid-cols-2">
            <input required type="date" name="donationDate" value={form.donationDate} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" />

            <input required type="time" name="donationTime" value={form.donationTime} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" />
          </div>

          <textarea required name="requestMessage" rows={4} placeholder="Request Message" value={form.requestMessage} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" />

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white disabled:opacity-50"
          >
            {saving ? "Updating..." : "Update Request"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default function EditDonationRequestPage() {
  return (
    <Suspense fallback={<p className="mt-20 text-center">Loading...</p>}>
      <EditDonationRequest />
    </Suspense>
  );
}
