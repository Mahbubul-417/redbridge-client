"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/api";
import Navbar from "@/components/Navbar";

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    bloodGroup: "A+",
    district: "",
    upazila: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/sign-up/email", form);

      toast.success("Registration successful! Please log in.");
      router.push("/login");
    } catch {
      toast.error("Registration failed. Please check your information.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-lg rounded-xl bg-white p-8 shadow">
          <h1 className="text-center text-3xl font-bold text-gray-900">
            Create Account
          </h1>

          <p className="mt-2 text-center text-gray-600">
            Join RedBridge and help save lives.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              required
              type="text"
              placeholder="Full Name"
              className="w-full rounded-lg border px-4 py-3"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full rounded-lg border px-4 py-3"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              required
              type="password"
              minLength={8}
              placeholder="Password (minimum 8 characters)"
              className="w-full rounded-lg border px-4 py-3"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <select
              className="w-full rounded-lg border px-4 py-3"
              value={form.bloodGroup}
              onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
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
              type="text"
              placeholder="District"
              className="w-full rounded-lg border px-4 py-3"
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
            />

            <input
              required
              type="text"
              placeholder="Upazila"
              className="w-full rounded-lg border px-4 py-3"
              value={form.upazila}
              onChange={(e) => setForm({ ...form, upazila: e.target.value })}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-red-600">
              Login
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}