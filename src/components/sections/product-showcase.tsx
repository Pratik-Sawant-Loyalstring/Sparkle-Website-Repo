"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import React from "react";

const products = [
  { name: "Smart RFID Tags", category: "Hardware", desc: "Ultra-thin, tamper-proof tags designed specifically for jewellery." },
  { name: "Long-Range Scanners", category: "Hardware", desc: "Handheld and fixed readers capable of scanning 500+ items per second." },
  { name: "Jewellery ERP Suite", category: "Software", desc: "Comprehensive enterprise resource planning with real-time sync." },
  { name: "Mobile Inventory App", category: "App", desc: "iOS & Android apps for staff to audit stock on the go." },
];

function ProductCard({ product, idx }: { product: any; idx: number }) {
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
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-[400px] rounded-3xl bg-card border border-border overflow-hidden cursor-pointer group"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10" />
        
        {/* Placeholder for Product Image */}
        <div className="absolute inset-0 bg-secondary/10 group-hover:bg-secondary/20 transition-colors duration-500 flex items-center justify-center overflow-hidden">
          {/* Abstract product shape */}
          <motion.div
            style={{ translateZ: 50 }}
            className="w-32 h-32 rounded-2xl bg-gradient-to-br from-accent-gold to-soft-gold opacity-50 blur-2xl group-hover:opacity-80 transition-opacity duration-500"
          />
          <div className="absolute w-48 h-48 border border-primary/20 rounded-full group-hover:scale-110 transition-transform duration-700" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
          <motion.div style={{ translateZ: 40 }}>
            <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">
              {product.category}
            </span>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
              {product.desc}
            </p>
            <div className="flex items-center text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
              View Product <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>
      </motion.div>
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
          {products.map((product, idx) => (
            <ProductCard key={idx} product={product} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
