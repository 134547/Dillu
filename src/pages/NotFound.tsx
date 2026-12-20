import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-5 py-20">
      <PageMeta
        title="Page Not Found"
        description="The requested page could not be found on Dilshad Ansari's portfolio."
      />
      <div className="max-w-md text-center">
        <p className="tabular-nums text-sm font-medium text-[#34D399]">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F8FAFC]">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="rounded-lg border border-emerald-800/55 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
