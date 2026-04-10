"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen flex">
      {/* Left — Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-20 xl:px-28 py-12 bg-white relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-md w-full mx-auto lg:mx-0"
        >
          <Link href="/" className="text-lg font-bold text-on-surface mb-12 block tracking-tight">
            The Tech Editorial
          </Link>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4 text-on-surface">
            Create account.
          </h1>
          <p className="text-on-surface-variant text-lg mb-10 leading-relaxed">
            Join the editorial circle and discover curated tech experiences.
          </p>

          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[0.7rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant block mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="John"
                  className="w-full bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-xl px-5 py-4 text-sm outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[0.7rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant block mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Doe"
                  className="w-full bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-xl px-5 py-4 text-sm outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label className="text-[0.7rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant block mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                className="w-full bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-xl px-5 py-4 text-sm outline-none transition-all"
              />
            </div>
            <div>
              <label className="text-[0.7rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant block mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Min 8 characters"
                  className="w-full bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-xl px-5 py-4 text-sm pr-12 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined !text-xl">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>
            <div>
              <label className="text-[0.7rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant block mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Repeat password"
                className="w-full bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-xl px-5 py-4 text-sm outline-none transition-all"
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer select-none pt-2">
              <input
                type="checkbox"
                className="w-5 h-5 rounded border-outline-variant accent-primary mt-0.5"
              />
              <span className="text-sm text-on-surface-variant leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-primary font-semibold hover:underline">Terms of Service</a>{" "}
                and{" "}
                <a href="#" className="text-primary font-semibold hover:underline">Privacy Policy</a>
              </span>
            </label>

            <button className="w-full py-4 btn-primary text-lg cursor-pointer">
              Create Account
            </button>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 bg-outline-variant/20"></div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                Or sign up with
              </span>
              <div className="h-px flex-1 bg-outline-variant/20"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 px-6 py-3.5 bg-surface-container-low rounded-xl font-semibold text-sm hover:bg-surface-container-high transition-colors cursor-pointer">
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"></path>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"></path>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"></path>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"></path>
                </svg>
                Google
              </button>
              <button className="flex items-center justify-center gap-3 px-6 py-3.5 bg-surface-container-low rounded-xl font-semibold text-sm hover:bg-surface-container-high transition-colors cursor-pointer">
                <span className="text-lg font-bold">iOS</span>
                Apple
              </button>
            </div>
          </div>

          <p className="text-sm text-on-surface-variant mt-8">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Right — Brand Visual */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary to-primary-container relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-white/40"
              style={{
                width: "200%",
                top: `${10 + i * 12}%`,
                left: "-50%",
                transform: `rotate(${-15 + i * 2}deg)`,
              }}
            ></div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-10 max-w-md text-center"
        >
          <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur mx-auto flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-white !text-4xl">rocket_launch</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
            Start your creative journey today.
          </h2>
          <p className="text-white/70 text-base leading-relaxed">
            Join 12,000+ curators who are building the future of premium tech experiences.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
