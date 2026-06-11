import Link from "next/link";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-20 pb-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-8 h-8 rounded bg-primary flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-gold to-soft-gold opacity-80" />
                <span className="relative text-primary-foreground font-heading font-bold text-xl">S</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-foreground group-hover:text-primary transition-colors">
                SPARKLE
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Total Control. Zero Loss. The ultimate RFID inventory and ERP solution for modern jewellery enterprises.
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+918806880990"
                  className="group flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center text-foreground group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span>+91 8806880990, +91 9730767371</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@loyalstring.com"
                  className="group flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center text-foreground group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="break-all">contact@loyalstring.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Sunshine+Vilas+Rahatani+Shiwar+Garden+Pune+Maharashtra+411017"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center text-foreground group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span className="leading-relaxed">
                    S.No. 10/11, Row House No. D/6, Sunshine Vilas, Rahatani, Shiwar Garden, Pune, Maharashtra 411017
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { label: "Features", href: "/#features" },
                { label: "Hardware", href: "/#products" },
                { label: "Software", href: "/#dashboard" },
                // { label: "Pricing", href: "/#contact" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Solutions */}
          <div>
            <h4 className="font-heading font-bold text-foreground mb-6">Solutions</h4>
            <ul className="space-y-4">
              {[
                { label: "Retail Stores", slug: "retail-stores" },
                { label: "Wholesale Distributors", slug: "wholesale-distributors" },
                { label: "Manufacturers", slug: "manufacturers" },
                { label: "Multi-branch Chains", slug: "multi-branch-chains" },
                { label: "Custom ERP", slug: "custom-erp" },
              ].map((link) => (
                <li key={link.slug}>
                  <Link href={`/solutions/${link.slug}`} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading font-bold text-foreground mb-6">Newsletter</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Subscribe to get the latest updates on RFID technology and jewellery management.
            </p>
            <div className="flex items-center gap-2">
              <Input placeholder="Email Address" className="bg-background border-border/50 h-12" />
              <Button size="icon" className="h-12 w-12 bg-primary text-primary-foreground hover:bg-primary/90 shrink-0">
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Sparkle RFID ERP. All rights reserved.
          </p>
          {/* <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
