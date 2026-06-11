import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import solutionsData from "@/data/solutions.json";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Jewellery ERP Solutions for Every Business | Sparkle RFID ERP",
  description:
    "Tailored RFID ERP solutions for jewellery retail stores, wholesale distributors, manufacturers, multi-branch chains, and fully custom deployments.",
  keywords: [
    "jewellery ERP solutions",
    "jewellery retail software",
    "wholesale jewellery software",
    "jewellery manufacturing ERP",
    "multi-branch jewellery management",
    "custom jewellery ERP",
  ],
  openGraph: {
    title: "Jewellery ERP Solutions for Every Business | Sparkle RFID ERP",
    description:
      "Tailored RFID ERP solutions for jewellery retail stores, wholesale distributors, manufacturers, multi-branch chains, and fully custom deployments.",
    type: "website",
  },
};

export default function SolutionsIndexPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="container mx-auto px-6 pt-32 pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card border border-primary/30 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="text-xs font-accent font-semibold uppercase tracking-widest text-primary">
            Solutions
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
          Built for <span className="text-primary">Every Jewellery Business</span>
        </h1>
        <p className="text-lg text-muted-foreground font-sans max-w-2xl mx-auto">
          From a single boutique counter to a multi-branch chain, choose the solution that fits how you operate — each one powered by the same RFID inventory and billing core.
        </p>
      </section>

      {/* Solutions grid */}
      <section className="container mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutionsData.map((solution) => (
            <Link
              key={solution.slug}
              href={`/solutions/${solution.slug}`}
              className="group relative block h-full"
            >
              <div className="relative h-full p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors duration-500 overflow-hidden flex flex-col">
                {/* Glass reflection */}
                <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-45deg] group-hover:left-[200%] transition-all duration-1000" />

                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  {solution.title}
                </h2>
                <p className="text-primary font-heading font-medium text-sm mb-4">
                  {solution.tagline}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {solution.heroDesc}
                </p>

                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Explore solution
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
