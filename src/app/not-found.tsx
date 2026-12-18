import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative">
      <div aria-hidden className="absolute inset-x-0 top-0 h-72 bg-radial-fade" />
      <div className="relative mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
          404 · Page not found
        </span>
        <h1 className="mt-5 text-5xl sm:text-6xl font-bold tracking-tight text-ink-900">
          Page not found
        </h1>
        <p className="mt-4 text-lg text-ink-600">
          This page does not exist or has moved.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
