import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-[#171717] flex items-center justify-center px-5 pt-20">
      <div className="max-w-lg text-center p-10 bg-[#222222] border border-white/10">
        <span className="font-display text-8xl text-[#E86648] leading-none">404</span>
        <h1 className="font-display text-4xl text-white uppercase tracking-wide mt-2">
          PAGE NOT FOUND
        </h1>
        <p className="mt-3 text-sm text-zinc-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#E86648] hover:bg-[#F27A5E] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
