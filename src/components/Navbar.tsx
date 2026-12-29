import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-red-600">
          RedBridge
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/">Home</Link>
          <Link href="/donation-requests">Donation Requests</Link>
          <Link href="/funding">Funding</Link>
          <Link href="/login">Login</Link>

          <Link
            href="/register"
            className="rounded-md bg-red-600 px-5 py-2 text-white hover:bg-red-700"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}