"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { products } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";

const heroProducts = products.slice(5, 9);
const featuredProduct = products.find((p) => p.id === "10");

export default function HomePage() {
  const { addToCart } = useCart();

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[870px] flex items-center overflow-hidden px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:col-span-6 z-10"
            >
              <span className="text-xs uppercase tracking-[0.1em] text-primary font-bold mb-4 block">
                Spring Collection 2024
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-on-surface leading-[0.95] mb-8">
                Precision <br />Engineering. <br />Minimalist Soul.
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant max-w-md leading-relaxed mb-10">
                Curating the intersection of high-performance hardware and
                avant-garde industrial design for the modern workspace.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  href="/shop"
                  className="btn-primary px-8 py-4 text-center inline-block"
                >
                  Shop the Collection
                </Link>
                <Link
                  href="/shop"
                  className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-full font-semibold hover:bg-surface-container-high transition-all inline-block text-center"
                >
                  View Lookbook
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6 relative h-[400px] lg:h-[600px] flex justify-center items-center"
            >
              <div className="absolute inset-0 bg-primary/5 rounded-[4rem] -rotate-3 scale-105"></div>
              <div className="relative rounded-3xl shadow-2xl overflow-hidden w-[90%] h-[80%] z-20">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuByagMAp0ynsbUUfdwDTCLw0lNWOyZJILyPmUQXd8rWz8Q-FxIg2SrOj-lXLcfV3gBlStCvWxKwZiC7LhuCwaXdvVc5PT7frkg9yf3x1_GfZ5waw9W47gQQqvW12jCRW15o2skYbbjlZRpCYXPfsk6ELMqSSPnfontyoqkjBLyJ_ePNwjdmIV0XY1yJBocOXqpaJxJBd44KEqxo_RdAwkeg7NN6UU-t8CpbnnFV7JDd-CaLWABhqWMitGVbTPWfZB1dL2IBl6NKioov"
                  alt="Premium Mechanical Keyboard"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Feature Bento Grid */}
        <section className="bg-surface-container-low py-24 px-6 lg:px-16">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                    The Curator&apos;s Choice
                  </h2>
                  <p className="text-on-surface-variant">
                    Exceptional performance, refined for daily use.
                  </p>
                </div>
                <Link
                  href="/shop"
                  className="text-primary font-bold border-b-2 border-primary/20 hover:border-primary transition-all pb-1 hidden md:block"
                >
                  Browse All
                </Link>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-1 md:grid-rows-2 gap-6 md:h-[800px]">
              {/* Primary Feature */}
              <AnimatedSection className="md:col-span-2 md:row-span-2 bg-surface-container-lowest rounded-3xl p-8 lg:p-10 flex flex-col justify-between editorial-shadow hover:editorial-shadow-hover transition-all">
                <div>
                  <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-md mb-6">
                    NEW ARRIVAL
                  </span>
                  <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                    Acoustic Precision X1
                  </h3>
                  <p className="text-on-surface-variant max-w-xs">
                    Studio-grade audio quality housed in aircraft-grade aluminum shells.
                  </p>
                </div>
                <div className="relative w-full h-60 lg:h-80 rounded-2xl overflow-hidden mt-8 lg:mt-12">
                  <Image
                    src={featuredProduct?.image || products[0].image}
                    alt="Premium Headphones"
                    fill
                    className="object-cover"
                  />
                </div>
              </AnimatedSection>

              {/* Secondary Feature */}
              <AnimatedSection
                delay={0.1}
                className="md:col-span-2 bg-surface-container-lowest rounded-3xl p-8 lg:p-10 flex flex-col sm:flex-row items-center gap-6 lg:gap-8 editorial-shadow hover:editorial-shadow-hover transition-all"
              >
                <div className="flex-1">
                  <h3 className="text-xl lg:text-2xl font-bold mb-2">Minimalist Optics</h3>
                  <p className="text-on-surface-variant text-sm mb-4">
                    Ultra-thin 4K monitors for seamless workflows.
                  </p>
                  <Link href="/shop" className="text-primary font-bold text-sm">
                    Explore Series →
                  </Link>
                </div>
                <div className="relative w-40 h-40 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC97va1Uo9UMpxUcaAi2ktIAi_4QZpsqq3DWfdUZWrR6zH3hRVXmpl4m1TcqwAvO8g3EEtL5VG0U9scxbgSfmzkFf62Kmwo2AisA_BHh4ZGxTUr31XlWylnEmZMQVBfDj7hGmD7Gsag8tvZHZbsaYKm_V75XUlwEx4hhMG63j8fczUjAYBn9qGePBljhTVV-YGCAyCpkLFeKcc2zlIRmvRiamrc9PA2VTGyo-kKNsKxjD8NSBF9HDq0_bCDRw4bRQD2v4wp6muEGsiA"
                    alt="Modern Monitor"
                    fill
                    className="object-cover"
                  />
                </div>
              </AnimatedSection>

              {/* Editorial */}
              <AnimatedSection
                delay={0.2}
                className="bg-tertiary-container text-white rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden"
              >
                <span className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase opacity-70">
                  Editorial
                </span>
                <h3 className="text-xl font-bold leading-tight relative z-10">
                  Why Analog <br />is the New Digital.
                </h3>
              </AnimatedSection>

              {/* Shipping */}
              <AnimatedSection
                delay={0.3}
                className="bg-surface-container-lowest rounded-3xl p-8 editorial-shadow flex flex-col justify-between"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <p className="text-lg font-bold leading-tight">
                  Next Day <br />Shipping as Standard.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Product Carousel */}
        <section className="py-24 px-6 lg:px-16 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-16">
                Essential Peripherals
              </h2>
            </AnimatedSection>
            <div className="flex gap-8 overflow-x-auto pb-12 no-scrollbar">
              {heroProducts.map((product, i) => (
                <AnimatedSection key={product.id} delay={i * 0.1}>
                  <div className="min-w-[280px] lg:min-w-[320px] group cursor-pointer">
                    <Link href={`/product/${product.id}`}>
                      <div className="bg-surface-container-low rounded-[2rem] aspect-[4/5] overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-105 relative">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="320px"
                        />
                      </div>
                      <h4 className="text-lg font-bold">{product.name}</h4>
                      <p className="text-on-surface-variant text-sm mb-2">
                        {product.subtitle}
                      </p>
                      <p className="text-primary font-bold">${product.price}</p>
                    </Link>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="px-6 lg:px-16 mb-24">
          <AnimatedSection>
            <div className="max-w-7xl mx-auto bg-surface-container rounded-[2rem] lg:rounded-[3rem] p-8 lg:p-16 xl:p-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              <div className="flex-1">
                <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tighter mb-6">
                  Join the Editorial Circle.
                </h2>
                <p className="text-base lg:text-lg text-on-surface-variant leading-relaxed mb-8">
                  Get exclusive early access to product drops and long-form essays
                  on the future of design and technology.
                </p>
                <div className="flex gap-2 max-w-md">
                  <input
                    className="flex-1 bg-surface-container-lowest border-none rounded-full px-6 lg:px-8 py-3 lg:py-4 focus:ring-2 focus:ring-primary outline-none text-sm"
                    placeholder="Your email address"
                    type="email"
                  />
                  <button className="bg-on-surface text-surface px-6 lg:px-8 py-3 lg:py-4 rounded-full font-bold hover:opacity-90 transition-all text-sm">
                    Subscribe
                  </button>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4 w-full">
                <div className="bg-surface-container-lowest rounded-2xl p-6 aspect-square flex flex-col justify-center items-center text-center">
                  <span className="text-3xl lg:text-4xl font-bold text-primary mb-2">12k+</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                    Active Curators
                  </span>
                </div>
                <div className="bg-surface-container-lowest rounded-2xl p-6 aspect-square flex flex-col justify-center items-center text-center">
                  <span className="text-3xl lg:text-4xl font-bold text-primary mb-2">500+</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                    Vetted Brands
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </section>
      </main>
      <Footer />
    </>
  );
}
