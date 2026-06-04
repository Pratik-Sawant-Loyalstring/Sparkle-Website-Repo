"use client";

import { motion } from "framer-motion";
import { Apple, Play } from "lucide-react";
import { Button } from "../ui/button";

export function MobileApp() {
  return (
    <section className="py-32 relative bg-secondary/5 border-t border-border/50 overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Inventory Management <br />
            <span className="text-primary">In Your Pocket</span>
          </h2>
          <p className="text-lg text-muted-foreground font-sans mb-10">
            Empower your staff with the Sparkle Mobile App. Perform rapid stock audits, track transfers, and generate instant bills directly from any smartphone.
          </p>
          
          <ul className="space-y-4 mb-10">
            {["Real-time RFID scanning via Bluetooth", "Instant stock discrepancy alerts", "Secure employee role-based access", "Offline mode with auto-sync"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs">✓</div>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <Button className="h-14 px-8 rounded-full bg-foreground text-background hover:bg-foreground/90 gap-3">
              <Apple className="w-6 h-6" />
              <div className="text-left">
                <div className="text-[10px] leading-none opacity-80">Download on the</div>
                <div className="text-sm font-bold leading-tight">App Store</div>
              </div>
            </Button>
            <Button variant="outline" className="h-14 px-8 rounded-full border-border bg-glass hover:bg-glass/80 text-foreground gap-3">
              <Play className="w-5 h-5" />
              <div className="text-left">
                <div className="text-[10px] leading-none opacity-80">GET IT ON</div>
                <div className="text-sm font-bold leading-tight">Google Play</div>
              </div>
            </Button>
          </div>
        </motion.div>

        {/* Right Content: Floating Phones */}
        <div className="relative h-[600px] flex justify-center items-center">
          <div className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] mix-blend-screen" />
          
          {/* Main Phone Mockup */}
          <motion.div
            animate={{ y: [-15, 15, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute z-20 w-72 h-[580px] bg-black rounded-[3rem] border-4 border-zinc-800 shadow-2xl overflow-hidden p-2"
          >
            {/* Screen */}
            <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden relative">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl z-30" />
              
              {/* App UI */}
              <div className="pt-12 p-4">
                <div className="flex justify-between items-center mb-6">
                  <div className="font-heading font-bold text-lg text-foreground">Overview</div>
                  <div className="w-8 h-8 rounded-full bg-primary/20" />
                </div>
                
                <div className="bg-primary text-primary-foreground p-4 rounded-2xl mb-6 shadow-lg shadow-primary/30">
                  <div className="text-sm opacity-90 mb-1">Total Stock Value</div>
                  <div className="text-2xl font-bold font-heading">$1.2M</div>
                </div>

                <div className="space-y-3">
                  <div className="font-semibold text-sm text-muted-foreground mb-2">Recent Scans</div>
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="bg-card border border-border rounded-xl p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary/20" />
                        <div>
                          <div className="text-sm font-medium text-foreground">Gold Ring</div>
                          <div className="text-xs text-muted-foreground">Scanned 2m ago</div>
                        </div>
                      </div>
                      <div className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded">Found</div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Bottom Nav */}
              <div className="absolute bottom-0 inset-x-0 h-20 bg-card/80 backdrop-blur-xl border-t border-border flex justify-around items-center px-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`w-6 h-6 rounded-full ${i === 2 ? 'bg-primary' : 'bg-muted-foreground/30'}`} />
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* Background Phone Mockup */}
          <motion.div
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute z-10 right-0 md:right-10 w-64 h-[500px] bg-black rounded-[2.5rem] border-[3px] border-zinc-800 shadow-xl opacity-60 overflow-hidden rotate-6 scale-90"
          >
             <div className="w-full h-full bg-card rounded-[2.2rem] opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
