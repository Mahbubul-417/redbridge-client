
"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "@/lib/api";

interface DashboardStats {
  totalDonors: number;
  totalFunding: number;
  totalDonationRequests: number;
}

const dashboardItems = [
  {
    title: "My Profile",
    description: "View and update your personal information.",
    icon: "👤",
    href: "/dashboard/profile",
    color: "bg-blue-50",
  },
  {
    title: "Donation Requests",
    description: "Explore available blood donation requests.",
    icon: "🩸",
    href: "/donation-requests",
    color: "bg-red-50",
  },
  {
    title: "Create Donation Request",
    description: "Submit a new blood donation request.",
    icon: "➕",
    href: "/donation-requests/create",
    color: "bg-rose-50",
  },
  {
    title: "Funding",
    description: "Support RedBridge through funding.",
    icon: "💝",
    href: "/funding",
    color: "bg-purple-50",
  },
  {
    title: "My Donation Requests",
    description: "View and manage requests you have created.",
    icon: "📋",
    href: "/dashboard/my-requests",
    color: "bg-orange-50",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [stats, setStats] = useState<DashboardStats>({
    totalDonors: 0,
    totalFunding: 0,
    totalDonationRequests: 0,
  });
  const [statsLoading, setStatsLoading] = useState(false);

  const role = session
    ? (session.user as { role?: string }).role
    : undefined;

  useEffect(() => {
    if (!isPending && !session) {
    //   toast.error("Please login first.");
      router.push("/login");
    }
  }, [session, isPending, router]);

  useEffect(() => {
    if (isPending || role !== "admin") return;

    let active = true;

    const fetchStats = async () => {
      try {
        setStatsLoading(true);

        const response = await api.get("/users/stats");

        if (active) {
          setStats(response.data.data);
        }
      } catch {
        if (active) {
          toast.error("Failed to load dashboard statistics.");
        }
      } finally {
        if (active) {
          setStatsLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      active = false;
    };
  }, [isPending, role]);

  if (isPending || !session) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <p className="font-medium text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  const adminItems = [
    {
      title: "Manage Users",
      description: "Manage user roles and account statuses.",
      icon: "👥",
      href: "/dashboard/admin/users",
      color: "bg-indigo-50",
    },
    {
      title: "All Donation Requests",
      description: "View and manage all blood donation requests.",
      icon: "📊",
      href: "/dashboard/all-blood-donation-request",
      color: "bg-emerald-50",
    },
  ];

  const volunteerItems = [
    {
      title: "Manage Donation Requests",
      description: "View all requests and update their statuses.",
      icon: "📝",
      href: "/dashboard/volunteer/requests",
      color: "bg-teal-50",
    },
  ];

  const items = [
    ...dashboardItems,
    ...(role === "volunteer" ? volunteerItems : []),
    ...(role === "admin" ? adminItems : []),
  ];

  const statCards = [
    {
      title: "Total Donors",
      value: stats.totalDonors.toLocaleString(),
      icon: "🩸",
      color: "bg-red-50",
    },
    {
      title: "Total Funding",
      value: `$${(stats.totalFunding / 100).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: "💰",
      color: "bg-purple-50",
    },
    {
      title: "Total Donation Requests",
      value: stats.totalDonationRequests.toLocaleString(),
      icon: "📋",
      color: "bg-blue-50",
    },
  ];

  return (
    <main className="min-h-[70vh] bg-gray-50 px-5 py-10 md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 to-red-500 px-7 py-10 text-white shadow-lg md:px-12 md:py-14">
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-red-100">
              {role ? `${role} dashboard` : "Your dashboard"}
            </p>

            <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Welcome back, {session.user.name}!
            </h1>

            <p className="mt-4 max-w-xl leading-7 text-red-100">
              Manage your account, explore donation requests, and help make a
              difference through RedBridge.
            </p>

            <Link
              href="/donation-requests"
              className="mt-7 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-red-600 shadow-sm transition hover:bg-red-50"
            >
              Explore Requests →
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-16 text-[190px] opacity-10">
            ♥
          </div>
        </section>

        {role === "admin" && (
          <section className="mt-10">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              Dashboard Statistics
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {statCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${card.color}`}
                  >
                    {card.icon}
                  </div>

                  <p className="mt-5 text-sm font-medium text-gray-500">
                    {card.title}
                  </p>

                  <p className="mt-2 text-3xl font-extrabold text-gray-900">
                    {statsLoading ? "Loading..." : card.value}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-gray-900">
              Your Dashboard
            </h2>
            <p className="mt-2 text-gray-500">
              Choose an option to manage your RedBridge account.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${item.color}`}
                >
                  {item.icon}
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-900 transition group-hover:text-red-600">
                  {item.title}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-red-600">
                  Open section
                  <span className="transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
