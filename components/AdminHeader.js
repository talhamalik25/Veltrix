export default function AdminHeader({ title, children }) {
  return (
    <header className="sticky top-0 z-50 glass-nav border-b border-slate-200/20 h-20 flex justify-between items-center px-8">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">{title}</h2>
      </div>
      <div className="flex items-center gap-6">
        <div className="relative hidden lg:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 !text-lg">
            search
          </span>
          <input
            className="bg-surface-container-high border-none rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:ring-2 focus:ring-primary/20 outline-none"
            placeholder="Search analytics..."
            type="text"
          />
        </div>
        <div className="flex items-center gap-3">
          {children}
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
