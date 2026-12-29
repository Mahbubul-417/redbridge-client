import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="bg-red-50 px-6 py-24">
          <div className="mx-auto max-w-7xl text-center">
            <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Donate Blood, <span className="text-red-600">Save Lives</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
              Every drop of blood matters. Connect with blood donors and help
              someone get the life-saving support they need.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/donation-requests"
                className="rounded-lg bg-red-600 px-7 py-3 font-semibold text-white hover:bg-red-700"
              >
                Find Blood
              </Link>

              <Link
                href="/register"
                className="rounded-lg border border-red-600 px-7 py-3 font-semibold text-red-600 hover:bg-red-100"
              >
                Become a Donor
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold text-gray-900">
            How RedBridge Works
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-xl border p-8 text-center">
              <h3 className="text-xl font-bold text-red-600">
                1. Register
              </h3>
              <p className="mt-3 text-gray-600">
                Create an account and become part of our donor community.
              </p>
            </div>

            <div className="rounded-xl border p-8 text-center">
              <h3 className="text-xl font-bold text-red-600">
                2. Find Blood
              </h3>
              <p className="mt-3 text-gray-600">
                Browse available blood donation requests.
              </p>
            </div>

            <div className="rounded-xl border p-8 text-center">
              <h3 className="text-xl font-bold text-red-600">
                3. Save Lives
              </h3>
              <p className="mt-3 text-gray-600">
                Connect with people in need and make a difference.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-gray-900 px-6 py-16 text-center text-white">
          <h2 className="text-3xl font-bold">
            Your One Donation Can Save a Life
          </h2>

          <p className="mt-4 text-gray-300">
            Join RedBridge and help make blood donation easier.
          </p>

          <Link
            href="/register"
            className="mt-7 inline-block rounded-lg bg-red-600 px-7 py-3 font-semibold hover:bg-red-700"
          >
            Join RedBridge
          </Link>
        </section>
      </main>
    </>
  );
}