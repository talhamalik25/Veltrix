"use client";

import Image from "next/image";
import AdminHeader from "@/components/AdminHeader";
import StatCard from "@/components/StatCard";
import AnimatedSection from "@/components/AnimatedSection";
import { users } from "@/lib/users";

const stats = [
  {
    icon: "group",
    iconBg: "bg-primary-fixed text-primary",
    label: "Total Users",
    value: "24,892",
    trend: "+342",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "person",
    iconBg: "bg-green-50 text-green-700",
    label: "Active Now",
    value: "1,284",
    trend: "Live",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "workspace_premium",
    iconBg: "bg-amber-50 text-amber-700",
    label: "Premium Tiers",
    value: "4,210",
    trend: "+89",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "bolt",
    iconBg: "bg-purple-50 text-purple-700",
    label: "Quick Actions",
    value: "12",
    trend: "Pending",
    trendColor: "bg-blue-50 text-blue-600",
  },
];

export default function UserManagementPage() {
  return (
    <>
      <AdminHeader title="User Management">
        <button className="px-5 py-2 btn-primary text-sm cursor-pointer">+ Invite User</button>
      </AdminHeader>

      <main className="p-6 lg:p-10 flex-1">
        <AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, i) => (
              <StatCard key={i} {...stat} />
            ))}
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <AnimatedSection delay={0.1} className="xl:col-span-2">
            <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <h3 className="text-xl font-bold tracking-tight">User Directory</h3>
                <div className="flex gap-3">
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 !text-sm">search</span>
                    <input className="bg-surface-container-high border-none rounded-lg pl-9 pr-4 py-2 text-sm w-48 focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Search users..." />
                  </div>
                  <button className="px-4 py-2 bg-surface-container-high text-on-surface-variant rounded-lg text-xs font-bold cursor-pointer hover:bg-surface-container-highest transition-colors">
                    Filter
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="text-left">
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">User</th>
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Role</th>
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Status</th>
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Joined</th>
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="group hover:bg-surface-container-low transition-colors">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            {user.avatar ? (
                              <div className="w-10 h-10 rounded-full overflow-hidden relative flex-shrink-0">
                                <Image src={user.avatar} alt={user.name} fill className="object-cover" sizes="40px" />
                              </div>
                            ) : (
                              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-sm font-bold text-on-surface-variant flex-shrink-0">
                                {user.initials}
                              </div>
                            )}
                            <div>
                              <p className="font-bold text-sm">{user.name}</p>
                              <p className="text-xs text-on-surface-variant">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4">
                          <span className={`text-xs font-bold px-3 py-1 rounded-full ${user.roleStyle}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-2 text-sm">
                            <span className={`w-2 h-2 rounded-full ${user.statusColor}`}></span>
                            <span className="text-on-surface-variant font-medium">{user.status}</span>
                          </div>
                        </td>
                        <td className="py-4 text-sm text-on-surface-variant">{user.joined}</td>
                        <td className="py-4 text-right">
                          <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors cursor-pointer">
                            <span className="material-symbols-outlined !text-lg text-slate-400">more_vert</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between mt-8 pt-6 border-t border-outline-variant/10">
                <p className="text-xs text-on-surface-variant font-medium">Showing 1-4 of 24,892 users</p>
                <div className="flex gap-2">
                  <button className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors cursor-pointer">
                    <span className="material-symbols-outlined !text-sm">chevron_left</span>
                  </button>
                  <button className="w-9 h-9 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-sm">1</button>
                  <button className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant text-sm cursor-pointer">2</button>
                  <button className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant cursor-pointer">
                    <span className="material-symbols-outlined !text-sm">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Bulk Actions Card */}
          <AnimatedSection delay={0.2} className="xl:col-span-1">
            <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow sticky top-24">
              <div className="w-12 h-12 rounded-2xl bg-primary-fixed flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">smart_toy</span>
              </div>
              <h3 className="text-lg font-bold tracking-tight mb-2">Bulk Action Assistant</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                Use our intelligent bulk actions to manage users at scale. Select users and apply role changes, send notifications, or export data.
              </p>
              <div className="space-y-3">
                <button className="w-full py-3 bg-surface-container-low text-on-surface font-semibold rounded-xl text-sm hover:bg-surface-container-high transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined !text-lg">send</span>
                  Send Bulk Email
                </button>
                <button className="w-full py-3 bg-surface-container-low text-on-surface font-semibold rounded-xl text-sm hover:bg-surface-container-high transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined !text-lg">download</span>
                  Export User Data
                </button>
                <button className="w-full py-3 bg-surface-container-low text-on-surface font-semibold rounded-xl text-sm hover:bg-surface-container-high transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined !text-lg">sync</span>
                  Sync Permissions
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </main>
    </>
  );
}
