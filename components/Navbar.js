"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/shop", label: "Shop" },
    { href: "/shop", label: "New Arrivals" },
    { href: "/shop", label: "Collections" },
    { href: "/shop", label: "Editorial" },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 glass-nav border-b border-slate-200/20 shadow-sm">
        <div className="flex justify-between items-center px-6 lg:px-8 h-20 max-w-full">
          <div className="flex items-center gap-8 lg:gap-12">
            <Link href="/" className="text-2xl font-bold tracking-tighter text-slate-900">
              TechCurator
            </Link>
            <div className="hidden md:flex gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-slate-600 hover:text-blue-600 transition-colors py-2 font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
            <div className="relative hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 !text-[18px]">
                search
              </span>
              <input
                className="bg-surface-container-high border-none rounded-full pl-10 pr-4 py-2 w-64 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="Search curated tech..."
                type="text"
              />
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/cart"
                className="relative p-2 hover:opacity-80 transition-opacity"
              >
                <span className="material-symbols-outlined text-slate-700">shopping_bag</span>
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </Link>
              <Link
                href="/login"
                className="p-2 hover:opacity-80 transition-opacity"
              >
                <span className="material-symbols-outlined text-slate-700">person</span>
              </Link>
              <button
                className="md:hidden p-2"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                <span className="material-symbols-outlined text-slate-700">
                  {mobileOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-0 w-full bg-white/95 backdrop-blur-xl z-40 border-b border-slate-200 shadow-lg md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-slate-700 font-medium text-lg py-2 hover:text-primary transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
