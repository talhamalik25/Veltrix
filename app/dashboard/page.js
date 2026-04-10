"use client";

import AnimatedSection from "@/components/AnimatedSection";
import StatusBadge from "@/components/StatusBadge";
import { userOrders } from "@/lib/orders";
import { motion } from "framer-motion";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-50 glass-nav border-b border-slate-200/20 h-20 flex justify-between items-center px-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Dashboard Overview</h2>
        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 !text-lg">search</span>
            <input className="bg-surface-container-high border-none rounded-full py-2 pl-10 pr-4 text-sm w-56 focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Search orders..." />
          </div>
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full relative">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <Link href="/cart" className="p-2 text-slate-600 hover:bg-slate-100 rounded-full">
            <span className="material-symbols-outlined">shopping_bag</span>
          </Link>
        </div>
      </header>

      <main className="p-6 lg:p-10 flex-1">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Profile Card */}
          <AnimatedSection className="xl:col-span-1">
            <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow h-full">
              <div className="text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-primary-fixed flex items-center justify-center text-primary text-2xl font-bold mx-auto mb-4 ring-4 ring-primary/10">
                  AC
                </div>
                <h2 className="text-2xl font-bold tracking-tight">Alex Curator</h2>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-secondary bg-secondary-container px-3 py-1 rounded-full mt-2">
                  Premium Member
                </span>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-slate-400 !text-lg">mail</span>
                  <span className="text-slate-600">alex@curatorial.co</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-slate-400 !text-lg">location_on</span>
                  <span className="text-slate-600">San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-slate-400 !text-lg">calendar_month</span>
                  <span className="text-slate-600">Member since Oct 2023</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-100">
                <div className="text-center">
                  <p className="text-2xl font-extrabold text-primary">12</p>
                  <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mt-1">Total Orders</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-extrabold text-secondary">2,450</p>
                  <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mt-1">Reward Pts</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Orders + Addresses */}
          <div className="xl:col-span-2 space-y-8">
            {/* Recent Orders */}
            <AnimatedSection delay={0.1}>
              <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold tracking-tight">Recent Orders</h3>
                  <button className="text-primary text-sm font-bold hover:underline cursor-pointer">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr className="text-left">
                        <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Order ID</th>
                        <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Date</th>
                        <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Status</th>
                        <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Items</th>
                        <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userOrders.map((order) => (
                        <tr key={order.id} className="group hover:bg-surface-container-low transition-colors">
                          <td className="py-4 font-bold text-sm">{order.id}</td>
                          <td className="py-4 text-sm text-on-surface-variant">{order.date}</td>
                          <td className="py-4"><StatusBadge status={order.status} /></td>
                          <td className="py-4 text-sm text-on-surface-variant max-w-[200px] truncate">{order.items}</td>
                          <td className="py-4 text-sm font-bold text-right">{order.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>

            {/* Saved Addresses */}
            <AnimatedSection delay={0.2}>
              <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold tracking-tight">Saved Addresses</h3>
                  <button className="text-primary text-sm font-bold hover:underline cursor-pointer">
                    + Add New
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-surface-container-low rounded-2xl p-6 ring-2 ring-primary/20 relative">
                    <span className="absolute top-4 right-4 text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Default
                    </span>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Home</p>
                    <p className="font-semibold text-sm">Alex Curator</p>
                    <p className="text-sm text-on-surface-variant leading-relaxed mt-1">
                      428 Lombard St, Apt 12B<br />San Francisco, CA 94133
                    </p>
                  </div>
                  <div className="bg-surface-container-low rounded-2xl p-6 hover:ring-2 hover:ring-outline-variant/20 transition-all cursor-pointer">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Studio</p>
                    <p className="font-semibold text-sm">Alex Curator</p>
                    <p className="text-sm text-on-surface-variant leading-relaxed mt-1">
                      1200 Market St, Suite 500<br />San Francisco, CA 94102
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </main>
    </>
  );
}
