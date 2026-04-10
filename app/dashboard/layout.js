"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", icon: "dashboard", label: "Dashboard" },
  { href: "/dashboard", icon: "receipt_long", label: "Orders" },
  { href: "/dashboard", icon: "favorite", label: "Favorites" },
  { href: "/dashboard", icon: "settings", label: "Settings" },
  { href: "/dashboard", icon: "support_agent", label: "Support" },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Sidebar */}
      <aside className="h-screen w-72 bg-slate-50 border-r border-slate-200/50 flex-col p-6 gap-2 sticky top-0 hidden md:flex">
        <div className="mb-8 px-4">
          <Link href="/" className="text-2xl font-bold tracking-tighter text-slate-900">
            TechCurator
          </Link>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item, i) => {
            const isActive = i === 0;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-blue-50 text-blue-700 shadow-[0px_20px_40px_rgba(0,74,198,0.05)] font-medium"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 bg-surface-container-low rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary text-sm font-bold">
            AC
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Alex Curator</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-500">Premium Member</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
}
