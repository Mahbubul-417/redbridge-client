"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";

interface DashboardStats {
  totalDonors: number;
  totalDonationRequests: number;
  totalFunding: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api
      .get("/users/stats")
      .then((response) => {
        if (active) {
          setStats(response.data.data);
        }
      })
      .catch(() => {
        if (active) {
          setError("Failed to load dashboard statistics.");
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

  const formatFunding = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount / 100);
  };

  if (loading) {
    return <div className="p-8 text-center">Loading dashboard...</div>;
  }

  if (error || !stats) {
    return (
      <div className="p-8 text-center text-red-600">
        {error || "Dashboard statistics are unavailable."}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="mb-8 text-gray-600">
          Overview of RedBridge platform activity.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-lg font-medium text-gray-600">
              Total Donors
            </h2>
            <p className="mt-3 text-3xl font-bold text-red-600">
              {stats.totalDonors}
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-lg font-medium text-gray-600">
              Total Donation Requests
            </h2>
            <p className="mt-3 text-3xl font-bold text-red-600">
              {stats.totalDonationRequests}
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-lg font-medium text-gray-600">
              Total Funding
            </h2>
            <p className="mt-3 text-3xl font-bold text-green-600">
              {formatFunding(stats.totalFunding)}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/dashboard/admin/users"
            className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white hover:bg-red-700"
          >
            Manage Users
          </Link>

          <Link
            href="/dashboard/volunteer/requests"
            className="rounded-lg bg-gray-800 px-6 py-3 font-medium text-white hover:bg-gray-900"
          >
            Manage Donation Requests
          </Link>
        </div>
      </div>
    </main>
  );
}