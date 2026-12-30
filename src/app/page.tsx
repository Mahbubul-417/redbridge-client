
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Create an Account",
    description:
      "Register with RedBridge and become part of a community that helps save lives.",
    icon: "👤",
  },
  {
    number: "02",
    title: "Find Blood Donors",
    description:
      "Browse blood donation requests and connect with people who need your help.",
    icon: "🩸",
  },
  {
    number: "03",
    title: "Make a Difference",
    description:
      "Donate blood, support patients, and make a meaningful difference in someone's life.",
    icon: "❤️",
  },
];

export default function HomePage() {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-white to-rose-100">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-red-600" />
              Every Drop Matters
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              Be Some peoples
              <span className="block text-red-600">Reason to Live.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
              A single blood donation can make a life-changing difference.
              Connect with donors, find blood when it matters, and help build a
              community that cares.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/donation-requests"
                className="rounded-lg bg-red-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1 hover:bg-red-700"
              >
                Search Donors →
              </Link>

              <Link
                href="/register"
                className="rounded-lg border border-gray-300 bg-white px-7 py-3.5 font-semibold text-gray-800 transition hover:-translate-y-1 hover:border-red-500 hover:text-red-600"
              >
                Join as a Donor
              </Link>
            </div>

            <p className="mt-8 text-sm text-gray-500">
              Join the community. Help save lives. Make every drop count.
            </p>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-red-200/50 blur-3xl md:h-96 md:w-96" />

            <div className="relative w-full max-w-md rounded-3xl border border-white bg-white/80 p-8 shadow-2xl shadow-red-200/50 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    The gift of life
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-gray-900">
                    Give Blood. Give Hope.
                  </h2>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-3xl">
                  🩸
                </div>
              </div>

              <div className="my-8 rounded-2xl bg-red-600 p-8 text-center text-white">
                <div className="text-7xl">❤️</div>
                <p className="mt-4 text-xl font-bold">
                  Your kindness saves lives
                </p>
                <p className="mt-2 text-sm text-red-100">
                  Be the reason someone smiles again.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-gray-50 p-4 text-center">
                  <p className="text-2xl font-bold text-red-600">1</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Donation at a time
                  </p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4 text-center">
                  <p className="text-2xl font-bold text-red-600">∞</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Hope you can give
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-red-600">
            Simple Process
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
            How RedBridge Works
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Making blood donation easier through three simple steps.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-red-200 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-3xl transition group-hover:bg-red-100">
                  {step.icon}
                </div>
                <span className="text-4xl font-extrabold text-gray-100">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-bold text-gray-900">
                {step.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Us */}
      <section id="contact" className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-red-600">
              Get in Touch
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
              Contact Us
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Have questions or need assistance? We would love to hear from you.
            </p>
          </div>

          <div className="mt-12 grid gap-10 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                Let us Talk
              </h3>
              <p className="mt-4 leading-7 text-gray-600">
                Contact the RedBridge team for help, questions, or feedback
                about our blood donation platform.
              </p>

              <div className="mt-8">
                <p className="font-semibold text-gray-900">Contact Number</p>
                <p className="mt-2 text-gray-600">
                  [Add your contact number]
                </p>
              </div>

              <div className="mt-6">
                <p className="font-semibold text-gray-900">Email Address</p>
                <p className="mt-2 text-gray-600">
                  [Add your contact email]
                </p>
              </div>
            </div>

            <form
              action="mailto:YOUR_EMAIL_ADDRESS"
              method="post"
              encType="text/plain"
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="Name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="Email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="Message"
                  rows={5}
                  required
                  placeholder="Write your message..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 pb-20 pt-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gray-950 px-6 py-16 text-center md:py-20">
          <span className="text-sm font-bold uppercase tracking-widest text-red-400">
            Be a Lifesaver
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Someone Out There Needs Your Help.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            Your decision to donate blood could give someone another chance at
            life. Become a part of the RedBridge community today.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-block rounded-lg bg-red-600 px-8 py-3.5 font-semibold text-white transition hover:bg-red-700"
          >
            Join RedBridge Today →
          </Link>
        </div>
      </section>
    </main>
  );
}
