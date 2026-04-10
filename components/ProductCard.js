"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 8 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const badgeStyles = {
    new: "bg-secondary-container text-on-secondary-container",
    limited: "bg-tertiary text-white",
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.2s ease-out",
      }}
      className="bg-white rounded-[2rem] p-6 editorial-shadow group hover:editorial-shadow-hover transition-all duration-300"
    >
      <Link href={`/product/${product.id}`}>
        <div className="aspect-square rounded-2xl overflow-hidden mb-6 relative bg-surface-container-low">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {product.badge && (
            <span
              className={`absolute top-4 left-4 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${
                badgeStyles[product.badgeType] || badgeStyles.new
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="flex justify-between items-start mb-2">
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-slate-900 tracking-tight hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <span className="text-lg font-bold text-primary">${product.price}</span>
      </div>

      <p className="text-slate-500 text-sm mb-6 leading-relaxed line-clamp-2">
        {product.subtitle}
      </p>

      {product.tags && product.tags.length > 0 && (
        <div className="flex gap-2 mb-6 flex-wrap">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-surface-container-low text-[10px] font-bold text-slate-500 uppercase tracking-widest rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <button
        onClick={() => addToCart(product)}
        className="w-full py-3.5 btn-primary text-sm cursor-pointer"
      >
        Add to Workspace
      </button>
    </motion.div>
  );
}
