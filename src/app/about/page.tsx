import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { About } from "@/components/sections/about";

export const metadata: Metadata = {
  title: "About Sparkle RFID ERP | Total Control, Zero Loss",
  description:
    "Learn how Sparkle RFID ERP brings enterprise-level automation to jewellery businesses with RFID inventory automation, real-time analytics, and smart ERP workflows.",
  keywords: [
    "about Sparkle RFID ERP",
    "jewellery ERP company",
    "RFID jewellery inventory",
    "jewellery business automation",
    "real-time jewellery analytics",
  ],
  openGraph: {
    title: "About Sparkle RFID ERP | Total Control, Zero Loss",
    description:
      "Learn how Sparkle RFID ERP brings enterprise-level automation to jewellery businesses with RFID inventory automation, real-time analytics, and smart ERP workflows.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="container mx-auto px-6 pt-32 pb-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card border border-primary/30 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="text-xs font-accent font-semibold uppercase tracking-widest text-primary">
            About Us
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
          The Story Behind <span className="text-primary">Sparkle RFID ERP</span>
        </h1>
        <p className="text-lg text-muted-foreground font-sans max-w-2xl mx-auto">
          We help jewellers replace tedious manual stock counting with lightning-fast RFID scanning — preventing inventory loss and streamlining every part of the operation.
        </p>
      </section>

      <About />

      <Footer />
    </main>
  );
}
