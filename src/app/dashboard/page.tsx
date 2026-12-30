
"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function DashboardPage() {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const role = session
        ? (session.user as { role?: string }).role
        : undefined;

    useEffect(() => {
        if (!isPending && !session) {
            toast.error("Please login first.");
            router.push("/login");
        }
    }, [session, isPending, router]);

    if (isPending || !session) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading dashboard...
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-5xl">
                <h1 className="text-3xl font-bold text-gray-900">
                    Welcome to RedBridge
                </h1>

                <p className="mt-2 text-gray-600">
                    Hello, {session.user.name}
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <Link
                        href="/dashboard/profile"
                        className="rounded-xl border bg-white p-6 shadow-sm hover:border-red-500"
                    >
                        <h2 className="text-xl font-bold text-red-600">
                            My Profile
                        </h2>
                        <p className="mt-2 text-gray-600">
                            View and update your profile information.
                        </p>
                    </Link>

                    <Link
                        href="/donation-requests"
                        className="rounded-xl border bg-white p-6 shadow-sm hover:border-red-500"
                    >
                        <h2 className="text-xl font-bold text-red-600">
                            Donation Requests
                        </h2>
                        <p className="mt-2 text-gray-600">
                            View available blood donation requests.
                        </p>
                    </Link>

                    <Link
                        href="/donation-requests/create"
                        className="rounded-xl border bg-white p-6 shadow-sm hover:border-red-500"
                    >
                        <h2 className="text-xl font-bold text-red-600">
                            Create Donation Request
                        </h2>
                        <p className="mt-2 text-gray-600">
                            Submit a new blood donation request.
                        </p>
                    </Link>

                    <Link
                        href="/funding"
                        className="rounded-xl border bg-white p-6 shadow-sm hover:border-red-500"
                    >
                        <h2 className="text-xl font-bold text-red-600">
                            Funding
                        </h2>
                        <p className="mt-2 text-gray-600">
                            Support RedBridge through funding.
                        </p>
                    </Link>

                    <Link
                        href="/dashboard/my-requests"
                        className="rounded-xl border bg-white p-6 shadow-sm hover:border-red-500"
                    >
                        <h2 className="text-xl font-bold text-red-600">
                            My Donation Requests
                        </h2>
                        <p className="mt-2 text-gray-600">
                            View and manage the donation requests you created.
                        </p>
                    </Link>

                    {role === "volunteer" && (
                        <Link
                            href="/dashboard/volunteer/requests"
                            className="rounded-xl border bg-white p-6 shadow-sm hover:border-red-500"
                        >
                            <h2 className="text-xl font-bold text-red-600">
                                Manage Donation Requests
                            </h2>
                            <p className="mt-2 text-gray-600">
                                View all requests and update their statuses.
                            </p>
                        </Link>
                    )}

                    {role === "admin" && (
                        <>
                            <Link
                                href="/dashboard/admin/users"
                                className="rounded-xl border bg-white p-6 shadow-sm hover:border-red-500"
                            >
                                <h2 className="text-xl font-bold text-red-600">
                                    Manage Users
                                </h2>
                                <p className="mt-2 text-gray-600">
                                    View users, change roles, and block or unblock accounts.
                                </p>
                            </Link>

                            <Link
                                href="/dashboard/all-blood-donation-request"
                                className="rounded-xl border bg-white p-6 shadow-sm hover:border-red-500"
                            >
                                <h2 className="text-xl font-bold text-red-600">
                                    All Donation Requests
                                </h2>
                                <p className="mt-2 text-gray-600">
                                    View and manage all blood donation requests.
                                </p>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </main>
    );
}
