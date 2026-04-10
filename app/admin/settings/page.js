"use client";

import AdminHeader from "@/components/AdminHeader";
import AnimatedSection from "@/components/AnimatedSection";

export default function AdminSettingsPage() {
  return (
    <>
      <AdminHeader title="Settings">
        <button className="px-5 py-2 btn-primary text-sm cursor-pointer">Save Changes</button>
      </AdminHeader>

      <main className="p-6 lg:p-10 flex-1">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="xl:col-span-2 space-y-8">
            {/* Store Identity */}
            <AnimatedSection>
              <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow">
                <h3 className="text-xl font-bold tracking-tight mb-8">Store Identity</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-surface-container-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-slate-400 !text-3xl">storefront</span>
                    </div>
                    <div>
                      <button className="px-4 py-2 bg-surface-container-high text-on-surface-variant rounded-lg text-xs font-bold cursor-pointer hover:bg-surface-container-highest transition-colors">
                        Upload Logo
                      </button>
                      <p className="text-xs text-on-surface-variant mt-2">SVG, PNG or JPG (max 2MB)</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[0.7rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">
                        Store Name
                      </label>
                      <input
                        defaultValue="TechCurator"
                        className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm outline-none transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[0.7rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">
                        Contact Email
                      </label>
                      <input
                        defaultValue="support@techcurator.co"
                        className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm outline-none transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[0.7rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">
                        Currency
                      </label>
                      <select className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm outline-none">
                        <option>USD ($)</option>
                        <option>EUR (€)</option>
                        <option>GBP (£)</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[0.7rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">
                        Timezone
                      </label>
                      <select className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary rounded-lg px-4 py-3 text-sm outline-none">
                        <option>PST (UTC-8)</option>
                        <option>EST (UTC-5)</option>
                        <option>CET (UTC+1)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Payment */}
            <AnimatedSection delay={0.1}>
              <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow">
                <h3 className="text-xl font-bold tracking-tight mb-8">Payment Integrations</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-5 bg-surface-container-low rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
                        <span className="text-purple-600 font-bold">S</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm">Stripe</p>
                        <p className="text-xs text-on-surface-variant">Connected · Live mode</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-secondary bg-secondary-container px-2 py-0.5 rounded-full">Active</span>
                      <button className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                        <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></span>
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-5 bg-surface-container-low rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                        <span className="text-blue-600 font-bold">P</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm">PayPal</p>
                        <p className="text-xs text-on-surface-variant">Not connected</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-surface-container-high text-on-surface-variant rounded-lg text-xs font-bold cursor-pointer hover:bg-primary hover:text-white transition-colors">
                      Setup
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Security */}
            <AnimatedSection delay={0.2}>
              <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow">
                <h3 className="text-xl font-bold tracking-tight mb-8">Security</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-5 bg-surface-container-low rounded-2xl">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-primary">security</span>
                      <div>
                        <p className="font-bold text-sm">Two-Factor Authentication</p>
                        <p className="text-xs text-on-surface-variant">Add a layer of security to your account</p>
                      </div>
                    </div>
                    <button className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                      <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-5 bg-surface-container-low rounded-2xl">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-slate-500">timer</span>
                      <div>
                        <p className="font-bold text-sm">Session Timeout</p>
                        <p className="text-xs text-on-surface-variant">Auto-logout after inactivity period</p>
                      </div>
                    </div>
                    <select className="bg-surface-container-high border-0 ring-1 ring-outline-variant/20 rounded-lg px-3 py-2 text-sm outline-none font-medium">
                      <option>30 min</option>
                      <option>1 hour</option>
                      <option>4 hours</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between p-5 bg-surface-container-low rounded-2xl">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-slate-500">lock_reset</span>
                      <div>
                        <p className="font-bold text-sm">Password Reset Policy</p>
                        <p className="text-xs text-on-surface-variant">Force password reset every 90 days</p>
                      </div>
                    </div>
                    <button className="w-12 h-6 bg-slate-300 rounded-full relative cursor-pointer">
                      <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></span>
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column */}
          <AnimatedSection delay={0.15} className="xl:col-span-1">
            <div className="space-y-8 sticky top-24">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden">
                <span className="absolute right-0 top-0 w-40 h-40 bg-primary/10 rounded-full -translate-x-10 -translate-y-10"></span>
                <h3 className="text-lg font-bold mb-3 relative z-10">Quick Guide</h3>
                <p className="text-white/60 text-sm leading-relaxed relative z-10 mb-6">
                  Configure your store settings to match your brand identity and preferences.
                  Changes are saved automatically.
                </p>
                <div className="space-y-3 relative z-10">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center">
                      <span className="material-symbols-outlined !text-xs text-secondary">check</span>
                    </span>
                    <span className="text-white/70">Store identity configured</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center">
                      <span className="material-symbols-outlined !text-xs text-secondary">check</span>
                    </span>
                    <span className="text-white/70">Stripe payment connected</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                      <span className="material-symbols-outlined !text-xs text-white/40">circle</span>
                    </span>
                    <span className="text-white/40">PayPal setup pending</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow">
                <h3 className="text-lg font-bold tracking-tight mb-4">Danger Zone</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  These actions are irreversible. Please proceed with caution.
                </p>
                <div className="space-y-3">
                  <button className="w-full py-3 bg-red-50 text-error font-bold rounded-xl text-sm hover:bg-red-100 transition-colors cursor-pointer">
                    Delete Store
                  </button>
                  <button className="w-full py-3 bg-surface-container-low text-on-surface-variant font-semibold rounded-xl text-sm hover:bg-surface-container-high transition-colors cursor-pointer">
                    Reset All Settings
                  </button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </main>
    </>
  );
}
