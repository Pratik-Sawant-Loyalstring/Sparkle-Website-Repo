import Link from "next/link";
import { Globe, Mail, MessageCircle, Phone, ArrowRight } from "lucide-react";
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
            <div className="flex items-center gap-4">
              {[Globe, Mail, MessageCircle, Phone].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all">
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Features", "Hardware", "Software", "Pricing", "About Us", "Contact"].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase().replace(" ", "-")}`} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link}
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
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
