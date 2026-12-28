import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-6">
      <p className="text-sm text-emerald-300">NovaWon</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-white">
        Page not found
      </h1>
      <p className="mt-3 text-white/60">
        The page you requested is not available.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-emerald-300 px-5 py-2.5 text-sm font-semibold text-[#062018]"
      >
        Back to studio
      </Link>
    </main>
  );
}
