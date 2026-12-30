
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import api from "@/lib/api";

function PaymentVerification() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState("verifying");

  useEffect(() => {
    let active = true;

    if (sessionId) {
      api
        .post("/funding/verify", { sessionId })
        .then(() => {
          if (active) setStatus("success");
        })
        .catch(() => {
          if (active) setStatus("failed");
        });
    }

    return () => {
      active = false;
    };
  }, [sessionId]);

  const currentStatus = sessionId ? status : "failed";

  if (currentStatus === "verifying") {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Verifying your payment...
        </h1>
        <p className="mt-3 text-gray-600">
          Please wait while we confirm your payment.
        </p>
      </div>
    );
  }

  if (currentStatus === "failed") {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold text-red-600">
          Payment Verification Failed
        </h1>
        <p className="mt-3 text-gray-600">
          We could not verify your payment. Please contact support if you were charged.
        </p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-green-600">
        Payment Successful!
      </h1>
      <p className="mt-3 text-gray-600">
        Thank you for supporting RedBridge.
      </p>
    </div>
  );
}

export default function FundingSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-10 shadow">
        <Suspense fallback={<p className="text-center">Loading...</p>}>
          <PaymentVerification />
        </Suspense>

        <div className="mt-8 text-center">
          <Link
            href="/funding"
            className="inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
          >
            Back to Funding
          </Link>
        </div>
      </div>
    </main>
  );
}
