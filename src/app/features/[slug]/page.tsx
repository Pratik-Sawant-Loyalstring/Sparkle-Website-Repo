import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import featuresData from "@/data/features.json";
import { iconMap } from "@/components/features/iconMap";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

interface Props {
  params: Promise<{ slug: string }>;
}

type FeatureItem = (typeof featuresData)[number];

function getFeatureImage(feature: FeatureItem): string | undefined {
  return (feature as { image?: string }).image;
}

export function generateStaticParams() {
  return featuresData.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const feature = featuresData.find((f) => f.slug === slug);
  if (!feature) return {};
  return {
    title: feature.seo.metaTitle,
    description: feature.seo.metaDescription,
    keywords: feature.seo.keywords,
    openGraph: {
      title: feature.seo.metaTitle,
      description: feature.seo.metaDescription,
      type: "website",
    },
  };
}

export default async function FeatureDetailPage({ params }: Props) {
  const { slug } = await params;
  const feature = featuresData.find((f) => f.slug === slug);
  if (!feature) notFound();

  const Icon = iconMap[feature.icon];
  const featureImage = getFeatureImage(feature);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: feature.title,
    description: feature.seo.metaDescription,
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
      <section className="container mx-auto px-6 pt-32 pb-14">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left — text & description */}
          <div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground leading-[1.1] mb-5">
              {feature.title}
            </h1>
            <p className="text-xl md:text-2xl font-heading font-medium text-primary mb-5">
              {feature.heroTagline}
            </p>
            <p className="text-lg text-muted-foreground font-sans">
              {feature.shortDesc}
            </p>

            <div className="mt-8">
              <h2 className="text-sm font-heading font-semibold mb-3 uppercase tracking-wide text-muted-foreground">
                Overview
              </h2>
              <p className="text-base text-foreground/90 leading-relaxed">
                {feature.overview}
              </p>
            </div>
          </div>

          {/* Right — feature visual */}
          {featureImage ? (
            <div className="relative aspect-[4/3] w-full lg:sticky lg:top-28 rounded-3xl overflow-hidden border border-border/50 shadow-xl">
              <Image
                src={featureImage}
                alt={`${feature.title} — illustration`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          ) : (
            <div className="relative aspect-square w-full lg:sticky lg:top-28 rounded-3xl bg-gradient-to-br from-secondary/20 via-card to-card border border-border/50 overflow-hidden flex items-center justify-center">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 rounded-full bg-gradient-to-br from-accent-gold to-soft-gold opacity-25 blur-3xl" />
              <div className="relative text-primary drop-shadow-2xl [&>svg]:w-32 [&>svg]:h-32 md:[&>svg]:w-40 md:[&>svg]:h-40">
                {Icon}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {feature.stats.map((stat) => (
            <div
              key={stat.label}
              className="p-8 rounded-2xl bg-card border border-border/50 text-center"
            >
              <p className="text-4xl font-heading font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto px-6 py-8">
        <h2 className="text-sm font-heading font-semibold mb-6 uppercase tracking-wide text-muted-foreground">
          Key Benefits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {feature.benefits.map((benefit) => (
            <div
              key={benefit.heading}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors duration-500"
            >
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {benefit.heading}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.detail}
              </p>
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
          {feature.useCases.map((uc) => (
            <li key={uc} className="flex items-start gap-3 text-base text-foreground/90">
              <span className="flex items-center justify-center w-5 h-5 mt-0.5 rounded-full bg-primary/10 text-primary shrink-0 border border-primary/20">
                <Check className="w-3 h-3" />
              </span>
              <span>{uc}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
          Ready to see {feature.title} in action?
        </h2>
        <Link
          href="/#contact"
          className="group inline-flex items-center justify-center h-14 px-8 text-base font-semibold rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(212,166,79,0.3)] hover:shadow-[0_0_25px_rgba(212,166,79,0.5)] transition-all"
        >
          Book a Free Demo
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </section>

      <Footer />
    </main>
  );
}
