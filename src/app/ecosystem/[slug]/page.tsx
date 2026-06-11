import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import ecosystemData from "@/data/ecosystem.json";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

interface Props {
  params: Promise<{ slug: string }>;
}

type EcosystemItem = (typeof ecosystemData)[number];

const badgeStyles: Record<string, string> = {
  Hardware: "bg-primary/10 text-primary border border-primary/20",
  Software: "bg-secondary text-secondary-foreground border border-transparent",
  "iOS & Android": "bg-muted text-foreground border border-border",
};

function badgeClass(badge: string) {
  return badgeStyles[badge] ?? "bg-primary/10 text-primary border border-primary/20";
}

function getItemImage(item: EcosystemItem): string | undefined {
  return (item as { image?: string }).image;
}

function getItemFit(item: EcosystemItem): "cover" | "contain" {
  return (item as { fit?: "cover" | "contain" }).fit === "cover" ? "cover" : "contain";
}

export function generateStaticParams() {
  return ecosystemData.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = ecosystemData.find((i) => i.slug === slug);
  if (!item) return {};
  return {
    title: item.seo.metaTitle,
    description: item.seo.metaDescription,
    keywords: item.seo.keywords,
    openGraph: {
      title: item.seo.metaTitle,
      description: item.seo.metaDescription,
      type: "website",
    },
  };
}

export default async function EcosystemDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = ecosystemData.find((i) => i.slug === slug);
  if (!item) notFound();

  const related = ecosystemData.filter((i) => item.relatedSlugs.includes(i.slug));
  const itemImage = getItemImage(item);
  const itemFit = getItemFit(item);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": item.category === "Software" ? "SoftwareApplication" : "Product",
    name: item.title,
    description: item.seo.metaDescription,
    category: item.category,
  };

  return (
    <main className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      {/* Hero */}
      <section className="container mx-auto px-6 pt-32 pb-14">
        <div
          className={
            itemImage ? "grid lg:grid-cols-2 gap-10 lg:gap-16 items-center" : ""
          }
        >
          {/* Left — text */}
          <div>
            <span
              className={`inline-block text-xs font-accent font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-5 ${badgeClass(
                item.badge
              )}`}
            >
              {item.badge}
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground leading-[1.1] mb-5">
              {item.title}
            </h1>
            <p className="text-xl md:text-2xl font-heading font-medium text-primary mb-5">
              {item.tagline}
            </p>
            <p className="text-lg text-muted-foreground font-sans max-w-xl">
              {item.heroDesc}
            </p>
          </div>

          {/* Right — product image */}
          {itemImage &&
            (itemFit === "cover" ? (
              <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-border/50 shadow-xl bg-card">
                <Image
                  src={itemImage}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
            ) : (
              <div className="relative aspect-square w-full rounded-3xl bg-gradient-to-br from-secondary/20 via-card to-card border border-border/50 overflow-hidden">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 rounded-full bg-gradient-to-br from-accent-gold to-soft-gold opacity-25 blur-3xl" />
                <Image
                  src={itemImage}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-12 drop-shadow-2xl"
                  priority
                />
              </div>
            ))}
        </div>

        {/* Stats strip */}
        <div className="border-t border-border/40 mt-12 pt-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {item.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-soft-gold to-accent-gold mb-1.5">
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

      {/* Overview */}
      <section className="container mx-auto px-6 py-8">
        <h2 className="text-sm font-heading font-semibold mb-4 uppercase tracking-wide text-muted-foreground">
          Overview
        </h2>
        <p className="text-lg text-foreground/90 leading-relaxed max-w-3xl">
          {item.overview}
        </p>
      </section>

      {/* Highlights */}
      <section className="container mx-auto px-6 py-8">
        <h2 className="text-sm font-heading font-semibold mb-6 uppercase tracking-wide text-muted-foreground">
          Key Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {item.highlights.map((h) => (
            <div
              key={h.heading}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors duration-500"
            >
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {h.heading}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{h.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specs */}
      <section className="container mx-auto px-6 py-8">
        <h2 className="text-sm font-heading font-semibold mb-4 uppercase tracking-wide text-muted-foreground">
          Specifications
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-1 max-w-3xl">
          {item.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex justify-between items-baseline gap-4 border-b border-border/50 py-3"
            >
              <span className="text-sm text-muted-foreground">{spec.label}</span>
              <span className="text-sm font-heading font-medium text-foreground text-right">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="container mx-auto px-6 py-8">
        <h2 className="text-sm font-heading font-semibold mb-6 uppercase tracking-wide text-muted-foreground">
          Use Cases
        </h2>
        <ul className="space-y-3 max-w-2xl">
          {item.useCases.map((uc) => (
            <li key={uc} className="flex items-start gap-3 text-base text-foreground/90">
              <span className="flex items-center justify-center w-5 h-5 mt-0.5 rounded-full bg-primary/10 text-primary shrink-0 border border-primary/20">
                <Check className="w-3 h-3" />
              </span>
              <span>{uc}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Works With */}
      {related.length > 0 && (
        <section className="container mx-auto px-6 py-8">
          <h2 className="text-sm font-heading font-semibold mb-6 uppercase tracking-wide text-muted-foreground">
            Works With
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/ecosystem/${r.slug}`}
                className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors duration-500"
              >
                <span
                  className={`inline-block text-xs font-accent font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full mb-3 ${badgeClass(
                    r.badge
                  )}`}
                >
                  {r.badge}
                </span>
                <p className="text-lg font-heading font-bold text-foreground group-hover:text-primary transition-colors">
                  {r.title}
                </p>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {r.tagline}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA — connect to sales */}
      <section className="container mx-auto px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-card border border-border/50 p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Want to see {item.title} in action?
            </h2>
            <p className="text-muted-foreground font-sans mb-8 max-w-md mx-auto">
              Book a demo and our sales specialists will show you exactly how it fits into your operation.
            </p>
            <Link
              href="/#contact"
              className="group inline-flex items-center justify-center h-14 px-8 text-base font-semibold rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(212,166,79,0.3)] hover:shadow-[0_0_25px_rgba(212,166,79,0.5)] transition-all"
            >
              Connect to Sales
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
