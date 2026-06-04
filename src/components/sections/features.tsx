"use client";

import { motion } from "framer-motion";
import { 
  ScanLine, Activity, CreditCard, Barcode, Store, LayoutDashboard, 
  LineChart, Users, FileText, Tag, Radio, ClipboardCheck 
} from "lucide-react";

export function Features() {
  const features = [
    { title: "RFID Inventory Tracking", icon: <ScanLine />, desc: "Track thousands of items in seconds with precision." },
    { title: "Real-Time Monitoring", icon: <Activity />, desc: "Live updates of stock levels and movements." },
    { title: "Billing & ERP", icon: <CreditCard />, desc: "Seamless invoicing and complete enterprise management." },
    { title: "Barcode + RFID", icon: <Barcode />, desc: "Hybrid tracking system for maximum compatibility." },
    { title: "Multi-Store Control", icon: <Store />, desc: "Manage multiple branches from a single unified dashboard." },
    { title: "Smart Dashboard", icon: <LayoutDashboard />, desc: "Intuitive UI with actionable insights at a glance." },
    { title: "Live Analytics", icon: <LineChart />, desc: "Advanced reporting on sales, stock, and trends." },
    { title: "Employee Tracking", icon: <Users />, desc: "Monitor staff performance and system access logs." },
    { title: "Smart Reports", icon: <FileText />, desc: "Automated daily, weekly, and monthly business reports." },
    { title: "Tag Management", icon: <Tag />, desc: "Easily program and manage jewellery RFID tags." },
    { title: "Reader Integration", icon: <Radio />, desc: "Plug-and-play compatibility with major RFID hardware." },
    { title: "Automated Audit", icon: <ClipboardCheck />, desc: "Run stock audits in minutes instead of days." },
  ];

  return (
    <section id="features" className="py-32 relative bg-secondary/5">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Powerful Features for <br />
              <span className="text-primary">Enterprise Growth</span>
            </h2>
            <p className="text-lg text-muted-foreground font-sans">
              Everything you need to automate your jewellery operations, prevent losses, and scale effortlessly.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent-gold to-soft-gold rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
              <div className="relative h-full p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors duration-500 overflow-hidden">
                {/* Glass reflection */}
                <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-45deg] group-hover:left-[200%] transition-all duration-1000" />
                
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                  {feature.icon}
                </div>
                
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
