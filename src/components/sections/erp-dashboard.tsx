"use client";

import { motion } from "framer-motion";
import { LineChart, BarChart2, Activity, PieChart } from "lucide-react";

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
          {/* Header */}
          <div className="h-16 border-b border-border/50 bg-background/50 flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/80" />
                <div className="w-3 h-3 rounded-full bg-secondary/80" />
                <div className="w-3 h-3 rounded-full bg-primary/80" />
              </div>
              <div className="font-heading font-semibold text-sm text-foreground ml-4 hidden sm:block">Sparkle OS</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-8 w-64 bg-background rounded-full border border-border px-4 flex items-center">
                <span className="text-xs text-muted-foreground">Search inventory...</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary/20" />
            </div>
          </div>

          <div className="grid lg:grid-cols-4 h-full min-h-[600px]">
            {/* Sidebar */}
            <div className="hidden lg:block border-r border-border/50 p-6 bg-background/30">
              <div className="space-y-4">
                {["Overview", "Inventory", "RFID Scans", "Sales", "Reports", "Settings"].map((item, i) => (
                  <div key={item} className={`p-3 rounded-lg text-sm font-medium transition-colors ${i === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-glass hover:text-foreground"}`}>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 p-6 md:p-8 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-max">
              {/* Stat Cards */}
              {[
                { title: "Total Items", val: "24,592", trend: "+12%", icon: <Activity /> },
                { title: "Today's Sales", val: "$45,200", trend: "+8%", icon: <LineChart /> },
                { title: "RFID Scans", val: "1,432", trend: "Active", icon: <BarChart2 /> },
              ].map((stat, i) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-background rounded-2xl border border-border p-6 relative overflow-hidden group hover:border-primary/50 transition-colors"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-muted-foreground text-sm font-medium">{stat.title}</div>
                    <div className="text-primary">{stat.icon}</div>
                  </div>
                  <div className="text-3xl font-heading font-bold text-foreground mb-1">{stat.val}</div>
                  <div className="text-xs text-primary">{stat.trend}</div>
                  
                  {/* Glow effect */}
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
                </motion.div>
              ))}

              {/* Main Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="md:col-span-2 lg:col-span-2 bg-background rounded-2xl border border-border p-6 min-h-[300px] flex flex-col"
              >
                <div className="text-foreground font-heading font-semibold mb-6">Live Stock Activity</div>
                <div className="flex-1 relative flex items-end justify-between gap-2">
                  {/* Fake Bar Chart */}
                  {[40, 70, 45, 90, 65, 85, 100, 50, 60, 80].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.05 }}
                      className="w-full bg-primary/20 rounded-t-sm relative group hover:bg-primary cursor-pointer transition-colors"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-card border border-border text-xs px-2 py-1 rounded text-foreground">
                        {h}k
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* RFID Scan Feed */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-background rounded-2xl border border-border p-6 flex flex-col h-[300px]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="text-foreground font-heading font-semibold">Live RFID Feed</div>
                  <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                </div>
                <div className="flex-1 space-y-4 overflow-hidden relative">
                  <motion.div
                    animate={{ y: [0, -100] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  >
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="flex justify-between items-center py-2 border-b border-border/30">
                        <div>
                          <div className="text-sm font-medium text-foreground">Diamond Ring</div>
                          <div className="text-xs text-muted-foreground">ID: 9X{800 + i * 13}</div>
                        </div>
                        <div className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">Scanned</div>
                      </div>
                    ))}
                  </motion.div>
                  
                  {/* Fade out top and bottom */}
                  <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-background to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-background to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
