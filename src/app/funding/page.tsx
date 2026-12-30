
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";

interface Funding {
  _id: string;
  email: string;
  amount: number;
  currency: string;
  createdAt: string;
}

export default function FundingPage() {
  const [amount, setAmount] = useState("");
  const [fundings, setFundings] = useState<Funding[]>([]);
  const [totalFunding, setTotalFunding] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    api
      .get("/funding")
      .then((response) => {
        if (!active) return;

        setFundings(response.data.data || []);
        setTotalFunding(response.data.totalFunding || 0);
      })
      .catch(() => {
        if (active) {
          toast.error("Failed to load funding records");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleFunding = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const fundingAmount = Number(amount);

    if (!Number.isFinite(fundingAmount) || fundingAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/funding/checkout", {
        amount: fundingAmount,
      });

      if (response.data.checkoutUrl) {
        window.location.href = response.data.checkoutUrl;
      } else {
        toast.error("Unable to start payment");
      }
    } catch {
      toast.error("Failed to create payment session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Support RedBridge
          </h1>
          <p className="mt-3 text-gray-600">
            Your contribution helps us support people in need of blood.
          </p>
        </div>

        <div className="mb-8 rounded-xl bg-red-600 p-8 text-center text-white shadow">
          <p className="text-lg">Total Funding Collected</p>
          <h2 className="mt-2 text-4xl font-bold">
            ${(totalFunding / 100).toFixed(2)}
          </h2>
        </div>

        <div className="mx-auto mb-12 max-w-lg rounded-xl bg-white p-8 shadow">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
            Make a Donation
          </h2>

          <form onSubmit={handleFunding}>
            <label className="mb-2 block font-medium text-gray-700">
              Amount (USD)
            </label>

            <input
              type="number"
              min="0.50"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Processing..." : "Proceed to Payment"}
            </button>
          </form>
        </div>

        <section>
          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            Recent Funding
          </h2>

          {fundings.length === 0 ? (
            <p className="rounded-lg bg-white p-6 text-center text-gray-500 shadow">
              No funding records available yet.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl bg-white shadow">
              <table className="w-full text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-4">Email</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Date</th>
                  </tr>
                </thead>

                <tbody>
                  {fundings.map((funding) => (
                    <tr key={funding._id} className="border-t">
                      <td className="p-4">{funding.email}</td>
                      <td className="p-4 font-semibold">
                        ${(funding.amount / 100).toFixed(2)}
                      </td>
                      <td className="p-4">
                        {new Date(funding.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
