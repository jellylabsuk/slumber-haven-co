import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-charcoal text-charcoal-foreground">
      {/* Newsletter */}
      <div className="border-b border-charcoal-foreground/10">
        <div className="container-narrow py-16 md:py-24 text-center">
          <p className="text-xs tracking-wider-plus uppercase text-charcoal-foreground/50 mb-4">
            Join the restful community
          </p>
          <h3 className="font-serif text-3xl md:text-4xl font-medium mb-4">
            Sleep wisdom, delivered quietly
          </h3>
          <p className="text-charcoal-foreground/60 mb-8 max-w-md mx-auto">
            Thoughtful insights on rest, early access to new pieces, and occasional gentle reminders to slow down.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
            <Input
              type="email"
              placeholder="Your email"
              className="bg-charcoal-foreground/5 border-charcoal-foreground/20 text-charcoal-foreground placeholder:text-charcoal-foreground/40 focus-visible:ring-charcoal-foreground/30"
            />
            <Button
              type="submit"
              className="bg-charcoal-foreground text-charcoal hover:bg-charcoal-foreground/90 shrink-0"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="container-wide py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="font-serif text-2xl font-medium">Restful</span>
            </Link>
            <p className="text-sm text-charcoal-foreground/60 max-w-xs">
              Crafted slowly. Delivered carefully.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-medium mb-4">Shop</h4>
            <ul className="space-y-3 text-sm text-charcoal-foreground/60">
              <li><a href="#deep-sleep" className="hover:text-charcoal-foreground transition-colors">Beds</a></li>
              <li><a href="#" className="hover:text-charcoal-foreground transition-colors">Mattresses</a></li>
              <li><a href="#headboards" className="hover:text-charcoal-foreground transition-colors">Headboards</a></li>
              <li><a href="#" className="hover:text-charcoal-foreground transition-colors">Sleep Accessories</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-medium mb-4">Support</h4>
            <ul className="space-y-3 text-sm text-charcoal-foreground/60">
              <li><a href="#" className="hover:text-charcoal-foreground transition-colors">Delivery</a></li>
              <li><a href="#" className="hover:text-charcoal-foreground transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-charcoal-foreground transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-charcoal-foreground transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-medium mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-charcoal-foreground/60">
              <li><a href="#about" className="hover:text-charcoal-foreground transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-charcoal-foreground transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-charcoal-foreground transition-colors">Journal</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-charcoal-foreground/10">
        <div className="container-wide py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-charcoal-foreground/40">
            <span>© {new Date().getFullYear()} Restful. All rights reserved.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-charcoal-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-charcoal-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-charcoal-foreground transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
