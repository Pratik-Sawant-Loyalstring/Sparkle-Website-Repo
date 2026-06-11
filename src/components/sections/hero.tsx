"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

// Premium Sparkle Icon
const SparkleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" fill="currentColor" />
  </svg>
);

// Predefined particles to avoid Next.js hydration mismatch
const staticParticles = [
  { x: 10, y: 15, size: 2, delay: 0, duration: 12 },
  { x: 25, y: 45, size: 3, delay: 1, duration: 15 },
  { x: 40, y: 75, size: 2, delay: 0.5, duration: 10 },
  { x: 55, y: 25, size: 4, delay: 2, duration: 18 },
  { x: 70, y: 60, size: 2, delay: 1.5, duration: 14 },
  { x: 85, y: 10, size: 3, delay: 0.2, duration: 16 },
  { x: 95, y: 80, size: 2, delay: 2.5, duration: 11 },
  { x: 15, y: 70, size: 3, delay: 3, duration: 17 },
  { x: 35, y: 30, size: 2, delay: 1.2, duration: 13 },
  { x: 50, y: 85, size: 3, delay: 0.8, duration: 15 },
  { x: 65, y: 40, size: 4, delay: 2.2, duration: 19 },
  { x: 80, y: 95, size: 2, delay: 1.7, duration: 12 },
];

// Predefined background sparkles
const backgroundSparkles = [
  { left: "6%", top: "18%", scale: 0.8, delay: 0 },
  { left: "88%", top: "12%", scale: 1.1, delay: 1 },
  { left: "45%", top: "65%", scale: 0.6, delay: 2 },
  { left: "92%", top: "78%", scale: 0.9, delay: 1.5 },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-16 overflow-hidden bg-gradient-to-b from-white via-[#FAF8F5] to-[#F3EFE9] dark:from-[#050505] dark:via-[#0c0a05] dark:to-[#050505] transition-colors duration-500">
      
      {/* Premium Mesh Gradient & Glowing Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Golden Glow Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-[#D4A64F]/10 to-[#F5D58B]/5 blur-[120px] dark:from-[#D4A64F]/5 dark:to-transparent" />
        <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-bl from-[#F5D58B]/12 to-[#D4A64F]/5 blur-[150px] dark:from-[#D4A64F]/8 dark:to-transparent" />
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-[#D4A64F]/8 to-[#FAF8F5]/10 blur-[120px] dark:from-[#D4A64F]/3 dark:to-transparent" />

        {/* Subtle Floating Particles (Diamond Dust) */}
        {staticParticles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-[#D4A64F] to-[#F5D58B] shadow-[0_0_8px_rgba(212,166,79,0.6)] pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 15, 0],
              opacity: [0.1, 0.7, 0.1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Rotating Diamond Sparkles */}
        {backgroundSparkles.map((s, i) => (
          <motion.div
            key={i}
            className="absolute text-[#D4A64F]/20 dark:text-[#D4A64F]/10 pointer-events-none hidden md:block"
            style={{
              left: s.left,
              top: s.top,
            }}
            animate={{
              rotate: [0, 360],
              scale: [s.scale, s.scale * 1.2, s.scale],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 12 + i * 4,
              repeat: Infinity,
              delay: s.delay,
              ease: "linear",
            }}
          >
            <SparkleIcon className="w-8 h-8" />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 flex-grow flex items-center">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full py-8">
          
          {/* LEFT SIDE: Premium Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col items-start text-left max-w-2xl"
          >
            {/* Small Premium Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-[#D4A64F]/30 text-xs md:text-sm font-semibold text-[#D4A64F] mb-6 shadow-[0_4px_20px_rgba(212,166,79,0.1)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4A64F] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4A64F]"></span>
              </span>
              <span className="tracking-wide uppercase font-accent">India's Leading RFID Jewellery ERP</span>
            </div>
            
            {/* Large Bold Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-foreground leading-[1.1] mb-6 tracking-tight">
              Smart <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A64F] via-[#F5D58B] to-[#D4A64F] drop-shadow-xs">RFID ERP</span> <br className="hidden sm:inline" />
              <span className="text-foreground">for Modern</span> <br className="hidden lg:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A64F] via-[#F5D58B] to-[#D4A64F] drop-shadow-xs">Jewellery Businesses</span>
            </h1>
            
            {/* Supporting Text */}
            <p className="text-base md:text-lg text-muted-foreground/90 mb-8 font-sans leading-relaxed">
              Manage Inventory, Billing, Manufacturing, Karigar Workflows, CRM, Gold Schemes, Accounting, RFID Tracking, and Multi-Store Operations from a single intelligent platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button className="h-14 px-8 text-base font-semibold rounded-full bg-gradient-to-r from-[#D4A64F] to-[#B8860B] text-white hover:from-[#B8860B] hover:to-[#D4A64F] shadow-[0_4px_20px_rgba(212,166,79,0.3)] hover:shadow-[0_6px_30px_rgba(212,166,79,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 group w-full sm:w-auto">
                Book Free Demo
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="h-14 px-8 text-base font-semibold rounded-full border-[#D4A64F]/40 bg-white/50 dark:bg-black/20 hover:bg-white/80 dark:hover:bg-zinc-900/80 text-foreground shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 w-full sm:w-auto">
                Explore ERP Features
              </Button>
            </div>

            {/* Mini Trust Indicators */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 w-full mt-8">
              {[
                "RFID Enabled",
                "GST & E-Invoice Ready",
                "Multi Branch Management",
                "Cloud & Mobile Access"
              ].map((indicator, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-foreground/90 font-medium">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[#D4A64F]/10 text-[#D4A64F] border border-[#D4A64F]/20">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>{indicator}</span>
                </div>
              ))}
            </div>

            {/* Trust Statement */}
            <div className="mt-8 pt-6 border-t border-border/40 w-full">
              <p className="text-xs md:text-sm text-muted-foreground/80 font-sans italic flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A64F]" />
                Trusted by Jewellery Retailers, Wholesalers, Manufacturers, and Multi-Branch Chains across India.
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Premium Image Container */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-7 relative flex flex-col items-center justify-center w-full"
          >
            {/* Ambient Glow behind the image */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#D4A64F]/10 to-[#F5D58B]/10 blur-2xl opacity-70 dark:opacity-40 -z-10 pointer-events-none" />

            {/* Clean, Premium Image Frame (No rounded corners, increased size) */}
            <div className="relative w-full aspect-[3/2] overflow-hidden border border-black/5 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_30px_70px_rgba(0,0,0,0.4)] group">
              <Image
                src="/images/dashboard/Home Page Intro Image.png"
                alt="Loyal String ERP dashboard in a premium jewellery store workspace"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Luxury glass reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM OF HERO: Animated Statistics */}
      <div className="container mx-auto px-6 relative z-10 mt-12 lg:mt-16">
        <div className="border-t border-border/40 dark:border-zinc-800/50 pt-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {[
              { value: "500+", label: "Jewellery Stores" },
              { value: "50+", label: "Cities" },
              { value: "5,00,000+", label: "RFID Tagged Products" },
              { value: "99.9%", label: "Inventory Accuracy" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center lg:text-left group"
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4A64F] via-[#F5D58B] to-[#D4A64F] mb-1.5 tracking-tight group-hover:scale-105 transition-transform duration-300 inline-block">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-sans font-medium tracking-wide uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
