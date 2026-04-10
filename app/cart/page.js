"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import QuantitySelector from "@/components/QuantitySelector";
import AnimatedSection from "@/components/AnimatedSection";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, subtotal, tax, total } = useCart();

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
        <AnimatedSection>
          <div className="mb-12">
            <h1 className="text-4xl md:text-[3.5rem] font-extrabold tracking-tighter leading-none mb-4 text-on-surface">
              Your Cart
            </h1>
            <p className="text-on-surface-variant font-medium text-sm uppercase tracking-[0.05em]">
              {items.length} {items.length === 1 ? "Item" : "Items"} in your selection
            </p>
          </div>
        </AnimatedSection>

        {items.length === 0 ? (
          <AnimatedSection className="text-center py-24">
            <span className="material-symbols-outlined !text-6xl text-slate-300 mb-6">shopping_bag</span>
            <h2 className="text-2xl font-bold text-slate-400 mb-4">Your cart is empty</h2>
            <p className="text-slate-500 mb-8">Discover our curated collection of premium tech.</p>
            <Link href="/shop" className="btn-primary px-8 py-4 inline-block">
              Start Shopping
            </Link>
          </AnimatedSection>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-6">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="bg-surface-container-lowest rounded-xl p-6 flex flex-col sm:flex-row gap-6 lg:gap-8 editorial-shadow"
                  >
                    <div className="w-full sm:w-48 h-48 bg-surface-container-low rounded-lg overflow-hidden shrink-0 relative">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg lg:text-[1.375rem] font-bold text-on-surface tracking-tight mb-1">
                            {item.name}
                          </h3>
                          <div className="flex gap-2 mb-4 flex-wrap">
                            {item.tags?.map((tag) => (
                              <span
                                key={tag}
                                className="bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-md text-[0.75rem] font-medium uppercase tracking-wider"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <span className="text-lg lg:text-xl font-bold text-on-surface">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <QuantitySelector
                          quantity={item.quantity}
                          onChange={(q) => updateQuantity(item.id, q)}
                        />
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-error font-medium flex items-center gap-1 hover:opacity-80 cursor-pointer"
                        >
                          <span className="material-symbols-outlined !text-lg">delete</span>
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-xl p-8 sticky top-24 editorial-shadow border border-outline-variant/10">
                <h2 className="text-[1.375rem] font-bold text-on-surface tracking-tight mb-8">
                  Order Summary
                </h2>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Subtotal</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Shipping</span>
                    <span className="font-medium text-secondary">Free</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Estimated Tax</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/20 flex justify-between text-xl font-bold text-on-surface">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <Link
                    href="/checkout"
                    className="block w-full py-4 btn-primary text-center"
                  >
                    Proceed to Checkout
                  </Link>
                  <Link
                    href="/shop"
                    className="block w-full py-4 bg-surface-container-highest text-on-surface font-bold rounded-full hover:bg-surface-container-high transition-colors text-center"
                  >
                    Continue Shopping
                  </Link>
                </div>
                <div className="mt-8 flex items-center gap-3 p-4 bg-surface-container-low rounded-xl">
                  <span className="material-symbols-outlined text-primary">local_shipping</span>
                  <p className="text-sm text-on-surface-variant font-medium">
                    Free express shipping on all orders over $1,000
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
