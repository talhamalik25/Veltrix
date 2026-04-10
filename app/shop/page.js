"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import AnimatedSection from "@/components/AnimatedSection";
import { products, categories } from "@/lib/products";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("Workstations");
  const displayProducts = products.slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="md:h-[calc(100vh-5rem)] w-full md:w-72 bg-white md:sticky md:top-20 border-b md:border-b-0 md:border-r border-slate-200/60 overflow-y-auto no-scrollbar flex flex-col p-6 gap-8">
          <div>
            <h3 className="text-xs uppercase tracking-[0.1em] font-bold text-slate-400 mb-6">
              Categories
            </h3>
            <div className="flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl font-medium text-sm transition-all cursor-pointer ${
                    activeCategory === cat.name
                      ? "bg-blue-50 text-blue-700 shadow-[0px_10px_20px_rgba(0,74,198,0.03)]"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-xs ${activeCategory === cat.name ? "bg-white px-2 py-0.5 rounded-full shadow-sm" : "text-slate-400"}`}>
                    {String(cat.count).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.1em] font-bold text-slate-400 mb-6">
              Price Range
            </h3>
            <div className="px-2">
              <div className="h-1 w-full bg-slate-200 rounded-full relative">
                <div className="absolute h-1 bg-primary w-2/3 left-0 rounded-full"></div>
                <div className="absolute w-4 h-4 bg-white border-2 border-primary rounded-full -top-1.5 left-0 shadow-sm"></div>
                <div className="absolute w-4 h-4 bg-white border-2 border-primary rounded-full -top-1.5 left-2/3 shadow-sm"></div>
              </div>
              <div className="flex justify-between mt-4 text-sm font-medium text-slate-600">
                <span>$0</span>
                <span>$2,500</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.1em] font-bold text-slate-400 mb-6">
              Connectivity
            </h3>
            <div className="flex flex-wrap gap-2">
              {["USB-C", "Wireless", "Thunderbolt", "Bluetooth 5.3"].map((conn, i) => (
                <button
                  key={conn}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    i === 1
                      ? "bg-primary text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {conn}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto">
            <div className="bg-surface-container-low p-5 rounded-2xl">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                Curator&apos;s Tip
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Wireless peripherals now match wired latency standards for 99% of workflows.
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex-1 p-6 md:p-12 bg-[#F8FAFC]">
          <AnimatedSection>
            <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <nav className="flex gap-2 text-xs font-medium text-slate-400 uppercase tracking-widest mb-4">
                  <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                  <span>/</span>
                  <span className="text-primary">Collections</span>
                </nav>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-slate-900">
                  Modern Workstations
                </h1>
                <p className="mt-4 text-base lg:text-lg text-slate-500 max-w-2xl leading-relaxed">
                  Precision-engineered tools for the modern creative professional.
                  Selected for aesthetic harmony and peak performance.
                </p>
              </div>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:shadow-md transition-all cursor-pointer">
                <span className="material-symbols-outlined !text-sm">tune</span>
                Sort By
              </button>
            </header>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}

            {/* Editorial Feature */}
            <AnimatedSection
              delay={0.4}
              className="col-span-1 md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-8 lg:p-12 relative overflow-hidden flex items-center"
            >
              <div className="relative z-10 max-w-md">
                <span className="text-secondary-container text-xs font-bold uppercase tracking-widest mb-4 block">
                  Editorial Feature
                </span>
                <h2 className="text-2xl lg:text-4xl font-bold text-white tracking-tight mb-6 leading-tight">
                  Designing for Focus: The Minimalist Guide
                </h2>
                <p className="text-slate-300 mb-8 leading-relaxed text-sm lg:text-base">
                  Learn how to curate your physical workspace to maximize cognitive
                  bandwidth and creative flow.
                </p>
                <button className="px-8 py-3 bg-white text-slate-900 rounded-full font-bold text-sm hover:bg-slate-100 transition-colors cursor-pointer">
                  Read Article
                </button>
              </div>
              <div className="absolute right-0 top-0 h-full w-1/2 hidden lg:block opacity-40">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRK5MUCYkclnJ_j9LdjZ62Ad84wF6ivjiQOE9quAL12bLLSggZdh8WzVvOGRgAuoGn56Ypa8w09B60WRgkLfoDw4zWBpFsLEV_FyisSkKbgmpwLvC3amXa9Q2WwYU_S06kGMZXuI5EfCSvfzyF65C4Yb5pqebz7x_qcwR2jHvjfF5G5jcInzcAG43vVN1_PSCQzubgk6CneTFNwy8c4tUK46ac0g4EOS4GzttGBXF6-nGKxkihk175UTTZiXuVr-PPnN-IT5I9mcTq"
                  alt="Editorial"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
