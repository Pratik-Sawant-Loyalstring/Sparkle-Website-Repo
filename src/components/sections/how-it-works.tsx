"use client";

import { motion } from "framer-motion";
import { Tag, Scan, LineChart, FileCheck, ShieldAlert } from "lucide-react";

export function HowItWorks() {
  const steps = [
    { title: "Tag Jewellery", desc: "Attach discrete RFID tags to all inventory items.", icon: <Tag /> },
    { title: "Scan Inventory", desc: "Use RFID readers to scan hundreds of items instantly.", icon: <Scan /> },
    { title: "Track in Real-Time", desc: "Data syncs immediately to the cloud dashboard.", icon: <LineChart /> },
    { title: "Generate Reports", desc: "Automatic audit and discrepancy reports are generated.", icon: <FileCheck /> },
    { title: "Manage Operations", desc: "Take action on missing items or restock alerts.", icon: <ShieldAlert /> },
  ];

  return (
    <section className="py-32 relative bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              How It <span className="text-primary">Works</span>
            </h2>
            <p className="text-lg text-muted-foreground font-sans">
              A seamless integration process that revolutionizes how you track and manage your jewellery stock.
            </p>
          </motion.div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Animated Line connecting steps */}
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-border hidden md:block -translate-y-1/2" />
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-primary to-secondary hidden md:block -translate-y-1/2 shadow-[0_0_10px_rgba(212,166,79,1)]" 
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="flex flex-col items-center text-center relative group"
              >
                <div className="w-20 h-20 rounded-full bg-card border-2 border-border flex items-center justify-center mb-6 group-hover:border-primary transition-colors shadow-xl relative z-10">
                  <div className="text-primary group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  
                  {/* Glowing pulse effect */}
                  <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping opacity-0 group-hover:opacity-100" />
                </div>
                
                <h3 className="font-heading font-bold text-foreground mb-2 text-lg">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
