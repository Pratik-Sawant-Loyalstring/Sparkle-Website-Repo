import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Features } from "@/components/sections/features";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { ErpDashboard } from "@/components/sections/erp-dashboard";
import { HowItWorks } from "@/components/sections/how-it-works";
import { MobileApp } from "@/components/sections/mobile-app";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <WhyChooseUs />
      <ProductShowcase />
      <ErpDashboard />
      <HowItWorks />
      <MobileApp />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
