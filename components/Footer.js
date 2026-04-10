import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 w-full py-12 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex flex-col gap-3">
          <Link href="/" className="text-lg font-bold tracking-tighter text-slate-900">
            TechCurator
          </Link>
          <p className="text-xs uppercase tracking-[0.05em] text-slate-500">
            © 2024 TechCurator Editorial. Built for the modern workspace.
          </p>
        </div>
        <div className="flex gap-8 lg:gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">
              Support
            </span>
            <Link href="#" className="text-xs uppercase tracking-[0.05em] text-slate-500 hover:text-blue-600 transition-colors">Shipping</Link>
            <Link href="#" className="text-xs uppercase tracking-[0.05em] text-slate-500 hover:text-blue-600 transition-colors">Returns</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">
              Company
            </span>
            <Link href="#" className="text-xs uppercase tracking-[0.05em] text-slate-500 hover:text-blue-600 transition-colors">Sustainability</Link>
            <Link href="#" className="text-xs uppercase tracking-[0.05em] text-slate-500 hover:text-blue-600 transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
