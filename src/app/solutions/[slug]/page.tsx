import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import solutionsData from "@/data/solutions.json";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return solutionsData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutionsData.find((s) => s.slug === slug);
  if (!solution) return {};
  return {
    title: solution.seo.metaTitle,
    description: solution.seo.metaDescription,
    keywords: solution.seo.keywords,
    openGraph: {
      title: solution.seo.metaTitle,
      description: solution.seo.metaDescription,
      type: "website",
    },
  };
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const solution = solutionsData.find((s) => s.slug === slug);
  if (!solution) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: solution.title,
    description: solution.seo.metaDescription,
    applicationCategory: "BusinessApplication",
    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
  };

  return (
    <main className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      {/* Hero */}
      <section className="container mx-auto px-6 pt-32 pb-14 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card border border-primary/30 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="text-xs font-accent font-semibold uppercase tracking-widest text-primary">
            Solution
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground leading-[1.1] mb-5 max-w-3xl mx-auto">
          {solution.title}
        </h1>
        <p className="text-xl md:text-2xl font-heading font-medium text-primary mb-5 max-w-3xl mx-auto">
          {solution.tagline}
        </p>
        <p className="text-lg text-muted-foreground font-sans max-w-2xl mx-auto">
          {solution.heroDesc}
        </p>

        {/* Stats strip */}
        <div className="border-t border-border/40 mt-12 pt-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {solution.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl md:text-5xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-soft-gold to-accent-gold mb-1.5">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-sans font-medium tracking-wide uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview + Who It's For (two-column) */}
      <section className="container mx-auto px-6 py-10 grid lg:grid-cols-3 gap-10 lg:gap-12">
        <div className="lg:col-span-2">
          <h2 className="text-sm font-heading font-semibold mb-4 uppercase tracking-wide text-muted-foreground">
            Overview
          </h2>
          <p className="text-lg text-foreground/90 leading-relaxed">
            {solution.overview}
          </p>
        </div>

        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-28 p-8 rounded-2xl bg-card border border-border/50">
            <h2 className="text-sm font-heading font-semibold mb-5 uppercase tracking-wide text-muted-foreground">
              Who It's For
            </h2>
            <ul className="space-y-3">
              {solution.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-3 text-sm text-foreground/90">
                  <span className="flex items-center justify-center w-5 h-5 mt-0.5 rounded-full bg-primary/10 text-primary shrink-0 border border-primary/20">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Highlights — stacked numbered rows */}
      <section className="container mx-auto px-6 py-10">
        <h2 className="text-sm font-heading font-semibold mb-6 uppercase tracking-wide text-muted-foreground">
          What's Included
        </h2>
        <div className="space-y-4">
          {solution.highlights.map((item, idx) => (
            <div
              key={item.heading}
              className="group flex flex-col sm:flex-row gap-5 sm:gap-8 p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors duration-500"
            >
              <div className="text-4xl font-heading font-black text-primary/25 group-hover:text-primary/60 transition-colors duration-500 shrink-0 leading-none">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  {item.heading}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA — full-width gradient banner */}
      <section className="container mx-auto px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-card border border-border/50 p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Is {solution.title} right for your business?
            </h2>
            <p className="text-muted-foreground font-sans mb-8 max-w-md mx-auto">
              Talk to our team — we'll walk you through exactly how it works for your setup.
            </p>
            <Link
              href="/#contact"
              className="group inline-flex items-center justify-center h-14 px-8 text-base font-semibold rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(212,166,79,0.3)] hover:shadow-[0_0_25px_rgba(212,166,79,0.5)] transition-all"
            >
              Book a Free Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
