import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black-100 text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full p-8 rounded-3xl bg-black-200 border border-white/10 shadow-2xl">
        <span className="text-6xl font-extrabold text-purple tracking-widest block mb-4">
          404
        </span>
        <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
        <p className="text-sm text-neutral-400 mb-6">
          The requested page could not be found or may have been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-purple text-black font-semibold text-sm hover:bg-purple/90 transition-all shadow-[0_0_20px_rgba(203,172,249,0.3)]"
        >
          Return to Portfolio
        </Link>
      </div>
    </main>
  );
}
