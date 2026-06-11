"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import ecosystemData from "@/data/ecosystem.json";

const badgeStyles: Record<string, string> = {
  Hardware: "bg-primary/10 text-primary border border-primary/20",
  Software: "bg-secondary text-secondary-foreground border border-transparent",
  "iOS & Android": "bg-muted text-foreground border border-border",
};

function badgeClass(badge: string) {
  return badgeStyles[badge] ?? "bg-primary/10 text-primary border border-primary/20";
}

type EcosystemItem = (typeof ecosystemData)[number];

function getProductImage(product: EcosystemItem): string | undefined {
  return (product as { image?: string }).image;
}

function getProductFit(product: EcosystemItem): "cover" | "contain" {
  return (product as { fit?: "cover" | "contain" }).fit === "cover" ? "cover" : "contain";
}

function ProductCard({ product, idx }: { product: EcosystemItem; idx: number }) {
  const productImage = getProductImage(product);
  const productFit = getProductFit(product);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: idx * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <Link href={`/ecosystem/${product.slug}`} className="block">
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative h-[440px] rounded-3xl bg-card border border-border hover:border-primary/50 transition-colors duration-500 overflow-hidden cursor-pointer group flex flex-col"
        >
          {/* Top 70% — Visual */}
          <div className="relative basis-[70%] shrink-0 min-h-0 overflow-hidden flex items-center justify-center bg-gradient-to-br from-secondary/20 via-card to-card">
            {/* Soft brand glow behind the visual (kept subtle so it never hides the image) */}
            <div className="absolute w-44 h-44 rounded-full bg-gradient-to-br from-accent-gold to-soft-gold opacity-25 blur-3xl group-hover:opacity-40 transition-opacity duration-500" />
            {productImage ? (
              <Image
                src={productImage}
                alt={product.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className={
                  productFit === "cover"
                    ? "object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    : "object-contain p-6 drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
                }
              />
            ) : (
              <>
                {/* Abstract product shape */}
                <motion.div
                  style={{ translateZ: 40 }}
                  className="w-28 h-28 rounded-2xl bg-gradient-to-br from-accent-gold to-soft-gold opacity-50 blur-2xl group-hover:opacity-80 transition-opacity duration-500"
                />
                <div className="absolute w-44 h-44 border border-primary/20 rounded-full group-hover:scale-110 transition-transform duration-700" />
              </>
            )}
          </div>

          {/* Bottom 30% — Text & details */}
          <div className="relative basis-[30%] shrink-0 min-h-0 border-t border-border/50 bg-card px-6 py-4 flex flex-col justify-center gap-1.5">
            <span
              className={`inline-block self-start text-[10px] font-accent font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${badgeClass(
                product.badge
              )}`}
            >
              {product.badge}
            </span>
            <h3 className="text-lg font-heading font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
              {product.title}
            </h3>
            <p className="text-muted-foreground text-xs line-clamp-1">
              {product.tagline}
            </p>
            <div className="flex items-center text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
              View Product <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export function ProductShowcase() {
  return (
    <section id="products" className="py-32 relative bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Complete <span className="text-primary">Ecosystem</span>
            </h2>
            <p className="text-lg text-muted-foreground font-sans">
              From premium hardware to enterprise-grade software, we provide the complete end-to-end solution for your jewellery business.
            </p>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
          >
            View All Products <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ecosystemData.map((product, idx) => (
            <ProductCard key={product.slug} product={product} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
