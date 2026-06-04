"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Director, Kalyan Jewellers",
      text: "Sparkle RFID ERP completely transformed our stock audit process. What used to take 3 days across 50 stores now takes less than an hour. Absolute game changer.",
      rating: 5,
    },
    {
      name: "Anita Desai",
      role: "Operations Head, Tanishq",
      text: "The integration between the RFID scanners and the billing system is flawless. We've eliminated 100% of manual entry errors at checkout.",
      rating: 5,
    },
    {
      name: "Vikram Sethi",
      role: "Owner, Sethi Jewellers",
      text: "We were losing thousands due to untracked inventory. Since implementing Sparkle, our loss has dropped to zero. The ROI was realized in the first month.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-32 relative bg-background">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Trusted by <span className="text-primary">Industry Leaders</span>
            </h2>
            <p className="text-lg text-muted-foreground font-sans">
              Don't just take our word for it. Hear what the top jewellery brands have to say.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="bg-card border border-border p-8 rounded-3xl relative group hover:border-primary/50 transition-colors shadow-xl"
            >
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-30 group-hover:text-primary transition-all duration-500">
                <Quote className="w-16 h-16" />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-foreground/90 font-medium leading-relaxed mb-8 relative z-10">
                "{test.text}"
              </p>
              
              <div className="flex items-center gap-4 relative z-10 border-t border-border/50 pt-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold font-heading">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <div className="font-heading font-bold text-foreground">{test.name}</div>
                  <div className="text-sm text-primary">{test.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
