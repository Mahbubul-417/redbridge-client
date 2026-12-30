
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function Navbar() {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await authClient.signOut();
            setMenuOpen(false);
            setMobileOpen(false);
            toast.success("Logged out successfully.");
            router.push("/");
            router.refresh();
        } catch {
            toast.error("Logout failed. Please try again.");
        }
    };

    const user = session?.user;
    const role = user
        ? (user as typeof user & { role?: string }).role
        : undefined;

    const formattedRole = role
        ? role.charAt(0).toUpperCase() + role.slice(1)
        : "User";

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Donation Requests", href: "/donation-requests" },
        ...(user ? [{ name: "Funding", href: "/funding" }] : []),
    ];

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
                <Link
                    href="/"
                    className="text-2xl font-extrabold tracking-tight text-red-600"
                >
                    RedBridge<span className="text-gray-900">.</span>
                </Link>

                <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-semibold text-gray-700 transition hover:text-red-600"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="ml-auto hidden items-center md:flex">
                    {isPending ? (
                        <div className="h-9 w-20 animate-pulse rounded-lg bg-gray-100" />
                    ) : user ? (
                        <div className="relative">
                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="flex items-center gap-3 rounded-full border border-gray-200 py-1 pl-1 pr-3 transition hover:border-red-400"
                            >
                                {user.image ? (
                                    <img
                                        src={user.image}
                                        alt="Profile"
                                        className="h-9 w-9 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
                                        {user.name?.charAt(0).toUpperCase() || "U"}
                                    </div>
                                )}

                                <span className="max-w-28 truncate text-sm font-semibold text-gray-800">
                                    {user.name}
                                </span>
                                <span className="text-xs text-gray-500">▼</span>
                            </button>

                            {menuOpen && (
                                <div className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-xl border bg-white py-2 shadow-lg">
                                    <div className="border-b px-4 py-3">
                                        <p className="truncate font-semibold text-gray-900">
                                            {user.name}
                                        </p>
                                        <p className="truncate text-xs text-gray-500">
                                            {user.email}
                                        </p>
                                        <span className="mt-2 inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-bold capitalize text-red-600">
                                            {formattedRole}
                                        </span>
                                    </div>

                                    <Link
                                        href="/dashboard"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                                    >
                                        Dashboard
                                    </Link>

                                    <Link
                                        href="/dashboard/profile"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                                    >
                                        My Profile
                                    </Link>

                                    <button
                                        onClick={handleLogout}
                                        className="w-full px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex items-center gap-5">
                            <Link
                                href="/login"
                                className="text-sm font-semibold text-gray-700 hover:text-red-600"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
                            >
                                Become a Donor
                            </Link>
                        </div>
                    )}
                </div>

                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="text-2xl text-gray-800 md:hidden"
                    aria-label="Toggle navigation"
                >
                    {mobileOpen ? "✕" : "☰"}
                </button>
            </div>

            {mobileOpen && (
                <div className="border-t bg-white px-5 py-4 md:hidden">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="font-medium text-gray-700 hover:text-red-600"
                            >
                                {link.name}
                            </Link>
                        ))}

                        {isPending ? (
                            <p className="text-sm text-gray-500">Loading...</p>
                        ) : user ? (
                            <>
                                <div className="flex items-center gap-3 border-t pt-4">
                                    {user.image ? (
                                        <img
                                            src={user.image}
                                            alt="Profile"
                                            className="h-10 w-10 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
                                            {user.name?.charAt(0).toUpperCase() || "U"}
                                        </div>
                                    )}

                                    <div className="min-w-0">
                                        <p className="truncate font-semibold text-gray-900">
                                            {user.name}
                                        </p>
                                        <p className="truncate text-xs font-semibold text-red-600">
                                            {formattedRole}
                                        </p>
                                    </div>
                                </div>

                                <Link
                                    href="/dashboard"
                                    onClick={() => setMobileOpen(false)}
                                    className="font-medium text-gray-700 hover:text-red-600"
                                >
                                    Dashboard
                                </Link>

                                <Link
                                    href="/dashboard/profile"
                                    onClick={() => setMobileOpen(false)}
                                    className="font-medium text-gray-700 hover:text-red-600"
                                >
                                    My Profile
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="rounded-lg bg-red-50 px-4 py-2 text-left font-semibold text-red-600"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <div className="flex gap-3 border-t pt-4">
                                <Link
                                    href="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex-1 rounded-lg border py-2 text-center font-semibold text-gray-700"
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex-1 rounded-lg bg-red-600 py-2 text-center font-semibold text-white"
                                >
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
