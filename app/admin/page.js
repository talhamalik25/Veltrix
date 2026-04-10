"use client";

import AdminHeader from "@/components/AdminHeader";
import StatCard from "@/components/StatCard";
import AnimatedSection from "@/components/AnimatedSection";
import StatusBadge from "@/components/StatusBadge";
import { recentTransactions } from "@/lib/orders";
import Link from "next/link";

const stats = [
  {
    icon: "videocam",
    iconBg: "bg-primary-fixed text-primary",
    label: "Total Revenue",
    value: "$128,430.00",
    trend: "+12.5%",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "trending_up",
    iconBg: "bg-green-50 text-green-700",
    label: "Active Users",
    value: "42,892",
    trend: "+8.2%",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "shopping_cart",
    iconBg: "bg-amber-50 text-amber-700",
    label: "Conversion Rate",
    value: "3.42%",
    trend: "-2.1%",
    trendColor: "bg-red-50 text-red-600",
  },
  {
    icon: "star",
    iconBg: "bg-purple-50 text-purple-700",
    label: "Avg. Order Value",
    value: "$842.00",
    trend: "New",
    trendColor: "bg-blue-50 text-blue-600",
  },
];

const activities = [
  {
    icon: "person_add",
    iconBg: "bg-primary-fixed text-primary",
    title: "New Affiliate Joined",
    desc: "Marcus Holloway joined the curation team.",
    time: "2 minutes ago",
  },
  {
    icon: "inventory_2",
    iconBg: "bg-amber-50 text-amber-700",
    title: "Inventory Alert",
    desc: "Sony A7R V is running low on stock (2 remaining).",
    time: "45 minutes ago",
  },
  {
    icon: "auto_awesome",
    iconBg: "bg-purple-50 text-purple-700",
    title: "Editorial Published",
    desc: '"The Minimalist Workspace" guide is now live.',
    time: "3 hours ago",
  },
];

export default function AdminDashboardPage() {
  const barHeights = [30, 40, 50, 55, 60, 75, 65];
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL"];

  return (
    <>
      <AdminHeader title="Dashboard Overview" />

      <main className="p-6 lg:p-10 flex-1 overflow-x-hidden">
        {/* Stat Cards */}
        <AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, i) => (
              <StatCard key={i} {...stat} />
            ))}
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
          {/* Revenue Chart */}
          <AnimatedSection delay={0.1} className="xl:col-span-2">
            <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow h-full">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Revenue Performance</h3>
                  <p className="text-sm text-on-surface-variant">Monthly earnings overview across all categories</p>
                </div>
                <div className="flex bg-surface-container-high rounded-full p-1">
                  <button className="px-4 py-1.5 rounded-full text-xs font-bold text-on-surface-variant">Weekly</button>
                  <button className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-bold">Monthly</button>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="relative h-64">
                <div className="absolute inset-0 flex items-end justify-between gap-4 px-4">
                  {barHeights.map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div className="relative w-full flex justify-center">
                        {i === 5 && (
                          <span className="absolute -top-8 bg-on-surface text-surface text-[10px] font-bold px-2 py-1 rounded">
                            Peak
                          </span>
                        )}
                        <div
                          className={`w-full max-w-[48px] rounded-xl transition-all duration-500 ${
                            i === 5 ? "bg-primary" : "bg-primary/15"
                          }`}
                          style={{ height: `${h * 3}px` }}
                        ></div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        {months[i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Activity Feed */}
          <AnimatedSection delay={0.2} className="xl:col-span-1">
            <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow h-full">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold tracking-tight">Recent Activity</h3>
                <button className="text-primary text-xs font-bold uppercase tracking-widest cursor-pointer">View All</button>
              </div>
              <div className="space-y-6">
                {activities.map((act, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${act.iconBg}`}>
                      <span className="material-symbols-outlined !text-lg">{act.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{act.title}</h4>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{act.desc}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">{act.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Recent Transactions */}
          <AnimatedSection delay={0.3} className="xl:col-span-2">
            <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow">
              <h3 className="text-xl font-bold tracking-tight mb-8">Recent Transactions</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="text-left">
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Item</th>
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Category</th>
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Date</th>
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Amount</th>
                      <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTransactions.map((tx, i) => (
                      <tr key={i} className="group hover:bg-surface-container-low transition-colors">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center">
                              <span className="material-symbols-outlined text-slate-500 !text-lg">{tx.icon}</span>
                            </div>
                            <span className="font-bold text-sm">{tx.item}</span>
                          </div>
                        </td>
                        <td className="py-4 text-sm text-on-surface-variant">{tx.category}</td>
                        <td className="py-4 text-sm text-on-surface-variant">{tx.date}</td>
                        <td className="py-4 text-sm font-bold">{tx.amount}</td>
                        <td className="py-4"><StatusBadge status={tx.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* System Health */}
          <AnimatedSection delay={0.4} className="xl:col-span-1">
            <div className="bg-gradient-to-br from-primary to-primary-container rounded-3xl p-8 text-white h-full flex flex-col justify-between">
              <h3 className="text-xl font-bold tracking-tight mb-8">System Health</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/70 text-xs uppercase tracking-widest font-bold">Server Load</span>
                    <span className="font-bold">24%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-2 bg-white rounded-full w-1/4 transition-all"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/70 text-xs uppercase tracking-widest font-bold">Database</span>
                    <span className="font-bold">89%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full">
                    <div className="h-2 bg-white rounded-full w-[89%] transition-all"></div>
                  </div>
                </div>
              </div>
              <button className="mt-8 w-full py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-bold hover:bg-white/20 transition-colors cursor-pointer uppercase tracking-widest">
                Download Log Report
              </button>
            </div>
          </AnimatedSection>
        </div>
      </main>
    </>
  );
}
