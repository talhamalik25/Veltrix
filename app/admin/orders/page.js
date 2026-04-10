"use client";

import AdminHeader from "@/components/AdminHeader";
import StatCard from "@/components/StatCard";
import AnimatedSection from "@/components/AnimatedSection";
import StatusBadge from "@/components/StatusBadge";
import { orders } from "@/lib/orders";

const stats = [
  {
    icon: "payments",
    iconBg: "bg-primary-fixed text-primary",
    label: "Total Sales",
    value: "$48,290",
    trend: "+12.5%",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "local_shipping",
    iconBg: "bg-amber-50 text-amber-700",
    label: "Active Orders",
    value: "142",
    trend: "+8.3%",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "replay",
    iconBg: "bg-red-50 text-red-600",
    label: "Refund Rate",
    value: "2.4%",
    trend: "-0.8%",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "star",
    iconBg: "bg-purple-50 text-purple-700",
    label: "Avg. Order Value",
    value: "$340",
    trend: "+5.2%",
    trendColor: "bg-green-50 text-green-700",
  },
];

export default function OrderManagementPage() {
  return (
    <>
      <AdminHeader title="Order Management" />

      <main className="p-6 lg:p-10 flex-1">
        <AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, i) => (
              <StatCard key={i} {...stat} />
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <h3 className="text-xl font-bold tracking-tight">All Orders</h3>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-surface-container-high text-on-surface-variant rounded-lg text-xs font-bold cursor-pointer hover:bg-surface-container-highest transition-colors">
                  Filter
                </button>
                <button className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold cursor-pointer hover:opacity-90 transition-opacity">
                  Export CSV
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="text-left">
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Order ID</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Customer</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Product</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Date</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Status</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="group hover:bg-surface-container-low transition-colors cursor-pointer">
                      <td className="py-4 font-bold text-sm">{order.id}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${order.customer.color}`}>
                            {order.customer.initials}
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{order.customer.name}</p>
                            <p className="text-xs text-on-surface-variant">{order.customer.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-on-surface-variant">{order.product}</td>
                      <td className="py-4 text-sm text-on-surface-variant">{order.date}</td>
                      <td className="py-4"><StatusBadge status={order.status} /></td>
                      <td className="py-4 text-sm font-bold text-right">{order.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-outline-variant/10">
              <p className="text-xs text-on-surface-variant font-medium">Showing 1-4 of 48 orders</p>
              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors cursor-pointer">
                  <span className="material-symbols-outlined !text-sm">chevron_left</span>
                </button>
                <button className="w-9 h-9 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-sm">1</button>
                <button className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors cursor-pointer text-sm">2</button>
                <button className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors cursor-pointer text-sm">3</button>
                <button className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors cursor-pointer">
                  <span className="material-symbols-outlined !text-sm">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </main>
    </>
  );
}
