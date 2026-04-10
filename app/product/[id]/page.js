"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { products, getProductById } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";

export default function ProductDetailPage({ params }) {
  const { id } = use(params);
  const product = getProductById(id) || products[0];
  const { addToCart } = useCart();
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Gallery */}
            <div className="lg:w-3/5 grid grid-cols-12 gap-4">
              <div className="col-span-12 h-[350px] md:h-[500px] rounded-xl overflow-hidden bg-surface-container-low relative">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {product.images.length > 1 && (
                <>
                  <div className="col-span-6 h-[200px] md:h-[250px] rounded-xl overflow-hidden bg-surface-container-low relative">
                    <Image
                      src={product.images[1] || product.images[0]}
                      alt="Detail 1"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="col-span-6 h-[200px] md:h-[250px] rounded-xl overflow-hidden bg-surface-container-low relative">
                    <Image
                      src={product.images[2] || product.images[0]}
                      alt="Detail 2"
                      fill
                      className="object-cover"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Product Info */}
            <div className="lg:w-2/5 flex flex-col">
              <div className="space-y-2 mb-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  {product.badge || "Premium Collection"}
                </span>
                <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tighter leading-tight text-on-surface">
                  {product.name}
                </h1>
                <p className="text-2xl font-light text-slate-500">
                  ${product.price.toFixed(2)}
                </p>
              </div>

              <div className="flex gap-2 mb-8 flex-wrap">
                {product.tags.map((tag) => (
                  <div
                    key={tag}
                    className="px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-semibold rounded-md uppercase tracking-wider"
                  >
                    {tag}
                  </div>
                ))}
              </div>

              <p className="text-slate-600 leading-relaxed mb-10">
                {product.description}
              </p>

              <div className="flex flex-col gap-4">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => addToCart(product)}
                  className="w-full py-5 btn-primary flex items-center justify-center gap-2 cursor-pointer"
                >
                  Add to Bag
                  <span className="material-symbols-outlined">shopping_cart</span>
                </motion.button>
                <button className="w-full py-5 bg-surface-container-low text-on-surface font-semibold rounded-full hover:bg-surface-container-high transition-all cursor-pointer">
                  Find a Store
                </button>
              </div>

              {/* Specs */}
              {Object.keys(product.specs).length > 0 && (
                <div className="mt-16 border-t border-slate-100 pt-10">
                  <h3 className="text-xs uppercase tracking-[0.1em] font-bold text-slate-400 mb-6">
                    Technical Specifications
                  </h3>
                  <div className="grid grid-cols-2 gap-y-8 gap-x-4">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">
                          {key}
                        </p>
                        <p className="text-sm font-semibold">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </AnimatedSection>

        {/* Related Products */}
        <section className="mt-24 lg:mt-32">
          <AnimatedSection>
            <div className="flex items-baseline justify-between mb-10">
              <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
                Complete the Ensemble
              </h2>
              <Link href="/shop" className="text-primary font-semibold text-sm hover:underline">
                Explore All Accessories
              </Link>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.1}>
                <Link href={`/product/${p.id}`} className="block group">
                  <div className="bg-surface-container-lowest rounded-xl p-6 editorial-shadow transition-transform hover:-translate-y-1">
                    <div className="h-48 rounded-lg overflow-hidden bg-surface-container-low mb-6 relative">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    </div>
                    <h4 className="font-bold tracking-tight">{p.name}</h4>
                    <p className="text-sm text-slate-500">{p.subtitle}</p>
                    <p className="text-primary font-bold pt-2">${p.price.toFixed(2)}</p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
