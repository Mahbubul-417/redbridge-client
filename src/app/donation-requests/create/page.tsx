"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import api from "@/lib/api";
import toast from "react-hot-toast";

export default function CreateDonationRequestPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/donation-requests", form);
      toast.success("Donation request created successfully!");
      router.push("/dashboard");
    } catch (error) {
      toast.error("Failed to create donation request.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-12">
        <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">
          <h1 className="text-3xl font-bold text-gray-900">
            Create Donation Request
          </h1>

          <p className="mt-2 text-gray-600">
            Provide the information about the patient who needs blood.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <input
              required
              name="recipientName"
              placeholder="Patient Name"
              value={form.recipientName}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />

            <select
              name="bloodGroup"
              value={form.bloodGroup}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            >
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                (group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                )
              )}
            </select>

            <input
              required
              name="recipientDistrict"
              placeholder="District"
              value={form.recipientDistrict}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />

            <input
              required
              name="recipientUpazila"
              placeholder="Upazila"
              value={form.recipientUpazila}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />

            <input
              required
              name="hospitalName"
              placeholder="Hospital Name"
              value={form.hospitalName}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />

            <textarea
              required
              name="fullAddress"
              placeholder="Full Address"
              value={form.fullAddress}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Donation Date
                </label>
                <input
                  required
                  type="date"
                  name="donationDate"
                  value={form.donationDate}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Donation Time
                </label>
                <input
                  required
                  type="time"
                  name="donationTime"
                  value={form.donationTime}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-4 py-3"
                />
              </div>
            </div>

            <textarea
              required
              name="requestMessage"
              placeholder="Why is blood needed? (Request Message)"
              value={form.requestMessage}
              onChange={handleChange}
              rows={4}
              className="w-full rounded-lg border px-4 py-3"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Donation Request"}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}