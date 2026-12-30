import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <Link href="/" className="text-2xl font-bold text-white">
            Red<span className="text-red-500">Bridge</span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
            Connecting blood donors with people in need. Together, we can save
            lives and make every donation count.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm">
            <Link href="/" className="transition hover:text-red-400">
              Home
            </Link>
            <Link
              href="/donation-requests"
              className="transition hover:text-red-400"
            >
              Donation Requests
            </Link>
            <Link href="/funding" className="transition hover:text-red-400">
              Funding
            </Link>
            <Link href="/dashboard" className="transition hover:text-red-400">
              Dashboard
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Our Mission</h3>

          <p className="text-sm leading-7 text-gray-400">
            We believe that donating blood is one of the simplest ways to make
            a meaningful difference in some peoples life.
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-6 py-5 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} RedBridge. All rights reserved.
        </div>
      </div>
    </footer>
  );
}