"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

export function WhyChooseUs() {
  const comparisons = [
    { label: "Inventory Speed", traditional: 20, sparkle: 100 },
    { label: "Accuracy", traditional: 70, sparkle: 99.9 },
    { label: "Security & Loss Prevention", traditional: 30, sparkle: 100 },
    { label: "Real-Time Automation", traditional: 10, sparkle: 100 },
    { label: "Reporting Capabilities", traditional: 40, sparkle: 95 },
  ];

  return (
    <section className="py-32 relative bg-background border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Why Upgrade to <br />
              <span className="text-primary">Sparkle RFID ERP?</span>
            </h2>
            <p className="text-lg text-muted-foreground font-sans">
              See how our advanced system outperforms traditional manual methods.
            </p>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto bg-card border border-border rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
          
          {/* Header Row */}
          <div className="grid grid-cols-3 gap-4 pb-6 border-b border-border mb-8">
            <div className="font-heading font-semibold text-muted-foreground uppercase text-sm tracking-wider">
              Metric
            </div>
            <div className="font-heading font-semibold text-muted-foreground uppercase text-sm tracking-wider text-center">
              Traditional System
            </div>
            <div className="font-heading font-bold text-primary uppercase text-sm tracking-wider text-center">
              Sparkle RFID ERP
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="space-y-8 relative z-10">
            {comparisons.map((item, idx) => (
              <div key={idx} className="grid grid-cols-3 gap-4 items-center">
                <div className="font-medium text-foreground text-sm md:text-base">
                  {item.label}
                </div>
                
                {/* Traditional Bar */}
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <div className="hidden md:block flex-1 bg-secondary/10 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.traditional}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-muted-foreground/50"
                    />
                  </div>
                  <X className="w-5 h-5 text-muted-foreground/50 shrink-0" />
                </div>

                {/* Sparkle Bar */}
                <div className="flex items-center gap-4 justify-center md:justify-end">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <div className="hidden md:block flex-1 bg-primary/10 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.sparkle}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.4 }}
                      className="h-full bg-gradient-to-r from-accent-gold to-soft-gold shadow-[0_0_10px_rgba(212,166,79,0.8)]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
