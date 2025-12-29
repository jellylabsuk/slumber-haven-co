import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, User, ShoppingBag, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const categories = [
  {
    title: "Beds",
    href: "/beds",
    description: "Handcrafted bed frames in oak, upholstered & metal designs",
    items: [
      { title: "All Beds", href: "/beds" },
      { title: "Upholstered Beds", href: "/beds/upholstered" },
      { title: "Wooden Beds", href: "/beds/wooden" },
      { title: "Metal Beds", href: "/beds/metal" },
    ],
  },
  {
    title: "Ottoman & Storage",
    href: "/storage",
    description: "Maximize space with elegant storage solutions",
    items: [
      { title: "All Storage Beds", href: "/storage" },
      { title: "Ottoman Beds", href: "/storage/ottoman" },
      { title: "Drawer Beds", href: "/storage/drawer" },
    ],
  },
  {
    title: "Mattresses",
    href: "/mattresses",
    description: "Premium pocket sprung & memory foam mattresses",
    items: [
      { title: "All Mattresses", href: "/mattresses" },
      { title: "Pocket Sprung", href: "/mattresses/pocket-sprung" },
      { title: "Memory Foam", href: "/mattresses/memory-foam" },
      { title: "Hybrid", href: "/mattresses/hybrid" },
    ],
  },
  {
    title: "Headboards",
    href: "/headboards",
    description: "Statement headboards to transform your bedroom",
    items: [
      { title: "All Headboards", href: "/headboards" },
      { title: "Upholstered", href: "/headboards/upholstered" },
      { title: "Wooden", href: "/headboards/wooden" },
    ],
  },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount] = useState(0);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="font-serif text-2xl md:text-3xl font-semibold tracking-tight">
              Restful
            </span>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="gap-1">
              {categories.map((category) => (
                <NavigationMenuItem key={category.title}>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-secondary/50 font-sans text-sm font-medium">
                    {category.title}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[400px] p-6">
                      <div className="mb-4">
                        <h3 className="font-serif text-lg font-semibold mb-1">
                          {category.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {category.description}
                        </p>
                      </div>
                      <ul className="space-y-2">
                        {category.items.map((item) => (
                          <li key={item.title}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={item.href}
                                className="block py-2 px-3 rounded-md text-sm font-medium hover:bg-secondary transition-colors"
                              >
                                {item.title}
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
              <NavigationMenuItem>
                <Link
                  to="/sale"
                  className="inline-flex h-10 items-center justify-center px-4 py-2 text-sm font-medium text-sale hover:text-sale/80 transition-colors"
                >
                  Sale
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right side actions */}
          <div className="flex items-center gap-1 md:gap-2">
            <Button variant="ghost" size="icon" className="hidden md:flex" aria-label="Search">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Account">
              <User className="h-5 w-5" />
            </Button>
            <Link to="/cart" className="relative">
              <Button variant="ghost" size="icon" aria-label="Cart">
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background animate-fade-in">
          <nav className="container-wide py-6">
            <ul className="space-y-4">
              {categories.map((category) => (
                <li key={category.title}>
                  <details className="group">
                    <summary className="flex items-center justify-between py-2 font-medium cursor-pointer list-none">
                      {category.title}
                      <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="mt-2 ml-4 space-y-2">
                      {category.items.map((item) => (
                        <li key={item.title}>
                          <Link
                            to={item.href}
                            className="block py-2 text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
              <li>
                <Link
                  to="/sale"
                  className="block py-2 font-medium text-sale"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sale
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
