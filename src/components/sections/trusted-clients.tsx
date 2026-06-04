"use client";

import { motion } from "framer-motion";

export function TrustedClients() {
  const clients = [
    "Malabar Gold",
    "Kalyan Jewellers",
    "Tanishq",
    "Joyalukkas",
    "PC Jeweller",
    "Bhima",
    "Reliance Jewels",
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-secondary/5 border-y border-border/50">
      <div className="container mx-auto px-6 mb-8 text-center">
        <h2 className="text-sm font-semibold tracking-widest text-primary uppercase">
          Trusted by 500+ Leading Jewellery Brands
        </h2>
      </div>

      <div className="flex overflow-hidden relative w-full group">
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10" />
        
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 whitespace-nowrap px-8"
        >
          {/* Double array for seamless loop */}
          {[...clients, ...clients].map((client, idx) => (
            <div
              key={idx}
              className="text-2xl md:text-3xl font-heading font-bold text-foreground/20 hover:text-foreground/80 transition-colors duration-500 cursor-default flex items-center gap-4"
            >
              <span>{client}</span>
              <span className="w-2 h-2 rounded-full bg-primary/20" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
