import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Login | Australian Custom Boxes" },
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main className="site-container min-h-[55vh] py-16 sm:py-20">
      <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-[#041F49]">Customer Login</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          An account login service is not currently configured on this website.
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          For quotes, samples or existing order enquiries, contact our team.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/get-a-quote"
            className="inline-flex items-center justify-center rounded-full bg-[#041F49] px-5 py-3 text-sm font-semibold text-white"
          >
            Get a quote
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center rounded-full border border-[#041F49] px-5 py-3 text-sm font-semibold text-[#041F49]"
          >
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
