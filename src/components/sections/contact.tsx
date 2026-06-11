"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-background overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Ready to <span className="text-primary">Transform?</span>
          </h2>
          <p className="text-lg text-muted-foreground font-sans mb-12">
            Schedule a free demo with our enterprise specialists and see how Sparkle RFID ERP can secure your inventory.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-6 p-6 rounded-2xl bg-card border border-border group hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Call Us Directly</div>
                <div className="font-heading font-bold text-lg text-foreground">+91 8806880990, +91 9730767371</div>
              </div>
            </div>

            <div className="flex items-center gap-6 p-6 rounded-2xl bg-card border border-border group hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Email Us</div>
                <div className="font-heading font-bold text-lg text-foreground break-all">contact@loyalstring.com</div>
              </div>
            </div>

            <div className="flex items-center gap-6 p-6 rounded-2xl bg-card border border-border group hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Headquarters</div>
                <div className="font-heading font-bold text-base text-foreground leading-relaxed">
                  S.No. 10/11, Row House No. D/6, Sunshine Vilas,<br />
                  Rahatani, Shiwar Garden, Pune,<br />
                  Maharashtra 411017
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-card border border-border rounded-3xl p-8 shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl pointer-events-none" />
          
          <h3 className="text-2xl font-heading font-bold text-foreground mb-8">Request a Demo</h3>
          
          <form className="space-y-6 relative z-10">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="John" className="bg-background border-border/50 focus-visible:ring-primary" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Doe" className="bg-background border-border/50 focus-visible:ring-primary" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Business Email</Label>
              <Input id="email" type="email" placeholder="john@company.com" className="bg-background border-border/50 focus-visible:ring-primary" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Company Name</Label>
              <Input id="company" placeholder="Doe Jewellers" className="bg-background border-border/50 focus-visible:ring-primary" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stores">Number of Stores</Label>
              <Input id="stores" type="number" placeholder="1" className="bg-background border-border/50 focus-visible:ring-primary" />
            </div>

            <Button className="w-full h-14 text-lg font-bold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 mt-4 shadow-[0_0_20px_rgba(212,166,79,0.3)] hover:shadow-[0_0_30px_rgba(212,166,79,0.5)] transition-all">
              Submit Request
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
