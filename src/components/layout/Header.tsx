import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount, openCart } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Reassurance strip - only visible after scroll */}
      <div className="reassurance-bar hidden">
        <div className="container-wide py-2">
          <div className="flex items-center justify-center gap-8 text-xs tracking-wide text-muted-foreground">
            <span>60-Night Trial</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>Free Delivery</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>5-Year Warranty</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container-wide">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu */}
            <button
              className="md:hidden p-2 -ml-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* Logo */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
              <span className="font-serif text-2xl md:text-3xl font-medium tracking-tight">
                Restful
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-10">
              <a
                href="#deep-sleep"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                For Deep Sleep
              </a>
              <a
                href="#elegant-bedrooms"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                Elegant Bedrooms
              </a>
              <a
                href="#headboards"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                Headboards
              </a>
            </nav>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={openCart}
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-medium">
                  {itemCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden fixed inset-0 top-16 bg-background z-40 transition-all duration-500 ease-out-expo",
          menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <nav className="container-wide py-12">
          <ul className="space-y-6">
            {[
              { href: "#deep-sleep", label: "For Deep Sleep" },
              { href: "#elegant-bedrooms", label: "Elegant Bedrooms" },
              { href: "#headboards", label: "Headboards" },
              { href: "#about", label: "Our Story" },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-2xl font-serif font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
