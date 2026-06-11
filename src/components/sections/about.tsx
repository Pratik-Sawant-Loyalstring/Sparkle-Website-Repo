"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Server, BarChart3, Fingerprint } from "lucide-react";

export function About() {
  const points = [
    { icon: <Fingerprint />, title: "RFID Inventory Automation", text: "Scan hundreds of jewellery items in seconds with 99.9% accuracy." },
    { icon: <BarChart3 />, title: "Real-Time Tracking & Analytics", text: "Monitor stock, sales, and employee performance on a live dashboard." },
    { icon: <Server />, title: "Smart ERP Workflows", text: "Seamless billing integration and multi-store control from anywhere." },
  ];

  return (
    <section id="about" className="py-32 relative bg-background">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: RFID Scanning Image (No rounded corners, full size) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative h-[550px] w-full border border-border bg-card shadow-2xl overflow-hidden group"
        >
          <Image
            src="/images/how-it-works/RFID Scanning Image.png"
            alt="Jeweller scanning gold jewellery trays with an RFID reader"
            fill
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Subtle scanning laser line effect overlay */}
          <motion.div
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-[2px] bg-primary shadow-[0_0_15px_rgba(212,166,79,1)] z-10 opacity-60"
          />
          {/* Soft dark vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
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
