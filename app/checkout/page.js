"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import AnimatedSection from "@/components/AnimatedSection";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function CheckoutPage() {
  const { items, subtotal, tax, total } = useCart();

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-8 space-y-10">
            <AnimatedSection>
              <header>
                <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-on-surface mb-2">
                  Checkout
                </h1>
                <p className="text-on-surface-variant font-medium">
                  Complete your order to join the elite digital experience.
                </p>
              </header>
            </AnimatedSection>

            {/* Progress */}
            <AnimatedSection delay={0.1}>
              <div className="flex items-center gap-4 mb-8 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">1</span>
                  <span className="text-sm font-semibold">Shipping</span>
                </div>
                <div className="h-px w-8 lg:w-12 bg-outline-variant/30"></div>
                <div className="flex items-center gap-2 opacity-50">
                  <span className="w-8 h-8 rounded-full border-2 border-outline-variant flex items-center justify-center text-sm font-bold">2</span>
                  <span className="text-sm font-medium">Payment</span>
                </div>
                <div className="h-px w-8 lg:w-12 bg-outline-variant/30"></div>
                <div className="flex items-center gap-2 opacity-50">
                  <span className="w-8 h-8 rounded-full border-2 border-outline-variant flex items-center justify-center text-sm font-bold">3</span>
                  <span className="text-sm font-medium">Review</span>
                </div>
              </div>
            </AnimatedSection>

            {/* Shipping Form */}
            <AnimatedSection delay={0.2}>
              <section className="bg-surface-container-lowest rounded-xl p-6 lg:p-8 editorial-shadow">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-bold tracking-tight">Shipping Information</h2>
                  <span className="text-[0.7rem] uppercase tracking-widest text-secondary font-bold px-2 py-1 bg-secondary-container rounded-md">
                    Step 01
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[0.75rem] uppercase tracking-[0.05em] font-semibold text-on-surface-variant">First Name</label>
                    <input className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm transition-all outline-none" placeholder="Enter first name" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[0.75rem] uppercase tracking-[0.05em] font-semibold text-on-surface-variant">Last Name</label>
                    <input className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm transition-all outline-none" placeholder="Enter last name" />
                  </div>
                  <div className="md:col-span-2 flex flex-col gap-2">
                    <label className="text-[0.75rem] uppercase tracking-[0.05em] font-semibold text-on-surface-variant">Street Address</label>
                    <input className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm transition-all outline-none" placeholder="123 Tech Avenue" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[0.75rem] uppercase tracking-[0.05em] font-semibold text-on-surface-variant">City</label>
                    <input className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm transition-all outline-none" placeholder="San Francisco" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-[0.75rem] uppercase tracking-[0.05em] font-semibold text-on-surface-variant">State</label>
                      <input className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm transition-all outline-none" placeholder="CA" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[0.75rem] uppercase tracking-[0.05em] font-semibold text-on-surface-variant">Zip</label>
                      <input className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm transition-all outline-none" placeholder="94103" />
                    </div>
                  </div>
                </div>
              </section>
            </AnimatedSection>

            {/* Delivery Method */}
            <AnimatedSection delay={0.3}>
              <section className="bg-surface-container-lowest rounded-xl p-6 lg:p-8 editorial-shadow">
                <h2 className="text-xl font-bold tracking-tight mb-6">Delivery Method</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="relative flex p-4 rounded-xl ring-2 ring-primary bg-primary-fixed/20 cursor-pointer">
                    <input defaultChecked name="delivery" type="radio" className="sr-only" />
                    <div className="flex flex-col">
                      <span className="font-bold text-on-surface">Standard Delivery</span>
                      <span className="text-sm text-on-surface-variant">3-5 business days</span>
                    </div>
                    <span className="ml-auto font-bold text-primary">Free</span>
                  </label>
                  <label className="relative flex p-4 rounded-xl ring-1 ring-outline-variant/20 hover:bg-surface-container-low transition-colors cursor-pointer">
                    <input name="delivery" type="radio" className="sr-only" />
                    <div className="flex flex-col">
                      <span className="font-bold text-on-surface">Express Courier</span>
                      <span className="text-sm text-on-surface-variant">1-2 business days</span>
                    </div>
                    <span className="ml-auto font-bold text-on-surface">$25.00</span>
                  </label>
                </div>
              </section>
            </AnimatedSection>

            <div className="flex justify-between items-center pt-4">
              <Link href="/cart" className="text-primary font-bold hover:underline flex items-center gap-2">
                <span className="material-symbols-outlined">arrow_back</span>
                Return to Cart
              </Link>
              <button className="btn-primary px-10 py-4 cursor-pointer">
                Continue to Payment
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <AnimatedSection delay={0.2}>
              <div className="sticky top-24 bg-surface-container-low rounded-2xl p-6 lg:p-8">
                <h3 className="text-xl font-bold tracking-tight mb-6">Order Summary</h3>
                <div className="space-y-6 mb-8">
                  {items.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 bg-surface-container-lowest rounded-xl overflow-hidden flex-shrink-0 relative">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="font-bold text-sm block">{item.name}</span>
                        <span className="text-xs text-on-surface-variant">Qty: {item.quantity}</span>
                        <span className="text-sm font-bold text-primary mt-1">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 border-t border-outline-variant/20 pt-6 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant font-medium">Subtotal</span>
                    <span className="font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant font-medium">Shipping</span>
                    <span className="font-bold text-secondary">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant font-medium">Estimated Taxes</span>
                    <span className="font-bold">${tax.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[0.7rem] uppercase tracking-widest text-on-surface-variant font-bold block mb-1">Total Amount</span>
                    <span className="text-3xl font-extrabold tracking-tighter text-on-surface">${total.toFixed(2)}</span>
                  </div>
                  <span className="text-[0.65rem] text-on-surface-variant font-medium pb-1">USD</span>
                </div>
              </div>
            </AnimatedSection>

            <div className="p-4 flex justify-center items-center gap-6 opacity-40">
              <span className="material-symbols-outlined !text-4xl">lock</span>
              <span className="material-symbols-outlined !text-4xl">verified</span>
              <span className="material-symbols-outlined !text-4xl">credit_card</span>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
