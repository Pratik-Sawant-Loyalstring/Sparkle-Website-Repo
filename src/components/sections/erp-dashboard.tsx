"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function ErpDashboard() {
  return (
    <section id="dashboard" className="py-32 relative bg-secondary/5 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Command Your Business <br />
              <span className="text-primary">From One Screen</span>
            </h2>
            <p className="text-lg text-muted-foreground font-sans">
              A futuristic ERP dashboard that gives you real-time visibility into every aspect of your jewellery operations.
            </p>
          </motion.div>
        </div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-6xl mx-auto rounded-3xl border border-border bg-card shadow-2xl overflow-hidden"
        >
          {/* Browser-style header */}
          <div className="h-14 border-b border-border/50 bg-background/50 flex items-center gap-4 px-6">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/80" />
              <div className="w-3 h-3 rounded-full bg-secondary/80" />
              <div className="w-3 h-3 rounded-full bg-primary/80" />
            </div>
            <div className="font-heading font-semibold text-sm text-foreground ml-2 hidden sm:block">
              Sparkle OS Dashboard
            </div>
            <div className="ml-auto h-8 w-48 md:w-64 bg-background rounded-full border border-border px-4 hidden sm:flex items-center">
              <span className="text-xs text-muted-foreground">Search inventory...</span>
            </div>
          </div>

          {/* Live dashboard screenshot */}
          <div className="relative w-full aspect-[1024/462] bg-background">
            <Image
              src="/images/dashboard/erp-dashboard.png"
              alt="Sparkle RFID ERP dashboard showing category rates, custom orders, statistics, sample-out orders, pending repairs, and customer balances"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover object-top"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
