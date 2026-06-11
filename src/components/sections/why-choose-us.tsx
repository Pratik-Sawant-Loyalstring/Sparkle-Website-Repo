"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { X, Check, Zap, Shield, BarChart3, Clock } from "lucide-react";

export function WhyChooseUs() {
  const comparisons = [
    {
      label: "Inventory Speed",
      traditional: "Low",
      traditionalVal: 20,
      sparkle: "Excellent",
      sparkleVal: 100,
    },
    {
      label: "Accuracy",
      traditional: "Medium",
      traditionalVal: 50,
      sparkle: "99.9%",
      sparkleVal: 99.9,
    },
    {
      label: "Security & Loss Prevention",
      traditional: "Low",
      traditionalVal: 30,
      sparkle: "High",
      sparkleVal: 100,
    },
    {
      label: "Real-Time Automation",
      traditional: "No",
      traditionalVal: 10,
      sparkle: "Yes",
      sparkleVal: 100,
    },
    {
      label: "Reporting Capabilities",
      traditional: "Basic",
      traditionalVal: 40,
      sparkle: "Advanced",
      sparkleVal: 95,
    },
  ];

  const stats = [
    {
      icon: <Clock className="w-4 h-4 text-[#D4A54A]" />,
      label: "Inventory Audit Time",
      value: "5 Minutes",
    },
    {
      icon: <Zap className="w-4 h-4 text-[#D4A54A]" />,
      label: "Inventory Accuracy",
      value: "99.9%",
    },
    {
      icon: <Shield className="w-4 h-4 text-[#D4A54A]" />,
      label: "Stock Loss Prevention",
      value: "100% Traceable",
    },
    {
      icon: <BarChart3 className="w-4 h-4 text-[#D4A54A]" />,
      label: "Real-Time Visibility",
      value: "Live Inventory",
    },
  ];

  return (
    <section className="py-32 relative bg-[#F8F8F8] dark:bg-[#080808] border-t border-border/50 overflow-hidden transition-colors duration-500">
      {/* Subtle decorative background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-[-10%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-[#D4A54A]/5 to-transparent blur-[120px]" />
        <div className="absolute bottom-1/3 right-[-10%] w-[40%] h-[40%] rounded-full bg-gradient-to-bl from-[#D4A54A]/5 to-transparent blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* LEFT SIDE (40%): Premium Showroom Image & Glassmorphism Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative w-full flex flex-col items-center"
          >
            {/* Ambient Glow behind image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#D4A54A]/10 to-transparent blur-2xl opacity-60 -z-10 pointer-events-none" />

            {/* Clean, Full-Size Showroom Image (No rounded corners) */}
            <div className="relative w-full aspect-[4/5] overflow-hidden border border-black/5 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_30px_70px_rgba(0,0,0,0.4)] group">
              <Image
                src="/images/how-it-works/Upgrade to RFID.png"
                alt="Indian jewellery showroom staff member scanning gold trays with handheld RFID reader"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Luxury glass reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
            </div>

            {/* Floating Glassmorphism Statistics Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute bottom-[-40px] md:bottom-[-20px] left-4 right-4 md:left-8 md:right-8 p-6 rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-white/40 dark:border-zinc-800/50 shadow-[0_15px_40px_rgba(212,165,74,0.12)] z-20"
            >
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col">
                    <div className="flex items-center gap-1.5 text-[10px] md:text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      {stat.icon}
                      <span>{stat.label}</span>
                    </div>
                    <div className="text-sm md:text-base font-heading font-extrabold text-foreground">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
              {/* Gold Accent Indicator */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[3px] bg-[#D4A54A] rounded-b-full" />
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE (60%): Comparison Section & Table */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col mt-12 lg:mt-0"
          >
            {/* Section Heading */}
            <div className="mb-10 text-left">
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-foreground leading-tight mb-4 tracking-tight">
                Why Upgrade to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A54A] via-[#F5D58B] to-[#D4A54A] drop-shadow-xs">
                  Sparkle RFID ERP?
                </span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground/90 font-sans max-w-2xl leading-relaxed">
                See how our advanced RFID technology outperforms traditional manual inventory methods.
              </p>
            </div>

            {/* Premium Comparison Card */}
            <div className="bg-white dark:bg-zinc-900/50 border border-black/5 dark:border-zinc-800/50 rounded-3xl p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] relative overflow-hidden">
              {/* Subtle ambient light inside card */}
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#D4A54A]/3 rounded-full blur-[80px] pointer-events-none" />

              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 pb-6 border-b border-border/60 dark:border-zinc-800/60 mb-8 text-xs font-bold uppercase tracking-widest text-muted-foreground/80">
                <div className="col-span-5 md:col-span-6">Metric</div>
                <div className="col-span-3 text-center">Traditional</div>
                <div className="col-span-4 md:col-span-3 text-right text-[#D4A54A]">Sparkle RFID</div>
              </div>

              {/* Table Rows */}
              <div className="space-y-8 relative z-10">
                {comparisons.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-4 items-center">
                    {/* Metric Label */}
                    <div className="col-span-5 md:col-span-6">
                      <h4 className="font-heading font-bold text-sm md:text-base text-foreground">
                        {item.label}
                      </h4>
                    </div>

                    {/* Traditional System Column */}
                    <div className="col-span-3 flex flex-col items-center justify-center">
                      <span className="text-xs md:text-sm font-medium text-muted-foreground mb-1.5">
                        {item.traditional}
                      </span>
                      <div className="w-full max-w-[80px] bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.traditionalVal}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-zinc-300 dark:bg-zinc-700"
                        />
                      </div>
                    </div>

                    {/* Sparkle RFID Column */}
                    <div className="col-span-4 md:col-span-3 flex flex-col items-end justify-center">
                      <span className="text-xs md:text-sm font-extrabold text-[#D4A54A] mb-1.5 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        {item.sparkle}
                      </span>
                      <div className="w-full max-w-[100px] bg-[#D4A54A]/10 h-1.5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.sparkleVal}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.4 }}
                          className="h-full bg-[#D4A54A] shadow-[0_0_8px_rgba(212,165,74,0.6)]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
