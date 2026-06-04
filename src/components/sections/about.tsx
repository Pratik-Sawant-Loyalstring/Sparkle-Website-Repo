"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Server, BarChart3, Fingerprint } from "lucide-react";

export function About() {
  const points = [
    { icon: <Fingerprint />, title: "RFID Inventory Automation", text: "Scan hundreds of jewellery items in seconds with 99.9% accuracy." },
    { icon: <BarChart3 />, title: "Real-Time Tracking & Analytics", text: "Monitor stock, sales, and employee performance on a live dashboard." },
    { icon: <Server />, title: "Smart ERP Workflows", text: "Seamless billing integration and multi-store control from anywhere." },
  ];

  return (
    <section id="about" className="py-32 relative bg-background">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Animated ERP Mockup */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative h-[600px] w-full rounded-3xl border border-border bg-card shadow-2xl overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
          
          {/* Glass header */}
          <div className="h-16 border-b border-border/50 bg-glass backdrop-blur-md flex items-center px-6 gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/80" />
              <div className="w-3 h-3 rounded-full bg-secondary/80" />
              <div className="w-3 h-3 rounded-full bg-primary/80" />
            </div>
            <div className="h-6 w-48 bg-foreground/5 rounded-md ml-4" />
          </div>

          {/* Dashboard Content Mockup */}
          <div className="p-8 grid gap-6">
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 rounded-xl bg-glass border border-border/50 p-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 mb-2" />
                  <div className="h-4 w-16 bg-foreground/10 rounded mb-1" />
                  <div className="h-6 w-24 bg-foreground/20 rounded" />
                </div>
              ))}
            </div>
            <div className="h-48 rounded-xl bg-glass border border-border/50 p-4 relative overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/20 to-transparent" />
              <svg viewBox="0 0 100 50" className="absolute bottom-0 w-full h-full preserve-3d opacity-50">
                <path d="M0,50 L0,40 C20,30 40,50 60,20 C80,-10 100,30 100,30 L100,50 Z" fill="currentColor" className="text-primary" />
              </svg>
            </div>
          </div>
          
          {/* Scanning Overlay Effect */}
          <motion.div
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-[2px] bg-primary shadow-[0_0_15px_rgba(212,166,79,1)] z-10 opacity-50 group-hover:opacity-100 transition-opacity"
          />
        </motion.div>

        {/* Right: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Total Control.<br />
            <span className="text-primary">Zero Loss.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed font-sans">
            SPARKLE RFID ERP brings enterprise-level automation to jewellery businesses. 
            Replace tedious manual stock counting with lightning-fast RFID scanning, 
            preventing inventory loss and streamlining your entire operation.
          </p>

          <div className="space-y-8">
            {points.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="flex gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                  <div className="text-primary group-hover:text-primary-foreground transition-colors">
                    {point.icon}
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">{point.title}</h3>
                  <p className="text-muted-foreground text-sm">{point.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
