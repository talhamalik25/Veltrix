"use client";

import Image from "next/image";
import AdminHeader from "@/components/AdminHeader";
import StatCard from "@/components/StatCard";
import AnimatedSection from "@/components/AnimatedSection";
import StatusBadge from "@/components/StatusBadge";
import { adminProducts } from "@/lib/users";

const stats = [
  {
    icon: "inventory_2",
    iconBg: "bg-primary-fixed text-primary",
    label: "Total SKU",
    value: "1,284",
    trend: "+24",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "warning",
    iconBg: "bg-red-50 text-red-600",
    label: "Low Stock",
    value: "18",
    trend: "Alert",
    trendColor: "bg-red-50 text-red-600",
  },
  {
    icon: "check_circle",
    iconBg: "bg-green-50 text-green-700",
    label: "In Stock",
    value: "94.2%",
    trend: "+1.4%",
    trendColor: "bg-green-50 text-green-700",
  },
  {
    icon: "sell",
    iconBg: "bg-purple-50 text-purple-700",
    label: "Active Promos",
    value: "7",
    trend: "2 New",
    trendColor: "bg-blue-50 text-blue-600",
  },
];

export default function ProductManagementPage() {
  return (
    <>
      <AdminHeader title="Product Management">
        <button className="px-5 py-2 btn-primary text-sm cursor-pointer">+ Add Product</button>
      </AdminHeader>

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
              <h3 className="text-xl font-bold tracking-tight">Inventory Catalog</h3>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 !text-sm">search</span>
                <input className="bg-surface-container-high border-none rounded-lg pl-9 pr-4 py-2 text-sm w-56 focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Search products..." />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="text-left">
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Product</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">SKU</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Category</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Status</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Price</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4">Stock</th>
                    <th className="text-xs uppercase tracking-widest text-slate-400 font-bold pb-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {adminProducts.map((product, i) => (
                    <tr key={i} className="group hover:bg-surface-container-low transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-surface-container-low relative flex-shrink-0">
                            <Image src={product.image} alt={product.name} fill className="object-cover" sizes="48px" />
                          </div>
                          <span className="font-bold text-sm">{product.name}</span>
                        </div>
                      </td>
                      <td className="py-4 text-xs font-mono text-on-surface-variant">{product.sku}</td>
                      <td className="py-4 text-sm text-on-surface-variant">{product.category}</td>
                      <td className="py-4"><StatusBadge status={product.status} /></td>
                      <td className="py-4 text-sm font-bold">{product.price}</td>
                      <td className="py-4">
                        <span className={`text-sm font-medium ${product.stockLevel === "low" ? "text-red-600" : "text-on-surface-variant"}`}>
                          {product.stock}
                          {product.stockLevel === "low" && (
                            <span className="material-symbols-outlined !text-sm text-red-500 ml-1">error</span>
                          )}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex justify-end gap-1">
                          <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors cursor-pointer">
                            <span className="material-symbols-outlined !text-lg text-slate-400">edit</span>
                          </button>
                          <button className="p-2 hover:bg-red-50 rounded-lg transition-colors cursor-pointer">
                            <span className="material-symbols-outlined !text-lg text-slate-400 hover:text-red-500">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-outline-variant/10">
              <p className="text-xs text-on-surface-variant font-medium">Showing 1-4 of 1,284 products</p>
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
      </main>
    </>
  );
}
