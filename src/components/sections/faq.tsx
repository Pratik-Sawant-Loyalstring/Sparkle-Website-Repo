"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      q: "How long does it take to implement Sparkle RFID ERP?",
      a: "Implementation typically takes 2-4 weeks depending on the size of your inventory and number of store locations. This includes hardware setup, software integration, and staff training.",
    },
    {
      q: "Can it integrate with our existing billing software?",
      a: "Yes! Sparkle ERP offers seamless API integration with most major accounting and billing software, including Tally, Zoho, and custom legacy systems.",
    },
    {
      q: "What happens if an RFID tag is tampered with?",
      a: "Our smart RFID tags are designed to be tamper-evident. If a tag is broken or removed, it immediately triggers an alert on the central dashboard and mobile app.",
    },
    {
      q: "Is the system scalable for multiple branches?",
      a: "Absolutely. Our cloud-based architecture allows you to manage an unlimited number of branches from a single unified dashboard, complete with inter-store transfer tracking.",
    },
    {
      q: "How accurate is the RFID scanning?",
      a: "Sparkle RFID readers provide 99.9% accuracy, capable of scanning up to 500 individual jewellery pieces per second, even when densely packed in trays.",
    },
  ];

  return (
    <section className="py-32 relative bg-secondary/5 border-t border-border/50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-muted-foreground font-sans">
              Everything you need to know about upgrading to Sparkle RFID ERP.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Accordion className="w-full space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary transition-colors">
                <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:text-primary hover:no-underline py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
