"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/api";
import Navbar from "@/components/Navbar";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/sign-in/email", {
        email,
        password,
      });

      toast.success("Login successful!");
      router.push("/dashboard");
    } catch {
      toast.error("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow">
          <h1 className="text-center text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-center text-gray-600">
            Login to your RedBridge account.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full rounded-lg border px-4 py-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              required
              type="password"
              placeholder="Password"
              className="w-full rounded-lg border px-4 py-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Do not have an account?{" "}
            <Link href="/register" className="font-semibold text-red-600">
              Register
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}